import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import { animations, getAnimationsForLesson, getLessonForAnimation } from '../src/data/animations.ts';
import { script } from '../src/data/animations/archivos-indexados-c.ts';
import { resolveScript, validateScript, cueEnd } from '../src/utils/animations.ts';

const SLUG = 'archivos-indexados-c';
const LESSON = 'archivos-indexados';
const FILE = '47-archivos-indexados';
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
		['question', 'index', 'search', 'missing', 'update', 'close'],
	);
	assert.deepEqual(
		script.steps.map((step) => step.id),
		['question', 'index', 'search', 'jump', 'missing', 'add', 'delete', 'close'],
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

test('narration answers the six questions of the brief in neutral Spanish', () => {
	const all = narration('es');
	for (const concept of [
		// Why a position is not enough.
		'no se sabe en qué posición está',
		'un millón de lecturas',
		// What the index stores.
		'una clave y su posición',
		'quedan en el orden de carga',
		// How a search works.
		'búsqueda binaria en el índice',
		'`fseek`',
		'una lectura del archivo',
		// A key that is not there.
		'el disco ni se toca',
		// Additions and deletions.
		'al final del archivo',
		'baja lógica',
		'las demás posiciones no cambian',
		'el índice mentiría',
		// Who rules.
		'los datos mandan',
		'reconstruir',
	]) {
		assert.ok(all.includes(concept), `narration should mention ${concept}`);
	}
	assert.doesNotMatch(all, /(?<![a-záéíóúñ])(mirá|fijate|pensá|tenés|podés|querés|sabés|hacé|contá|leé)(?![a-záéíóúñ])/i);
});

test('narration answers the same questions in English', () => {
	const all = narration('en');
	for (const concept of [
		'which position',
		'a million reads',
		'a key and its position',
		'loading order',
		'binary search in the index',
		'`fseek`',
		'one read of the file',
		'disk is not even touched',
		'at the end of the file',
		'logical deletion',
		'other positions do not change',
		'the index would lie',
		'the data rules',
		'rebuilt',
	]) {
		assert.ok(all.includes(concept), `narration should mention ${concept}`);
	}
});

const cuesOf = (id) => script.steps.find((step) => step.id === id).motion.cues;
const moves = (id, el) => cuesOf(id).filter((cue) => cue.do === 'move' && cue.el === el).map((cue) => cue.to);

test('the head, the index and the records follow the lesson data', () => {
	// Sequential search reads in order; the indexed one jumps straight to position 2.
	assert.deepEqual(moves('question', 'head'), ['a-h1', 'a-h2']);
	assert.deepEqual(moves('jump', 'head'), ['a-h2']);
	// A missing key never reaches the disk.
	assert.ok(!cuesOf('missing').some((cue) => cue.to === 'a-s2' || cue.el === 'rd-1' && cue.do === 'enter'));
	// The addition shifts the larger entries and writes at position 4.
	assert.deepEqual(moves('add', 'head'), ['a-h4']);
	assert.deepEqual(moves('add', 'row-5405'), ['a-r4']);
	assert.deepEqual(moves('add', 'row-5310'), ['a-r3']);
	// The hypothetical move is undone: every record ends where it was written.
	for (const i of [1, 2, 3, 4]) assert.equal(moves('delete', `card-${i}`).at(-1), `a-s${i}`);
});

test('no editor bar or particle starts a move before the previous one ends', () => {
	for (const step of script.steps) {
		const ends = {};
		for (const cue of step.motion.cues.filter((item) => item.do === 'move')) {
			assert.ok(cue.at >= (ends[cue.el] ?? 0), `${cue.el} overlaps at ${cue.at} of ${step.id}`);
			ends[cue.el] = cueEnd(cue);
		}
	}
});

test('every scene and cue target exists in the component', async () => {
	const component = await readFile(COMPONENT, 'utf8');
	assert.equal((component.match(/data-scene="/g) ?? []).length, 1);
	assert.match(component, /data-scene="journey" data-motion/);

	const built = [
		[/^(?:a-)?(?:slot-|s|h)([0-4])$/, () => component.includes('data-el={`slot-${slot.i}`}') && component.includes('id: `a-s${slot.i}`') && component.includes('id: `a-h${slot.i}`')],
		[/^card-([0-4])$/, () => component.includes('data-el={`card-${record.i}`}')],
		[/^a-r([0-4])$/, () => component.includes('id: `a-r${i}`')],
		[/^row-(\d+)$/, (n) => component.includes(`{ id: ${n}, position:`)],
		[/^(?:a-)?m-?(\d+)$/, (n) => component.includes(`{ n: ${n}, label:`)],
		[/^q-(\d+)$/, (n) => new RegExp(`const queries = \\[[^\\]]*${n}`).test(component)],
		[/^ln-(\d+)$/, (n) => Number(n) >= 1 && Number(n) <= 14],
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

test('the code in the canvas is the lesson program, verbatim in both languages', async () => {
	const component = await readFile(COMPONENT, 'utf8');
	for (const [lang, name] of [
		['es', 'programEs'],
		['en', 'programEn'],
	]) {
		const lesson = await readFile(`src/content/courses/c/${FILE}.${lang}.md`, 'utf8');
		const program = [...lesson.matchAll(/```c\n([\s\S]*?)\n```/g)].map((match) => match[1]).find((block) => block.includes('int main'));
		const shown = component.match(new RegExp(`const ${name} = String\\.raw\`([\\s\\S]*?)\`;`))?.[1];
		assert.ok(program && shown);
		assert.ok(program.includes(shown), `${lang} functions match the lesson`);
		assert.equal(shown.split('\n').length, 14);
	}
	assert.match(component, /highlightCode\(source, 'c'\)/);
});

test('component mounts the player on a 16:9 canvas and keeps its palette in one token block', async () => {
	const component = await readFile(COMPONENT, 'utf8');
	assert.match(component, /import AnimationPlayer from '\.\.\/animations\/AnimationPlayer\.astro'/);
	assert.match(component, /import { script } from '\.\.\/\.\.\/data\/animations\/archivos-indexados-c'/);
	assert.match(component, /@import '\.\.\/\.\.\/styles\/animation-scene\.css'/);
	assert.equal((component.match(/slot="scene"/g) ?? []).length, 1);
	assert.match(component, /<svg class="mg-canvas xj-canvas" viewBox="0 0 1280 720"/);
	assert.match(component, /stroke-width="2\.75"/, 'icons use the Lucide stroke');

	const hexLines = component.split('\n').filter((line) => /(?<!&)#[0-9a-fA-F]{3,8}\b/.test(line));
	assert.ok(hexLines.length > 0);
	for (const line of hexLines) assert.match(line, /^\s*--xj-[a-z-]+: #[0-9a-f]{6};$/, `raw color outside the token block: ${line.trim()}`);
	assert.match(component, /--xj-deep: #00203a;/);
	assert.match(component, /--xj-magenta: #f7038a;/);
	assert.doesNotMatch(component, /var\(--color-/);
});

test('no tracks are drawn, and the particle visits the calls in program order', async () => {
	// Nothing connects the modules, so no line can cross a module it does not visit.
	const component = await readFile(COMPONENT, 'utf8');
	assert.doesNotMatch(component, /xj-track/);
	assert.deepEqual(moves('search', 'fx'), ['a-m6', 'a-r0']);
	assert.deepEqual(moves('jump', 'fx'), ['a-m11', 'a-got']);
	assert.deepEqual(moves('missing', 'fx'), ['a-q', 'a-m6', 'a-gap']);
});

test('every data-el id is unique, so each cue animates the element it means', async () => {
	const component = await readFile(COMPONENT, 'utf8');
	const literal = [...component.matchAll(/data-el="([^"]+)"/g)].map((match) => match[1]);
	const listed = [...component.matchAll(/\{ id: '([^']+)', (?:lines|text)\b/g)].map((match) => match[1]);
	const ids = [...literal, ...listed];
	assert.deepEqual(ids, [...new Set(ids)]);
});
