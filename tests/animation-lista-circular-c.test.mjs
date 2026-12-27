import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import { animations, getAnimationsForLesson, getLessonForAnimation } from '../src/data/animations.ts';
import { script } from '../src/data/animations/lista-circular-c.ts';
import { resolveScript, validateScript, cueEnd } from '../src/utils/animations.ts';

const SLUG = 'lista-circular-c';
const LESSON = 'listas-circulares-y-dobles';
const FILE = '37-listas-circulares-y-dobles';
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
		['ring', 'walk', 'first', 'rest', 'one', 'double'],
	);
	assert.deepEqual(
		script.steps.map((step) => step.id),
		['hook', 'walk', 'first', 'four', 'more', 'one', 'link', 'unlink'],
	);
	for (const step of script.steps) {
		assert.equal(step.scene, 'journey', `${step.id} plays on the single canvas`);
		assert.ok(step.motion, `${step.id} is a motion step`);
		assert.ok(step.subtitles.every((sub) => typeof sub.at === 'number'), `${step.id} pins captions`);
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

test('a traveling element never starts a move before the previous one ends', () => {
	for (const step of script.steps) {
		const busy = new Map();
		for (const cue of step.motion.cues.filter((entry) => entry.do === 'move')) {
			assert.ok(cue.at >= (busy.get(cue.el) ?? 0), `${cue.el} overlaps in ${step.id} at ${cue.at}`);
			busy.set(cue.el, cueEnd(cue));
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
		// Where the last node points and why one pointer is enough.
		'apunta al primero',
		'un solo puntero al último',
		'los dos extremos',
		// Why the linear walk never ends and what stops it.
		'nunca termina',
		'`do-while`',
		'volver al inicio',
		// What turning the ring is.
		'el anillo gira',
		'ningún dato se mueve',
		// How a node is removed.
		'enlaza con el siguiente de `primero`',
		'se libera',
		// What happens with one node.
		'se apunta a sí mismo',
		'pasa a valer `null`',
		// Why the doubly linked list with a sentinel.
		'un anterior y un siguiente',
		'sin casos especiales',
		'`o(1)`',
	]) {
		assert.ok(all.includes(concept), `narration should mention ${concept}`);
	}
	assert.doesNotMatch(all, /(?<![a-záéíóúñ])(vos|mirá|fijate|pensá|tenés|podés|querés|sabés|hacé|contá|leé)(?![a-záéíóúñ])/i);
});

test('narration answers the same questions in English', () => {
	const all = narration('en');
	for (const concept of [
		'points to the first one',
		'single pointer to the last',
		'both ends',
		'never ends',
		'`do-while`',
		'back at the start',
		'the ring turns',
		'no data moves',
		'links to the node that follows `first`',
		'is freed',
		'points to itself',
		'becomes `null`',
		'a previous and a next one',
		'no special cases',
		'`o(1)`',
	]) {
		assert.ok(all.includes(concept), `narration should mention ${concept}`);
	}
});

/** Replays every cue and returns which elements are visible after each step. */
function replay(onInstant = () => {}) {
	const visible = new Set(['ed', 'file']);
	return script.steps.map((step) => {
		const { cues } = step.motion;
		cues.forEach((cue, i) => {
			if (['enter', 'draw', 'type'].includes(cue.do)) {
				visible.add(cue.el);
			} else if (cue.do === 'exit') visible.delete(cue.el);
			if (cues[i + 1]?.at !== cue.at) onInstant(visible, step, cue.at);
		});
		return new Set(visible);
	});
}
const arrows = (seen, prefix) => [...seen].filter((el) => el.startsWith(prefix)).map((el) => el.slice(prefix.length)).sort();

test('every arrow matches the pointers of the program at that moment', () => {
	const after = replay((visible, step, at) => {
		// A node never shows two outgoing `next` or two `prev` arrows.
		for (const prefix of ['l-', 'nx-', 'pv-']) {
			const from = arrows(visible, prefix).map((key) => key[0]);
			assert.equal(new Set(from).size, from.length, `${step.id} at ${at}: two ${prefix} arrows leave one node`);
		}
	});
	assert.deepEqual(
		after.slice(0, 6).map((seen) => arrows(seen, 'l-')),
		[['12', '23', '34', '45', '51'], ['12', '23', '34', '45', '51'], ['13', '34', '45', '51'], ['13', '35', '51'], ['33'], []],
	);
	assert.deepEqual(arrows(after[6], 'nx-'), ['ab', 'bc', 'cs', 'sa']);
	assert.deepEqual(arrows(after[6], 'pv-'), ['as', 'ba', 'cb', 'sc']);
	// Node 10 is left loose: it keeps its own links and nothing points to it.
	assert.deepEqual(arrows(after[7], 'nx-'), ['ab', 'bc', 'cs', 'sb']);
	assert.deepEqual(arrows(after[7], 'pv-'), ['as', 'bs', 'cb', 'sc']);
});

test('the run follows the lesson program: who is last, who leaves, what is printed', () => {
	const cues = script.steps.flatMap((step) => step.motion.cues);
	const moves = (el) => cues.filter((cue) => cue.do === 'move' && cue.el === el).map((cue) => cue.to);
	assert.deepEqual(moves('last'), ['a-u1', 'a-u3', 'a-u5', 'a-u3']);
	assert.deepEqual(moves('first'), ['a-p2', 'a-p4', 'a-p1', 'a-p5', 'a-p3']);
	assert.deepEqual(
		cues.filter((cue) => cue.do === 'type').map((cue) => cue.el),
		['out-1', 'out-2', 'out-3', 'out-4', 'out-5'],
	);
});

test('every scene and cue target exists in the component', async () => {
	const component = await readFile(COMPONENT, 'utf8');
	assert.equal((component.match(/data-scene="/g) ?? []).length, 1);
	assert.match(component, /data-scene="journey" data-motion/);

	// Ids built from lists count as present when the list that builds them does.
	const list = (from, to) => component.slice(component.indexOf(from), component.indexOf(to));
	const built = [
		[/^(?:n|v|g)-([1-5])$/, () => component.includes('data-el={`n-${node.n}`}') && component.includes('data-el={`v-${node.n}`}') && component.includes('data-el={`g-${node.n}`}')],
		[/^a-n([1-5])$/, () => component.includes('id: `a-n${n}`')],
		[/^a-u([135])$/, (n) => list('const lastAt', 'const firstAt').includes(`${n}: {`)],
		[/^a-p([1-5])$/, (n) => list('const firstAt', 'const tags').includes(`${n}: {`)],
		[/^l-(\d\d)$/, (key) => list('const links', 'const lastAt').includes(`'${key}'`) || component.includes(`id: 'l-${key}'`)],
		[/^nx-([sabc]{2})$/, (key) => component.match(/\[([^\]]*)\]\.map\(\(key\) => \(\{ id: `nx-/)[1].includes(`'${key}'`)],
		[/^pv-([sabc]{2})$/, (key) => component.match(/\[([^\]]*)\]\.map\(\(key\) => \(\{ id: `pv-/)[1].includes(`'${key}'`)],
		[/^out-([1-4])$/, () => component.includes('id: `out-${i + 1}`')],
		[/^ln-(\d+)$/, (n) => Number(n) >= 1 && Number(n) <= 20],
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

test('the code in the canvas is the lesson code, verbatim in both languages', async () => {
	const component = await readFile(COMPONENT, 'utf8');
	for (const [lang, suffix] of [
		['es', 'Es'],
		['en', 'En'],
	]) {
		const lesson = await readFile(`src/content/courses/c/${FILE}.${lang}.md`, 'utf8');
		const blocks = [...lesson.matchAll(/```c\n([\s\S]*?)\n```/g)].map((match) => match[1]);
		for (const name of ['remove', 'loop', 'double']) {
			const shown = component.match(new RegExp(`const ${name}${suffix} = String\\.raw\`([\\s\\S]*?)\`;`))?.[1];
			assert.ok(shown, `${name}${suffix} exists`);
			assert.ok(blocks.some((block) => block.includes(shown)), `${name}${suffix} is a contiguous fragment of the lesson`);
		}
	}
	assert.match(component, /highlightCode\(code, 'c'\)/);
});

test('component mounts the player on a 16:9 canvas and keeps its palette in one token block', async () => {
	const component = await readFile(COMPONENT, 'utf8');
	assert.match(component, /import AnimationPlayer from '\.\.\/animations\/AnimationPlayer\.astro'/);
	assert.match(component, /import { script } from '\.\.\/\.\.\/data\/animations\/lista-circular-c'/);
	assert.match(component, /@import '\.\.\/\.\.\/styles\/animation-scene\.css'/);
	assert.equal((component.match(/slot="scene"/g) ?? []).length, 1);
	assert.match(component, /<svg class="mg-canvas xj-canvas" viewBox="0 0 1280 720"/);

	// Approved palette exception (DESIGN.md §8): raw colors only as `--xj-*` token values.
	const hexLines = component.split('\n').filter((line) => /(?<!&)#[0-9a-fA-F]{3,8}\b/.test(line));
	assert.ok(hexLines.length > 0);
	for (const line of hexLines) assert.match(line, /^\s*--xj-[a-z-]+: #[0-9a-f]{6};$/, `raw color outside the token block: ${line.trim()}`);
	assert.match(component, /--xj-deep: #00203a;/);
	assert.match(component, /--xj-magenta: #f7038a;/);
	assert.doesNotMatch(component, /var\(--color-/);
});
