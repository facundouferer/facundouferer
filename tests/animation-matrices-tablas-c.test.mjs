import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import { animations, getAnimationsForLesson, getLessonForAnimation } from '../src/data/animations.ts';
import { script } from '../src/data/animations/matrices-tablas-c.ts';
import { resolveScript, validateScript, cueEnd } from '../src/utils/animations.ts';

const SLUG = 'matrices-tablas-c';
const LESSON = 'matrices-y-tablas-estadisticas';
const FILE = '23-matrices-y-tablas-estadisticas';
const COMPONENT = `src/components/animaciones/${SLUG}.astro`;

// The lesson's data: major and shift of each enrolment.
const major = [0, 1, 0, 2, 1, 0, 1, 1, 2, 0, 1, 7];
const shift = [2, 0, 2, 1, 2, 0, 0, 2, 1, 2, 1, 0];
const table = [0, 1, 2].map(() => [0, 0, 0]);
for (let i = 0; i < 11; i += 1) table[major[i]][shift[i]] += 1;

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
		['criteria', 'index', 'fill', 'validate', 'totals', 'questions'],
	);
	assert.deepEqual(
		script.steps.map((step) => step.id),
		['two-criteria', 'index', 'several', 'rest', 'invalid', 'rows', 'columns', 'close'],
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

test('a particle or bar never starts a move before the previous one ends', () => {
	for (const step of script.steps) {
		for (const el of ['fx', 'hl']) {
			let free = 0;
			for (const cue of step.motion.cues.filter((c) => c.do === 'move' && c.el === el)) {
				assert.ok(cue.at >= free, `${el} overlaps at ${cue.at} in ${step.id}`);
				free = cueEnd(cue);
			}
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

// 1. What decides row and column? 2. Why no chain of ifs? 3. Why validate?
// 4. How do row and column totals differ? 5. Over which total is the percentage, and why `> 0`?
// 6. What are the two stages?
test('narration answers the six questions of the brief in neutral Spanish', () => {
	const all = narration('es');
	for (const concept of [
		'dos criterios',
		'una fila por carrera y una columna por turno',
		'empiezan en 0',
		'son los índices',
		'sin ninguna cadena de `if`',
		'fuera del arreglo',
		'antes de usarla como índice',
		'se fija la fila',
		'se fija la columna',
		'filas y columnas suman 11',
		'sobre el total de la fila',
		'evita dividir por cero',
		'primero se construye la tabla',
		'una sola vez',
	]) {
		assert.ok(all.includes(concept.toLowerCase()), `narration should mention ${concept}`);
	}
	assert.doesNotMatch(all, /(?<![a-záéíóúñ])(mirá|fijate|pensá|tenés|podés|querés|sabés|hacé|contá|leé)(?![a-záéíóúñ])/i);
});

test('narration answers the same questions in English', () => {
	const all = narration('en');
	for (const concept of [
		'two criteria',
		'one row per major and one column per shift',
		'start at 0',
		'are the indexes',
		'with no chain of `if`s',
		'outside the array',
		'before it is used as an index',
		'fix the row',
		'fixing the column',
		'rows and columns both add to 11',
		'over the row total',
		'avoids dividing by zero',
		'first build the table',
		'just once',
	]) {
		assert.ok(all.includes(concept.toLowerCase()), `narration should mention ${concept}`);
	}
});

const allCues = script.steps.flatMap((step) => step.motion.cues);

test('every counter shows the values the program computes, one at a time', () => {
	for (const f of [0, 1, 2]) {
		for (const c of [0, 1, 2]) {
			const seen = allCues.filter((cue) => cue.do === 'enter' && new RegExp(`^v${f}${c}-\\d$`).test(cue.el)).map((cue) => cue.el);
			assert.deepEqual(seen, Array.from({ length: table[f][c] + 1 }, (_, k) => `v${f}${c}-${k}`));
		}
	}
});

test('the particle follows the program: card, condition, then its cell or the tray', () => {
	const route = allCues.filter((cue) => cue.do === 'move' && cue.el === 'fx').map((cue) => cue.to);
	const expected = major.flatMap((f, i) => [`a-k${i}`, 'a-gate', f < 3 ? `a-g${f}${shift[i]}` : 'a-tray']);
	// The first card is where the particle starts.
	assert.deepEqual(route, expected.slice(1));
});

test('totals, percentages and output match the data', async () => {
	const component = await readFile(COMPONENT, 'utf8');
	const rows = table.map((row) => row.reduce((a, b) => a + b, 0));
	const cols = [0, 1, 2].map((c) => table.reduce((a, row) => a + row[c], 0));
	assert.ok(component.includes(`[${rows.join(', ')}].map((value, f)`));
	assert.ok(component.includes(`[${cols.join(', ')}].map((value, c)`));
	for (const f of [0, 1, 2]) {
		const line = [String(f).padStart(7), ...table[f].map((v) => String(v).padStart(6)), String(rows[f]).padStart(7), ((100 * table[f][2]) / rows[f]).toFixed(1).padStart(9)].join('');
		assert.ok(component.includes(`'${line}'`), `output row ${f}`);
		for (const lang of ['es', 'en']) {
			const lesson = await readFile(`src/content/courses/c/${FILE}.${lang}.md`, 'utf8');
			assert.ok(lesson.includes(line), `${lang} lesson prints row ${f}`);
		}
	}
});

test('every scene and cue target exists in the component', async () => {
	const component = await readFile(COMPONENT, 'utf8');
	assert.equal((component.match(/data-scene="/g) ?? []).length, 1);
	assert.match(component, /data-scene="journey" data-motion/);

	const spots = component.slice(component.indexOf('const spots'), component.indexOf('const modules'));
	// Ids built from lists count as present when the list that builds them does.
	const built = [
		[/^m-(\d+)$/, (n) => spots.includes(`\t${n}: `)],
		[/^(card|used|sel)-(\d|1[01])$/, (kind) => component.includes(`data-el={\`${kind}-\${card.i}\`}`)],
		[/^a-(k)(?:\d|1[01])$/, () => component.includes('id: `a-k${card.i}`')],
		[/^a-(g)[0-2]{2}$/, () => component.includes('id: `a-g${cell.id}`')],
		[/^(cell)-[0-2]{2}$/, () => component.includes('data-el={`cell-${cell.id}`}')],
		[/^(v)[0-2]{2}-[0-3]$/, () => component.includes('id: `v${cell.id}-${k}`')],
		[/^(row|col|rt|ct|pc)-[0-2]$/, (kind) => component.includes(`id: \`${kind}-\${`)],
		[/^(inv|out)-[0-4]$/, (kind) => component.includes(`\`${kind}-\${`)],
		[/^ln-(\d+)$/, (n) => Number(n) >= 1 && Number(n) <= 27],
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

test('the code in the canvas is the lesson fragment, verbatim in both languages', async () => {
	const component = await readFile(COMPONENT, 'utf8');
	for (const [lang, name, marker] of [
		['es', 'programEs', 'int tabla[CARRERAS][TURNOS]'],
		['en', 'programEn', 'int table[MAJORS][SHIFTS]'],
	]) {
		const lesson = await readFile(`src/content/courses/c/${FILE}.${lang}.md`, 'utf8');
		const program = [...lesson.matchAll(/```c\n([\s\S]*?)\n```/g)].map((match) => match[1]).find((block) => block.includes(marker));
		const shown = component.match(new RegExp(`const ${name} = String\\.raw\`([\\s\\S]*?)\`;`))?.[1];
		assert.ok(program, `${lang} lesson has the two-way table program`);
		assert.ok(shown && program.includes(shown), `${lang} fragment matches the lesson`);
		assert.equal(shown.split('\n').length, 27);
	}
	assert.match(component, /highlightCode\(source, 'c'\)/);
});

test('component mounts the player on a 16:9 canvas and keeps its palette in one token block', async () => {
	const component = await readFile(COMPONENT, 'utf8');
	assert.match(component, /import AnimationPlayer from '\.\.\/animations\/AnimationPlayer\.astro'/);
	assert.match(component, /import { script } from '\.\.\/\.\.\/data\/animations\/matrices-tablas-c'/);
	assert.match(component, /@import '\.\.\/\.\.\/styles\/animation-scene\.css'/);
	assert.equal((component.match(/slot="scene"/g) ?? []).length, 1);
	assert.match(component, /<svg class="mg-canvas xj-canvas" viewBox="0 0 1280 720"/);

	const hexLines = component.split('\n').filter((line) => /(?<!&)#[0-9a-fA-F]{3,8}\b/.test(line));
	assert.ok(hexLines.length > 0);
	for (const line of hexLines) assert.match(line, /^\s*--xj-[a-z-]+: #[0-9a-f]{6};$/, `raw color outside the token block: ${line.trim()}`);
	assert.match(component, /--xj-deep: #00203a;/);
	assert.match(component, /--xj-magenta: #f7038a;/);
	assert.doesNotMatch(component, /var\(--color-/);
});
