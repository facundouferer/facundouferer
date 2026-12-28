import { readFile, readdir } from 'node:fs/promises';
import { MOTION_CUE_DEFAULT_MS, resolveScript, validateScript } from '../../src/utils/animations.ts';
import {
	EDITOR,
	WORLD,
	boxSize,
	chipWidth,
	filmElements,
	filmTargets,
	pillWidth,
	tableRowH,
	tableWidth,
	textIn,
	topFaceWidth,
} from '../../src/utils/filmScene.ts';

const LANGS = ['es', 'en'];
const VOSEO = /(?<![\p{L}])(vos|tenés|podés|querés|sabés|hacés|decís|escribís|usás|ponés|mirá|fijate|usá|escribí|ejecutá|pensá|probá|hacé|poné|andá|elegí|sacá|quitá|agregá|cambiá|recordá)(?![\p{L}])/iu;

/** Lesson sources by language, found by the frontmatter slug. */
async function lessonText(course, slug) {
	const dir = `src/content/courses/${course}`;
	const found = {};
	for (const file of await readdir(dir)) {
		if (!file.endsWith('.md')) continue;
		const content = await readFile(`${dir}/${file}`, 'utf8');
		if (!content.includes(`slug: '${slug}'`)) continue;
		if (file.endsWith('.es.md')) found.es = content;
		if (file.endsWith('.en.md')) found.en = content;
	}
	return found;
}

const allItems = (items) => items.flatMap((item) => (item.kind === 'group' ? [item, ...allItems(item.items)] : [item]));

/** SQL ignores line breaks, so its long lines may be wrapped to fit the editor. */
const isExcerpt = (lesson = '', source, course) => {
	const text = (value) => (course === 'sql' ? value.replace(/\s+/g, '') : value);
	return text(lesson).includes(text(source));
};

const wordsOf = (text) => new Set(text.match(/\p{L}{3,}/gu) ?? []);

/** Scene texts that show the English viewer a name that only the Spanish code uses. */
function untranslated(film) {
	const code = (lang) => wordsOf(film.programs.map((program) => program.source[lang]).join('\n'));
	const [es, en] = LANGS.map(code);
	const texts = (value, key) => {
		if (['id', 'kind', 'd', 'paths', 'points'].includes(key)) return [];
		if (typeof value === 'string') return [value];
		if (Array.isArray(value)) return value.flatMap((entry) => texts(entry));
		if (!value || typeof value !== 'object') return [];
		return 'es' in value && 'en' in value ? [value.en] : Object.entries(value).flatMap(([name, entry]) => texts(entry, name));
	};
	return [...new Set(texts(film.scene))].filter((text) => [...wordsOf(text)].some((word) => es.has(word) && !en.has(word)));
}

/** Everything wrong with a film, as readable sentences. An empty list means it can ship. */
export async function filmProblems(film) {
	const problems = [];
	const say = (text) => problems.push(text);
	const script = { chapters: film.chapters, steps: film.steps };

	problems.push(...validateScript(script));
	if (film.slug !== `${film.lesson}-${film.course}`) say(`slug should be ${film.lesson}-${film.course}`);
	for (const lang of LANGS) {
		if (film.title[lang].length > 80) say(`title.${lang} is longer than 80 characters`);
		if (film.description[lang].length < 80 || film.description[lang].length > 330) say(`description.${lang} has ${film.description[lang].length} characters (80 to 330)`);
	}

	for (const text of untranslated(film)) say(`the English scene shows the Spanish name "${text}"`);

	// Shape of the film
	if (film.chapters.length !== 6) say(`it has ${film.chapters.length} chapters, not 6`);
	if (film.steps.length < 7 || film.steps.length > 9) say(`it has ${film.steps.length} steps, not 7 to 9`);
	if (film.answers.length < 5 || film.answers.length > 6) say(`it answers ${film.answers.length} questions, not 5 or 6`);
	const used = new Set(film.steps.flatMap((step) => step.motion.cues.map((cue) => cue.do)));
	for (const kind of ['enter', 'exit', 'type', 'move', 'pulse', 'camera']) if (!used.has(kind)) say(`it never uses "${kind}" cues`);

	// Narration and timing
	for (const lang of LANGS) {
		const resolved = resolveScript(script, lang);
		const total = resolved.steps.reduce((sum, step) => sum + step.duration, 0) / 1000;
		if (total < 90 || total > 120) say(`it lasts ${total.toFixed(1)} s in ${lang}, not 90 to 120`);
		for (const step of resolved.steps) {
			if (step.subtitles.length > 3) say(`step "${step.id}" has more than 3 captions`);
			if (step.motion.cues.length < 6) say(`step "${step.id}" has fewer than 6 cues`);
			const captions = Math.max(...step.subtitles.map((sub) => sub.at + 1200 + sub.text.length * 55));
			const last = Math.max(...step.motion.cues.map((cue) => cue.at + (cue.dur ?? MOTION_CUE_DEFAULT_MS[cue.do])));
			if (last > captions + 2500) say(`step "${step.id}" keeps moving ${Math.round(last - captions)} ms after its ${lang} captions end`);
			for (const sub of step.subtitles) {
				if (sub.text.length < 15 || sub.text.length > 120) say(`caption of ${sub.text.length} characters (15 to 120): "${sub.text}"`);
				if (lang === 'es' && VOSEO.test(sub.text)) say(`voseo: "${sub.text}"`);
				if ((sub.text.match(/`/g) ?? []).length % 2) say(`unbalanced backticks: "${sub.text}"`);
			}
		}
		const narration = resolved.steps.map((step) => step.text).join(' ').replaceAll('`', '').toLowerCase();
		for (const answer of film.answers) {
			if (!narration.includes(answer[lang].replaceAll('`', '').toLowerCase())) say(`the ${lang} narration does not contain the answer "${answer[lang]}"`);
		}
	}

	// Code: verbatim from the lesson and small enough for the editor
	const lesson = await lessonText(film.course, film.lesson);
	film.programs.forEach((program, index) => {
		for (const lang of LANGS) {
			if (!isExcerpt(lesson[lang], program.source[lang], film.course)) say(`program ${index + 1} (${lang}) is not a contiguous excerpt of the lesson`);
			const lines = program.source[lang].split('\n');
			if (lines.length > EDITOR.maxLines) say(`program ${index + 1} (${lang}) has ${lines.length} lines, more than ${EDITOR.maxLines}`);
			lines.forEach((text, i) => {
				if (text.length > EDITOR.maxColumns) say(`program ${index + 1} (${lang}) line ${i + 1} has ${text.length} columns, more than ${EDITOR.maxColumns}`);
				if (text.includes('\t')) say(`program ${index + 1} (${lang}) line ${i + 1} has a tab`);
			});
		}
		if (program.source.es.split('\n').length !== program.source.en.split('\n').length) say(`program ${index + 1} has different line counts per language: line cues would point to different code`);
	});
	for (const row of film.console) {
		if (row.row < 0 || row.row >= EDITOR.consoleRows) say(`console line "${row.id}" is outside rows 0 to 3`);
		for (const lang of LANGS) if (textIn(row.text, lang).length > EDITOR.consoleColumns) say(`console line "${row.id}" is wider than ${EDITOR.consoleColumns} columns`);
	}

	// Scene: unique ids, texts that fit, everything on screen
	const elements = filmElements(film);
	const targets = filmTargets(film);
	for (const [name, list] of [['element', elements], ['anchor', targets]]) {
		const repeated = list.filter((id, i) => list.indexOf(id) !== i);
		if (repeated.length) say(`repeated ${name} ids: ${[...new Set(repeated)].join(', ')}`);
	}
	if (!targets.includes(`a-${film.start}`)) say(`start points to "${film.start}", which has no anchor`);
	const inside = (id, left, right, top, bottom) => {
		if (left < WORLD.left || right > WORLD.right || top < WORLD.top || bottom > WORLD.bottom)
			say(`"${id}" leaves the world (x ${WORLD.left} to ${WORLD.right}, y ${WORLD.top} to ${WORLD.bottom}): x ${Math.round(left)} to ${Math.round(right)}, y ${Math.round(top)} to ${Math.round(bottom)}`);
	};
	for (const item of allItems(film.scene)) {
		const nested = !film.scene.includes(item);
		if (item.kind === 'box') {
			const { w, d, h } = boxSize(item);
			if (item.travels && item.values) say(`box "${item.id}" travels, so it cannot have values`);
			for (const lang of LANGS) {
				for (const text of [item.top, ...(item.values ?? [])].filter((value) => value !== undefined)) {
					const width = textIn(text, lang).length * 8.45;
					if (width > topFaceWidth(item)) say(`"${textIn(text, lang)}" does not fit on box "${item.id}": needs w of ${Math.ceil(width / 2 / (1 - 6 / d))} with d ${d}`);
				}
				if (!nested) {
					const half = Math.max(w, item.name ? pillWidth(textIn(item.name, lang)) / 2 : 0, item.label ? textIn(item.label, lang).length * 3.6 : 0);
					inside(item.id, item.x - half, item.x + half, item.y - d - (item.name ? 33 : 0), item.y + d + h + (item.label ? 20 : 0));
				}
			}
		}
		if (item.kind === 'chip') {
			if (item.lines.length > 3) say(`chip "${item.id}" has more than 3 lines`);
			for (const lang of LANGS) {
				const half = chipWidth(item, lang) / 2;
				if (!nested) inside(item.id, item.x - half, item.x + half, item.y - 14 - (item.lines.length - 1) * 9, item.y + 14 + (item.lines.length - 1) * 9);
			}
		}
		if (item.kind === 'text' && !nested) {
			const letter = { value: 9, char: 12, label: 7.6, mono: 7.9, small: 6.6 }[item.look ?? 'label'];
			for (const lang of LANGS) {
				const width = textIn(item.text, lang).length * letter;
				const left = item.align === 'start' ? item.x : item.align === 'end' ? item.x - width : item.x - width / 2;
				inside(item.id, left, left + width, item.y - 10, item.y + 10);
			}
		}
		if (item.kind === 'track') for (const [x, y] of item.points) inside(item.id, x, x, y, y);
		if (item.kind === 'icon' || item.kind === 'orb') if (!nested) inside(item.id, item.x - (item.r ?? 10), item.x + (item.r ?? 10), item.y - (item.r ?? 10), item.y + (item.r ?? 10));
		if (item.kind === 'icon' && item.paths.length === 0) say(`icon "${item.id}" has no paths`);
		if (item.kind === 'table') {
			if (nested) say(`table "${item.id}" cannot be inside a group`);
			inside(item.id, item.x, item.x + tableWidth(item), item.y - (item.name ? 30 : 0), item.y + tableRowH(item) * (item.rows.length + 1));
			for (const row of [item.header, ...item.rows]) {
				if (row.length !== item.cols.length) say(`table "${item.id}" has a row with ${row.length} cells for ${item.cols.length} columns`);
				row.forEach((cell, i) => {
					for (const lang of LANGS) {
						const width = textIn(cell, lang).length * 7.25 + 16;
						if (width > item.cols[i]) say(`"${textIn(cell, lang)}" does not fit in column ${i} of table "${item.id}": needs ${Math.ceil(width)}`);
					}
				});
			}
		}
	}

	// Choreography: every id exists and nothing leaves or beats while it is hidden
	const visible = new Set(['ed', 'file']);
	const everShown = new Set(visible);
	const travelers = new Set(['fx', 'hl', ...film.scene.filter((item) => item.travels).map((item) => item.id)]);
	for (const step of film.steps) {
		for (const cue of step.motion.cues) {
			const where = `step "${step.id}" at ${cue.at} ms`;
			if (cue.do === 'camera') {
				if (cue.to !== 'all') for (const id of cue.to) if (!film.shots.some((shot) => shot.id === id)) say(`${where}: unknown shot "${id}"`);
				continue;
			}
			if (!elements.includes(cue.el)) {
				say(`${where}: unknown element "${cue.el}"`);
				continue;
			}
			if (cue.do === 'move') {
				if (!targets.includes(cue.to)) say(`${where}: unknown anchor "${cue.to}"`);
				if (!travelers.has(cue.el)) say(`${where}: "${cue.el}" moves but is not marked with travels: true`);
			} else if (cue.do === 'exit') {
				if (!visible.has(cue.el)) say(`${where}: "${cue.el}" exits but it is not on screen (it would flash)`);
				visible.delete(cue.el);
			} else if (cue.do === 'pulse' || cue.do === 'flow') {
				if (!visible.has(cue.el)) say(`${where}: "${cue.el}" gets a ${cue.do} but it is not on screen`);
			} else {
				visible.add(cue.el);
				everShown.add(cue.el);
			}
		}
	}
	const never = elements.filter((id) => !everShown.has(id));
	if (never.length) say(`never shown: ${never.join(', ')}`);

	// Thumbnail
	const thumbnail = await readFile(`public/img/animations/${film.slug}.svg`, 'utf8').catch(() => '');
	if (!thumbnail) say(`public/img/animations/${film.slug}.svg is missing`);
	else {
		if (!/^<svg [^>]*viewBox="0 0 400 200"[^>]*role="img"[^>]*aria-label="[^"]{15,}"/.test(thumbnail)) say('the thumbnail needs viewBox="0 0 400 200", role="img" and an aria-label, in that order');
		const strange = (thumbnail.match(/#[0-9a-fA-F]{3,8}\b/g) ?? []).filter((hex) => !THUMBNAIL_COLORS.has(hex.toLowerCase()));
		if (strange.length) say(`thumbnail colors outside the Organic palette: ${[...new Set(strange)].join(', ')}`);
	}
	return problems;
}

/** Hex literals of `:root` in `src/styles/global.css` that thumbnails may use. */
const THUMBNAIL_COLORS = new Set(
	`#faf9f5 #eeece6 #1b1e2a #292b30 #3f424a #5a5d66 #767a83 #9498a2 #b3b7c1 #d0d4de #e4e8f2 #f2f5fb
	#0070cb #007add #379aff #81bcff #b5d8ff #d8eaff #eef6ff #005eac #00427c #052c52
	#5307f9 #685aff #8688ff #a9afff #cbd0ff #e3e6ff #f3f5ff #502ee3 #391baa #241272`.split(/\s+/),
);
