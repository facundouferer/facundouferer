import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import { animations, getAnimationsForLesson, getLessonForAnimation } from '../src/data/animations.ts';
import { script } from '../src/data/animations/archivo-maestro-c.ts';
import { resolveScript, validateScript, cueEnd, MOTION_CUE_DEFAULT_MS } from '../src/utils/animations.ts';

const SLUG = 'archivo-maestro-c';
const LESSON = 'actualizacion-de-archivos-maestros';
// The lesson frontmatter slug (LESSON) differs from the file name (FILE).
const FILE = '46-actualizacion-de-archivos-maestros';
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
		['files', 'first', 'add', 'drop', 'end', 'replace'],
	);
	assert.deepEqual(
		script.steps.map((step) => step.id),
		['state', 'smaller', 'modify', 'add', 'copy', 'delete', 'end', 'replace'],
	);
	for (const step of script.steps) {
		assert.equal(step.scene, 'journey', `${step.id} plays on the single canvas`);
		assert.ok(step.motion, `${step.id} is a motion step`);
		assert.ok(step.subtitles.every((sub) => typeof sub.at === 'number'), `${step.id} pins captions`);
		assert.ok(step.motion.cues.length >= 10, `${step.id} choreographs the canvas`);
		const starts = step.motion.cues.map((cue) => cue.at);
		assert.deepEqual(starts, [...starts].sort((a, b) => a - b), `${step.id} lists its cues in order`);
	}
});

test('the flow, the bar and the markers never start a move before the previous one ends', () => {
	for (const step of script.steps) {
		const busy = {};
		for (const cue of step.motion.cues.filter((item) => item.do === 'move')) {
			assert.ok(cue.at >= (busy[cue.el] ?? 0), `${step.id}: ${cue.el} moves again at ${cue.at} ms`);
			busy[cue.el] = cue.at + (cue.dur ?? MOTION_CUE_DEFAULT_MS.move);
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

// The six questions: master vs transactions and the new file; which key is next; what
// `exists` decides; how several transactions and an addition work; what a deletion, an
// invalid transaction and the end do; how to replace the master safely.
test('narration answers the six questions of the brief in neutral Spanish', () => {
	const all = narration('es');
	for (const concept of [
		'estado actual',
		'ordenados por código',
		'se escribe uno nuevo',
		'la menor de sus dos códigos',
		'se escribe 10 yerba 35',
		'`existe` queda en falso',
		'dos novedades de una misma clave, en orden',
		'no tiene novedades',
		'no se escribe nada',
		'es inválida',
		'las dos claves son altas',
		'se comprueba `fclose`',
		'sigue intacto',
		'como respaldo',
	]) {
		assert.ok(all.includes(concept.toLowerCase()), `narration should mention ${concept}`);
	}
	// The brief asks for neutral Latin American Spanish: no voseo.
	assert.doesNotMatch(all, /(?<![a-záéíóúñ])(mirá|fijate|pensá|tenés|podés|querés|sabés|hacé|contá|leé)(?![a-záéíóúñ])/i);
});

test('narration answers the same questions in English', () => {
	const all = narration('en');
	for (const concept of [
		'current state',
		'sorted by code',
		'a new one is written',
		'the smaller of their two codes',
		'10 yerba 35',
		'`exists` stays false',
		'two transactions of one key were applied, in order',
		'no transactions',
		'nothing is written',
		'it is invalid',
		'both keys are high',
		'`fclose` is checked',
		'still intact',
		'as a backup',
	]) {
		assert.ok(all.includes(concept.toLowerCase()), `narration should mention ${concept}`);
	}
});

const cuesOf = (id) => script.steps.find((step) => step.id === id).motion.cues;
const all = () => script.steps.flatMap((step) => step.motion.cues);
const lessonOrder = (prefix) => all().filter((cue) => cue.do === 'enter' && cue.el.startsWith(prefix)).map((cue) => cue.el.slice(prefix.length));

test('the plate follows the desk check of the lesson', () => {
	assert.deepEqual(lessonOrder('k-'), ['10', '15', '20', '30', '40', '50']);
	// Records reach the new master in key order; 30 and 50 never do.
	assert.deepEqual(lessonOrder('nm-'), ['0', '1', '2', '3']);
	for (const id of ['copy', 'delete']) assert.equal(cuesOf(id).some((cue) => cue.el === 'err'), false);
	assert.equal(cuesOf('delete').some((cue) => cue.do === 'enter' && cue.el.startsWith('nm-')), false);
	// Both markers only move forward, one record at a time.
	const visits = (el) => all().filter((cue) => cue.do === 'move' && cue.el === el).map((cue) => cue.to);
	assert.deepEqual(visits('pm'), [1, 2, 3, 4].map((i) => `a-pm${i}`));
	assert.deepEqual(visits('pv'), [1, 2, 3, 4, 5].map((i) => `a-pv${i}`));
});

test('every scene and cue target exists in the component', async () => {
	const component = await readFile(COMPONENT, 'utf8');
	assert.equal((component.match(/data-scene="/g) ?? []).length, 1);
	assert.match(component, /data-scene="journey" data-motion/);

	// Ids built from lists count as present when the list that builds them does.
	const spots = component.slice(component.indexOf('const spots'), component.indexOf('const modules'));
	const built = [
		[/^(?:a-)?m-?(\d+)$/, (n) => spots.includes(`\t${n}: {`)],
		[/^(om|tx|nm)-\d$/, (lane) => component.includes(`id: \`${lane}-\${i}\``)],
		[/^used-(om|tx)-\d$/, (lane) => component.includes(`id: \`used-${lane}-\${i}\``)],
		[/^a-(pm|pv)\d$/, (p) => component.includes(`id: \`a-${p}\${i}\``)],
		[/^k-\d+$/, () => component.includes('id: `k-${k}`')],
		[/^ac-\w+$/, () => component.includes('id: `ac-${key}`')],
		[/^out-\d$/, () => component.includes('id: `out-${i}`')],
		[/^ln-(\d+)$/, (n) => Number(n) >= 1 && Number(n) <= 18],
	];
	const known = (id) => {
		if (component.includes(`data-el="${id}"`) || component.includes(`data-anchor="${id}"`)) return true;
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

test('the code in the canvas is the update loop of the lesson, verbatim in both languages', async () => {
	const component = await readFile(COMPONENT, 'utf8');
	for (const [lang, name, head] of [
		['es', 'loopEs', 'while (m.codigo != CLAVE_ALTA'],
		['en', 'loopEn', 'while (m.code != HIGH_KEY'],
	]) {
		const lesson = await readFile(`src/content/courses/c/${FILE}.${lang}.md`, 'utf8');
		const from = lesson.indexOf(`    ${head}`);
		assert.ok(from >= 0, `${lang} lesson has the update loop`);
		const to = lesson.indexOf('\n    }\n', from) + '\n    }'.length;
		const expected = lesson.slice(from, to).replace(/^ {4}/gm, '');
		const shown = component.match(new RegExp(`const ${name} = String\\.raw\`([\\s\\S]*?)\`;`))?.[1];
		assert.equal(shown, expected, `${lang} loop matches the lesson`);
	}
	assert.match(component, /highlightCode\(source, 'c'\)/);
});

test('component mounts the player on a 16:9 canvas and keeps its palette in one token block', async () => {
	const component = await readFile(COMPONENT, 'utf8');
	assert.match(component, /import AnimationPlayer from '\.\.\/animations\/AnimationPlayer\.astro'/);
	assert.match(component, /import { script } from '\.\.\/\.\.\/data\/animations\/archivo-maestro-c'/);
	assert.match(component, /@import '\.\.\/\.\.\/styles\/animation-scene\.css'/);
	assert.equal((component.match(/slot="scene"/g) ?? []).length, 1);
	assert.match(component, /<svg class="mg-canvas xj-canvas" viewBox="0 0 1280 720"/);
	assert.match(component, /stroke-width="2\.75"/, 'icons use the Lucide stroke');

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
	// Control flow of the loop by editor line: head, take from the master or skip it,
	// apply while the key matches, write, back to the condition.
	const lanes = {
		'lane-head': [1, 2, 3, 4, 6],
		'lane-take': [6, 7, 8, 9, 11],
		'lane-skip': [6, 11],
		'lane-apply': [11, 12, 13, 11],
		'lane-write': [11, 15, 1],
	};
	for (const [id, lane] of Object.entries(lanes)) {
		assert.ok(source.includes(`{ id: '${id}', d: path(${lane.join(', ')}) }`), `${id} follows the loop`);
		for (let i = 1; i < lane.length; i += 1) {
			const [from, to] = [lane[i - 1], lane[i]];
			const a = spots[from];
			const b = spots[to];
			for (const [n, p] of Object.entries(spots)) {
				if (Number(n) === from || Number(n) === to) continue;
				for (let k = 0; k <= 80; k += 1) {
					const x = a.x + ((b.x - a.x) * k) / 80;
					const y = a.y + ((b.y - a.y) * k) / 80;
					// Module top: a rhombus with half sizes 28 and 16.
					assert.ok(Math.abs(x - p.x) / 28 + Math.abs(y - p.y) / 16 > 1, `track ${from}-${to} crosses module ${n}`);
				}
			}
		}
	}
});
