import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import { animations, getAnimationsForLesson, getLessonForAnimation } from '../src/data/animations.ts';
import { script, VALUES } from '../src/data/animations/merge-sort-c.ts';
import { resolveScript, validateScript, cueEnd } from '../src/utils/animations.ts';

const SLUG = 'merge-sort-c';
const LESSON = 'ordenamiento-eficiente';
const FILE = '30-ordenamiento-eficiente';
const COMPONENT = `src/components/animaciones/${SLUG}.astro`;

test(`catalog binds ${SLUG} to c/${LESSON}`, () => {
	const animation = animations.find((entry) => entry.slug === SLUG);
	assert.ok(animation);
	assert.deepEqual(animation.lesson, { course: 'c', slug: LESSON });
	assert.deepEqual(animation.tag, { es: 'C', en: 'C' });
	assert.ok(getAnimationsForLesson('c', LESSON).some((entry) => entry.slug === SLUG));
	assert.deepEqual(getLessonForAnimation(SLUG), { course: 'c', slug: LESSON });
	assert.ok(existsSync(`public${animation.image}`));
	for (const lang of ['es', 'en']) assert.ok(existsSync(`src/content/courses/c/${FILE}.${lang}.md`));
});

test('script is valid: six scenes played as motion steps on one canvas', () => {
	assert.deepEqual(validateScript(script), []);
	assert.deepEqual(
		script.chapters.map((chapter) => chapter.id),
		['cost', 'divide', 'back', 'aux', 'final', 'close'],
	);
	assert.deepEqual(
		script.steps.map((step) => step.id),
		['cost', 'divide', 'back', 'place', 'merge-four', 'right', 'last-merge', 'close'],
	);
	for (const step of script.steps) {
		assert.equal(step.scene, 'journey', `${step.id} plays on the single canvas`);
		assert.ok(step.motion, `${step.id} is a motion step`);
		assert.ok(step.subtitles.every((sub) => typeof sub.at === 'number'), `${step.id} pins captions`);
		assert.ok(step.motion.cues.length >= 10, `${step.id} choreographs the canvas`);
		const starts = step.motion.cues.map((cue) => cue.at);
		assert.deepEqual(starts, [...starts].sort((a, b) => a - b), `${step.id} lists its cues in order`);
		// Nothing starts a move before its previous one ends.
		const busy = {};
		for (const cue of step.motion.cues.filter((item) => item.do === 'move')) {
			assert.ok(!(busy[cue.el] > cue.at), `${step.id}: "${cue.el}" moves again at ${cue.at}`);
			busy[cue.el] = cueEnd(cue);
		}
	}
});

test('the film lasts between 90 and 120 seconds in both languages', () => {
	for (const lang of ['es', 'en']) {
		const steps = resolveScript(script, lang).steps;
		const total = steps.reduce((sum, step) => sum + step.duration, 0);
		assert.ok(total >= 90_000 && total <= 120_000, `${lang} runs for ${Math.round(total / 1000)} s`);
		for (const step of steps) {
			assert.ok(step.duration > Math.max(...step.motion.cues.map(cueEnd)), `${step.id} (${lang}) outlasts its cues`);
		}
	}
});

test('every step has a bilingual title and one to three short captions', () => {
	for (const step of script.steps) {
		assert.ok(step.subtitles.length >= 1 && step.subtitles.length <= 3, `${step.id} narrates in one to three captions`);
		for (const lang of ['es', 'en']) {
			assert.ok(step.title[lang]?.length > 0, `${step.id} title.${lang}`);
			for (const sub of step.subtitles) {
				const length = sub.text[lang]?.length ?? 0;
				assert.ok(length >= 15 && length <= 120, `${step.id} caption.${lang} must be short (${length}): ${sub.text[lang]}`);
			}
		}
	}
});

const narration = (lang) =>
	resolveScript(script, lang)
		.steps.map((step) => `${step.title} ${step.text}`)
		.join('\n')
		.toLowerCase();

// The questions a student answers after watching: why another method; what dividing
// does; when the order appears; why an auxiliary array; why it is stable; where
// n log n comes from and what it costs.
test('narration answers the six questions of the brief in neutral Spanish', () => {
	const all = narration('es');
	for (const concept of [
		'un millón de millones',
		'20 millones',
		'divide y vencerás',
		'primero resuelve la izquierda',
		'caso base',
		'no compara ni reordena',
		'al volver',
		'recién entonces',
		'pisaría al 2',
		'va a `aux`',
		'se copia de vuelta',
		'es estable',
		'`n` pasos',
		'3 niveles',
		'`n log n`',
		'`o(n)` de memoria',
	]) {
		assert.ok(all.includes(concept), `narration should mention ${concept}`);
	}
	assert.doesNotMatch(all, /(?<![a-záéíóúñ])(vos|mirá|fijate|pensá|tenés|podés|querés|sabés|hacé|contá|leé)(?![a-záéíóúñ])/i);
});

test('narration answers the same questions in English', () => {
	const all = narration('en');
	for (const concept of [
		'million million',
		'20 million',
		'divide and conquer',
		'solves the left half first',
		'base case',
		'compares and reorders nothing',
		'on the way back',
		'only then',
		'overwrite the 2',
		'goes to `aux`',
		'copied back',
		'it is stable',
		'`n` steps',
		'3 levels',
		'`n log n`',
		'`o(n)` of memory',
	]) {
		assert.ok(all.includes(concept), `narration should mention ${concept}`);
	}
});

test('the values travel like the program: left half first, and they end sorted', () => {
	const slot = Object.fromEntries(VALUES.map((value, i) => [`n${value}`, `a-0-${i}`]));
	const seen = {};
	for (const step of script.steps) {
		for (const cue of step.motion.cues) if (cue.do === 'move' && /^n\d$/.test(cue.el)) slot[cue.el] = cue.to;
		seen[step.id] = { ...slot };
	}
	const row = (state, level) =>
		Array.from({ length: 8 }, (_, i) => Object.keys(state).find((key) => state[key] === `a-${level}-${i}`)?.slice(1) ?? '.').join('');
	// The right half has not split while the left one is being solved.
	assert.equal(row(seen.back, 0), '....9374');
	assert.equal(row(seen.back, 2), '2518....');
	assert.equal(row(seen['merge-four'], 1), '1258....');
	assert.equal(row(seen.right, 1), '12583479');
	assert.equal(row(seen['last-merge'], 0), '12345789');
});

test('every scene and cue target exists in the component', async () => {
	const component = await readFile(COMPONENT, 'utf8');
	assert.equal((component.match(/data-scene="/g) ?? []).length, 1);
	assert.match(component, /data-scene="journey" data-motion/);

	// Ids built from lists count as present when the list that builds them does.
	const spots = component.slice(component.indexOf('const spots'), component.indexOf('const modules'));
	const chips = component.slice(component.indexOf('const chips'), component.indexOf('const chipWidth'));
	const built = [
		[/^(?:a-)?m-?(\d+)$/, (n) => spots.includes(`\t${n}: {`)],
		[/^a-([0-3x])-[0-7]$/, () => component.includes('id: `a-${level}-${i}`') && component.includes('id: `a-x-${i}`')],
		[/^n([1-9])$/, (n) => VALUES.includes(Number(n)) && component.includes('data-el={`n${item.value}`}')],
		[/^gh-[1-3]-[0-7]-[1-9]$/, () => component.includes('id: `gh-${level}-${i}-${value}`')],
		[/^fr-[0-3]-[0-7]$/, () => component.includes('data-el={`fr-${range.level}-${range.from}`}')],
		[/^e-[1-3]-[0-7]$/, () => component.includes('id: `e-${range.level}-${range.from}`')],
		[/^ln-(\d+)$/, (n) => Number(n) >= 1 && Number(n) <= 29],
	];
	const known = (id) => {
		if (component.includes(`data-el="${id}"`) || chips.includes(`id: '${id}'`)) return true;
		if (component.includes(`id: '${id}'`) || component.includes(`shotAt('${id}'`)) return true;
		return built.some(([pattern, present]) => pattern.test(id) && present(id.match(pattern)[1]));
	};

	for (const step of script.steps) {
		for (const cue of step.motion.cues) {
			for (const id of [cue.el, ...(cue.to === 'all' ? [] : [cue.to].flat())].filter(Boolean)) {
				assert.ok(known(id), `the canvas lacks "${id}" (cue ${cue.do} of ${step.id})`);
			}
		}
	}
});

test('the code in the canvas is the lesson program, verbatim in both languages', async () => {
	const component = await readFile(COMPONENT, 'utf8');
	for (const [lang, name] of [
		['es', 'sourceEs'],
		['en', 'sourceEn'],
	]) {
		const lesson = await readFile(`src/content/courses/c/${FILE}.${lang}.md`, 'utf8');
		const blocks = [...lesson.matchAll(/```c\n([\s\S]*?)\n```/g)].map((match) => match[1]);
		const program = blocks.find((block) => block.includes('void merge_sort'));
		const shown = component.match(new RegExp(`const ${name} = String\\.raw\`([\\s\\S]*?)\`;`))?.[1];
		assert.ok(program && shown, `${lang} has the program and the fragment`);
		assert.ok(program.includes(`${shown}\n\nint main`), `${lang} fragment matches the lesson`);
		assert.equal(shown.split('\n').length, 29);
	}
	assert.match(component, /highlightCode\(source, 'c'\)/);
});

test('component mounts the player on a 16:9 canvas and keeps its palette in one token block', async () => {
	const component = await readFile(COMPONENT, 'utf8');
	assert.match(component, /import AnimationPlayer from '\.\.\/animations\/AnimationPlayer\.astro'/);
	assert.match(component, /import { script, VALUES } from '\.\.\/\.\.\/data\/animations\/merge-sort-c'/);
	assert.match(component, /@import '\.\.\/\.\.\/styles\/animation-scene\.css'/);
	assert.equal((component.match(/slot="scene"/g) ?? []).length, 1);
	assert.match(component, /<svg class="mg-canvas xj-canvas" viewBox="0 0 1280 720"/);

	// Approved palette exception (DESIGN.md §8): raw colors only as `--xj-*` token values.
	const hexLines = component.split('\n').filter((line) => /(?<!&)#[0-9a-fA-F]{3,8}\b/.test(line));
	assert.ok(hexLines.length > 0);
	for (const line of hexLines) assert.match(line, /^\s*--xj-[a-z-]+: #[0-9a-f]{6};$/, `raw color outside the token block: ${line.trim()}`);
	assert.match(component, /--xj-deep: #00203a;/, 'deep blue of the brief');
	assert.match(component, /--xj-magenta: #f7038a;/, 'magenta of the brief');
	assert.doesNotMatch(component, /var\(--color-/, 'the film does not mix Organic colors into its palette');
});

test('the tracks follow the real flow and never cross a module they do not visit', async () => {
	const source = await readFile(COMPONENT, 'utf8');
	const spots = Object.fromEntries(
		[...source.slice(source.indexOf('const spots')).split('};')[0].matchAll(/(\d+): \{ x: (\d+), y: (\d+) \}/g)].map(([, n, x, y]) => [n, { x: Number(x), y: Number(y) }]),
	);
	const flow = [[22, 23], [22, 25], [25, 26], [26, 27], [27, 28], [28, 7], [7, 8], [7, 11], [7, 16]];
	for (const [from, to] of flow) {
		const a = spots[from];
		const b = spots[to];
		for (const [n, p] of Object.entries(spots)) {
			if (Number(n) === from || Number(n) === to) continue;
			for (let k = 0; k <= 40; k += 1) {
				const x = a.x + ((b.x - a.x) * k) / 40;
				const y = a.y + ((b.y - a.y) * k) / 40;
				// Module top: a rhombus with half sizes 28 and 15.
				assert.ok(Math.abs(x - p.x) / 28 + Math.abs(y - p.y) / 15 > 1, `track ${from}-${to} crosses module ${n}`);
			}
		}
	}
	for (const [id, path] of [['tr-main', '22, 25, 26, 27, 28'], ['tr-base', '22, 23'], ['tr-call', '28, 7'], ['tr-merge', '8, 7, 11'], ['tr-copy', '7, 16']]) {
		assert.ok(source.includes(`id: '${id}', d: path(${path})`), `${id} follows the flow`);
	}
});
