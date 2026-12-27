import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import { animations, getAnimationsForLesson, getLessonForAnimation } from '../src/data/animations.ts';
import { script } from '../src/data/animations/del-enunciado-al-algoritmo-c.ts';
import { resolveScript, validateScript, cueEnd } from '../src/utils/animations.ts';

const SLUG = 'del-enunciado-al-algoritmo-c';
const LESSON = 'estrategias-de-resolucion-de-problemas';
const FILE = '03-estrategias-de-resolucion-de-problemas';
const COMPONENT = `src/components/animaciones/${SLUG}.astro`;

const cues = Object.fromEntries(script.steps.map((step) => [step.id, step.motion.cues]));
const has = (id, cue) => cues[id].some((entry) => Object.entries(cue).every(([key, value]) => entry[key] === value));

test(`catalog binds ${SLUG} to c/${LESSON}`, () => {
	const animation = animations.find((entry) => entry.slug === SLUG);
	assert.ok(animation);
	assert.deepEqual(animation.lesson, { course: 'c', slug: LESSON });
	assert.deepEqual(animation.tag, { es: 'C', en: 'C' });
	assert.ok(getAnimationsForLesson('c', LESSON).some((entry) => entry.slug === SLUG));
	assert.deepEqual(getLessonForAnimation(SLUG), { course: 'c', slug: LESSON });
	assert.ok(existsSync(`public${animation.image}`));
	assert.ok(existsSync(`src/content/courses/c/${FILE}.es.md`));
	assert.ok(existsSync(`src/content/courses/c/${FILE}.en.md`));
});

test('script is valid: six scenes played as motion steps on one canvas', () => {
	assert.deepEqual(validateScript(script), []);
	assert.deepEqual(
		script.chapters.map((chapter) => chapter.id),
		['statement', 'split', 'pseudocode', 'flowchart', 'deskcheck', 'method'],
	);
	assert.deepEqual(
		script.steps.map((step) => step.id),
		['statement', 'split', 'pseudocode', 'flowchart', 'cases', 'bug', 'fix', 'method'],
	);
	for (const step of script.steps) {
		assert.equal(step.scene, 'journey', `${step.id} plays on the single canvas`);
		assert.ok(step.subtitles.every((sub) => typeof sub.at === 'number'), `${step.id} pins captions`);
		const starts = step.motion.cues.map((cue) => cue.at);
		assert.deepEqual(starts, [...starts].sort((a, b) => a - b), `${step.id} lists its cues in order`);
	}
});

test('nothing starts a move before its previous one ends', () => {
	for (const step of script.steps) {
		const moves = step.motion.cues.filter((cue) => cue.do === 'move');
		for (const el of new Set(moves.map((cue) => cue.el))) {
			const own = moves.filter((cue) => cue.el === el);
			own.slice(1).forEach((cue, index) => {
				assert.ok(cue.at >= cueEnd(own[index]), `${step.id}: ${el} moves to ${cue.to} while still travelling`);
			});
		}
	}
});

test('the film lasts between 90 and 120 seconds in both languages', () => {
	for (const lang of ['es', 'en']) {
		const steps = resolveScript(script, lang).steps;
		const total = steps.reduce((sum, step) => sum + step.duration, 0);
		console.log(`${SLUG} ${lang}: ${(total / 1000).toFixed(1)} s`);
		assert.ok(total >= 90_000 && total <= 120_000, `${lang} runs for ${Math.round(total / 1000)} s`);
		for (const step of steps) {
			assert.ok(step.duration > Math.max(...step.motion.cues.map(cueEnd)), `${step.id} (${lang}) outlasts its cues`);
		}
	}
});

test('every step has a bilingual title and two or three short captions', () => {
	for (const step of script.steps) {
		assert.ok(step.subtitles.length >= 2 && step.subtitles.length <= 3, `${step.id} narrates in two or three captions`);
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

test('narration answers the questions of the film in neutral Spanish', () => {
	const all = narration('es');
	for (const concept of [
		// What are the data, the results and the constraints?
		'los datos, los resultados y las restricciones',
		'dato: `total`',
		'resultado: `a_pagar`',
		'desde $10 000 inclusive',
		// Why split the problem?
		'aísla la dificultad en una sola parte',
		'solo lo segundo es difícil',
		// What does the arrow mean?
		'«toma el valor de»',
		'la sangría',
		// What does each flowchart shape mean?
		'óvalo marca inicio o fin',
		'paralelogramo, entrada o salida',
		'rectángulo es una acción',
		'rombo una decisión',
		'la flecha indica qué sigue',
		'vuelven a unirse',
		// Why test the edge?
		'prueba de escritorio',
		'cada camino necesita un caso',
		'se prueba el borde',
		'«o más»',
		'por eso se prueban los bordes',
		// When is C written?
		'problema, estrategia, pseudocódigo, prueba de escritorio, c y costo',
		'quinto lugar',
	]) {
		assert.ok(all.includes(concept), `narration should mention ${concept}`);
	}
	// Neutral Latin American Spanish: no voseo.
	assert.doesNotMatch(all, /(?<!\p{L})(mirá|fijate|pensá|tenés|podés|querés|sabés|vos|escribí|hacé|usá|probá|leé)(?!\p{L})/u);
});

test('the English narration answers the same questions', () => {
	const all = narration('en');
	for (const concept of [
		'the data, the results and the constraints',
		'data: `total`',
		'result: `to_pay`',
		'from $10,000 inclusive',
		'isolates the difficulty in one part',
		'only the second is hard',
		'“takes the value of”',
		'indentation',
		'oval marks start or end',
		'parallelogram, input or output',
		'rectangle is an action',
		'diamond a decision',
		'arrow shows what is next',
		'join again',
		'desk check',
		'each path needs a case',
		'test the edge',
		'“or more”',
		'test the edges',
		'problem, strategy, pseudocode, desk check, c and cost',
		'c comes fifth',
	]) {
		assert.ok(all.includes(concept), `English narration should mention ${concept}`);
	}
});

test('the desk check runs the lesson cases through the right branches', () => {
	const visits = (id, el) => cues[id].filter((cue) => cue.do === 'move' && cue.el === el).map((cue) => cue.to);
	const yes = ['a-read', 'a-dec', 'a-ten', 'a-sub', 'a-show'];
	const no = ['a-read', 'a-dec', 'a-zero', 'a-sub', 'a-show'];
	assert.deepEqual(visits('cases', 'tk-a'), yes, '12000 takes the discount');
	assert.deepEqual(visits('cases', 'tk-b'), no, '8000 does not');
	assert.deepEqual(visits('bug', 'tk-c'), no, 'with > the limit loses its discount');
	assert.deepEqual(visits('fix', 'tk-d'), yes, 'with >= the limit gets it');
	for (const [id, row] of [['cases', 0], ['cases', 1], ['bug', 2], ['fix', 3]]) {
		for (const column of [0, 1, 2, 3]) assert.ok(has(id, { do: 'enter', el: `td-${row}-${column}` }), `row ${row} of the desk check`);
	}
	assert.ok(has('bug', { do: 'exit', el: 'code-2' }) && has('bug', { do: 'enter', el: 'code-2-bad' }));
	assert.ok(has('fix', { do: 'exit', el: 'code-2-bad' }) && has('fix', { do: 'enter', el: 'code-2' }));
	assert.deepEqual(cues.method.find((cue) => cue.do === 'camera').to, 'all');
});

test('every scene and cue target exists in the component', async () => {
	const component = await readFile(COMPONENT, 'utf8');
	assert.equal((component.match(/data-scene="/g) ?? []).length, 1);
	assert.match(component, /data-scene="journey" data-motion/);

	// Ids built in a loop or listed in the frontmatter (`id: 'lb-yes'`) count as present.
	const built = [
		[/^code-\d$/, '`code-${index + 1}`'],
		[/^ln-\d$/, '`ln-${index + 1}`'],
		[/^out-\d$/, '`out-${index}`'],
		[/^m-(start|read|dec|ten|zero|sub|show|end)$/, '`m-${module.id}`'],
		[/^on-(read|dec|ten|zero|sub|show)-(flow|violet|magenta)$/, '`on-${module.id}-${tone}`'],
		[/^a-(read|dec|ten|zero|sub|show)$/, '`a-${module.id}`'],
		[/^tr-\d$/, '`tr-${index}`'],
		[/^td-\d-\d$/, '`td-${index}-${column}`'],
		[/^step-\d$/, '`step-${step.n}`'],
	];
	const known = (id) =>
		component.includes(`data-el="${id}"`) ||
		component.includes(`id: '${id}'`) ||
		component.includes(`anchor: '${id}'`) ||
		built.some(([pattern, needle]) => pattern.test(id) && component.includes(needle));

	for (const step of script.steps) {
		for (const cue of step.motion.cues) {
			for (const id of [cue.el, ...(cue.to === 'all' ? [] : [cue.to].flat())].filter(Boolean)) {
				assert.ok(known(id), `the canvas lacks "${id}" (cue ${cue.do} of ${step.id})`);
			}
		}
	}
});

test('the editor shows the lesson pseudocode in both languages', async () => {
	const component = await readFile(COMPONENT, 'utf8');
	const block = async (lang) => {
		const lesson = await readFile(`src/content/courses/c/${FILE}.${lang}.md`, 'utf8');
		return lesson.match(/```text\n([\s\S]*?)\n```/)[1].split('\n');
	};
	const [es, en] = [await block('es'), await block('en')];
	assert.equal(es.length, 7);
	es.forEach((line, index) => assert.ok(component.includes(`t('${line}', '${en[index]}')`), `missing line: ${line}`));
	assert.doesNotMatch(component, /highlightCode/, 'pseudocode is not colored as C');
});

test('component mounts the player on a 16:9 canvas and keeps its palette in one token block', async () => {
	const component = await readFile(COMPONENT, 'utf8');
	assert.match(component, /import AnimationPlayer from '\.\.\/animations\/AnimationPlayer\.astro'/);
	assert.match(component, /import { script } from '\.\.\/\.\.\/data\/animations\/del-enunciado-al-algoritmo-c'/);
	assert.match(component, /@import '\.\.\/\.\.\/styles\/animation-scene\.css'/);
	assert.equal((component.match(/slot="scene"/g) ?? []).length, 1);
	assert.match(component, /<svg class="mg-canvas xj-canvas" viewBox="0 0 1280 720"/);
	assert.doesNotMatch(component, /<filter|filter:/, 'no SVG filters');
	const hexLines = component.split('\n').filter((line) => /(?<!&)#[0-9a-fA-F]{3,8}\b/.test(line));
	assert.ok(hexLines.length > 0);
	for (const line of hexLines) assert.match(line, /^\s*--xj-[a-z-]+: #[0-9a-f]{6};$/, `raw color outside the token block: ${line.trim()}`);
	assert.doesNotMatch(component, /var\(--color-/, 'the film does not mix Organic colors into its palette');
});

test('the thumbnail stays in the Organic palette', async () => {
	const thumbnail = await readFile(`public/img/animations/${SLUG}.svg`, 'utf8');
	const organic = new Set(['#f1e8d9', '#faf5ec', '#292b30', '#c0714a', '#e8a27c', '#7d9a76']);
	for (const hex of thumbnail.match(/#[0-9a-fA-F]{6}\b/g) ?? []) assert.ok(organic.has(hex.toLowerCase()), `foreign color ${hex}`);
});
