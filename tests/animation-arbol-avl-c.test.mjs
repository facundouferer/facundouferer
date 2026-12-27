import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import { animations, getAnimationsForLesson, getLessonForAnimation } from '../src/data/animations.ts';
import { script } from '../src/data/animations/arbol-avl-c.ts';
import { resolveScript, validateScript, cueEnd } from '../src/utils/animations.ts';

const SLUG = 'arbol-avl-c';
const LESSON = 'arboles-balanceados-avl';
// The lesson frontmatter slug (LESSON) differs from the file name (FILE).
const FILE = '42-arboles-balanceados-avl';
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
		['cost', 'factor', 'rotation', 'climb', 'elbow', 'guarantee'],
	);
	assert.deepEqual(
		script.steps.map((step) => step.id),
		['cost', 'factor', 'third', 'rotate', 'climb', 'elbow', 'double', 'close'],
	);
	for (const step of script.steps) {
		assert.equal(step.scene, 'journey', `${step.id} plays on the single canvas`);
		assert.ok(step.motion, `${step.id} is a motion step`);
		assert.ok(step.subtitles.every((sub) => typeof sub.at === 'number'), `${step.id} pins captions`);
		assert.ok(step.motion.cues.length >= 10, `${step.id} choreographs the canvas`);
		const starts = step.motion.cues.map((cue) => cue.at);
		assert.deepEqual(starts, [...starts].sort((a, b) => a - b), `${step.id} lists its cues in order`);
	}
	const kinds = new Set(script.steps.flatMap((step) => step.motion.cues.map((cue) => cue.do)));
	for (const kind of ['enter', 'exit', 'draw', 'type', 'move', 'pulse', 'flow', 'camera']) assert.ok(kinds.has(kind), `uses the ${kind} cue`);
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
		// Why does the shape matter?
		'lista de altura 5',
		'el costo depende de la altura',
		// What is the balance factor and which values are allowed?
		'la altura izquierda menos la derecha',
		'-1, 0 y 1',
		// What does a rotation change and keep?
		'solo cambian punteros',
		'el orden se conserva',
		'del que bajó',
		// Which node is corrected?
		'el primer desbalanceado',
		// How is an elbow solved?
		'codo',
		'primero se rota el hijo',
		'después el nodo',
		// What does the AVL tree guarantee?
		'como máximo una corrección',
		'siempre `o(log n)`',
	]) {
		assert.ok(all.includes(concept.toLowerCase()), `narration should mention ${concept}`);
	}
	assert.doesNotMatch(all, /(?<![a-záéíóúñ])(mirá|fijate|pensá|tenés|podés|querés|sabés|hacé|contá|leé|insertá|rotá)(?![a-záéíóúñ])/i);
});

test('narration answers the same questions in English', () => {
	const all = narration('en');
	for (const concept of [
		'list of height 5',
		'cost depends on height',
		'left height minus the right height',
		'-1, 0 and 1',
		'only pointers change',
		'order is preserved',
		'went down',
		'first unbalanced',
		'elbow',
		'first rotate the child',
		'then the node',
		'at most one fix',
		'always `o(log n)`',
	]) {
		assert.ok(all.includes(concept.toLowerCase()), `narration should mention ${concept}`);
	}
});

test('every scene and cue target exists in the component', async () => {
	const component = await readFile(COMPONENT, 'utf8');
	assert.equal((component.match(/data-scene="/g) ?? []).length, 1);
	assert.match(component, /data-scene="journey" data-motion/);
	// Ids built from lists count as present when the list that builds them does.
	const built = [
		[/^e-\d+-\d+-\d-\d$/, "id.startsWith('e-')"],
		[/^s-\d+-\d-m?\d$/, "id.startsWith('s-')"],
		[/^plain-[1-5]0$/, 'data-el={`plain-${node.key}`}'],
		[/^ins-(10|20|30|40|50|25)$/, '[10, 20, 30, 40, 50, 25].map(insert)'],
		[/^ax-\d+$/, 'data-el={`ax-${key}`}'],
		[/^n\d+$/, 'data-el={`n${key}`}'],
		[/^n\d+-box$/, 'data-el={`n${key}-box`}'],
		[/^bad-\d+$/, 'data-el={`bad-${key}`}'],
		[/^up-\d+$/, 'data-el={`up-${key}`}'],
		[/^out-[0-6]$/, 'data-el={`out-${row}`}'],
		[/^p-\d+-[0-3]$/, 'id: `p-${key}-${depth}`'],
		[/^r-[1-3]0$/, 'id: `r-${key}`'],
		[/^c-[0-4]$/, 'id: `c-${i}`'],
		[/^b-\d0$/, 'id: `b-${node.key}`'],
		[/^ln-([1-9]|1\d|2[0-5])$/, 'data-anchor={`ln-${item.n}`}'],
	];
	const known = (id) =>
		component.includes(`data-el="${id}"`) ||
		component.includes(`id: '${id}'`) ||
		component.includes(`shotAt('${id}'`) ||
		built.some(([pattern, source]) => pattern.test(id) && component.includes(source));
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
	for (const [lang, name, first] of [
		['es', 'programEs', 'Nodo *rotar_izquierda'],
		['en', 'programEn', 'Node *rotate_left'],
	]) {
		const lesson = await readFile(`src/content/courses/c/${FILE}.${lang}.md`, 'utf8');
		const shown = component.match(new RegExp(`const ${name} = String\\.raw\`([\\s\\S]*?)\`;`))?.[1];
		assert.ok(shown?.startsWith(first));
		assert.equal(shown.split('\n').length, 25);
		assert.ok(lesson.includes(`\n${shown}\n`), `${lang} fragment matches the lesson`);
		const printed = [...lesson.matchAll(/```text\n([\s\S]*?)\n```/g)].map((m) => m[1]).find((b) => b.startsWith('        50'));
		for (const line of printed.split('\n')) assert.ok(component.includes(line.includes(':') ? line.split(':')[0] : `'${line}'`), line);
	}
	assert.match(component, /highlightCode\(source, 'c'\)/);
});

test('component mounts the player on a 16:9 canvas and keeps its palette in one token block', async () => {
	const component = await readFile(COMPONENT, 'utf8');
	assert.match(component, /import AnimationPlayer from '\.\.\/animations\/AnimationPlayer\.astro'/);
	assert.match(component, /import { script } from '\.\.\/\.\.\/data\/animations\/arbol-avl-c'/);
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


/** The lesson's insertion, run for real: returns every node with its depth, stored height and factor. */
function avl(values) {
	const height = (n) => (n ? n.height : 0);
	const factor = (n) => height(n.left) - height(n.right);
	const update = (n) => (n.height = 1 + Math.max(height(n.left), height(n.right)));
	const rotate = (n, from, to) => {
		const child = n[from];
		n[from] = child[to];
		child[to] = n;
		update(n);
		update(child);
		return child;
	};
	const balance = (n) => {
		if (factor(n) === 2) {
			if (factor(n.left) < 0) n.left = rotate(n.left, 'right', 'left');
			return rotate(n, 'left', 'right');
		}
		if (factor(n) === -2) {
			if (factor(n.right) > 0) n.right = rotate(n.right, 'left', 'right');
			return rotate(n, 'right', 'left');
		}
		return n;
	};
	const insert = (n, value) => {
		if (!n) return { value, height: 1, left: null, right: null };
		const side = value < n.value ? 'left' : 'right';
		n[side] = insert(n[side], value);
		update(n);
		return balance(n);
	};
	const root = values.reduce(insert, null);
	const nodes = {};
	const edges = [];
	const walk = (n, depth) => {
		nodes[n.value] = { depth, height: n.height, factor: factor(n) };
		for (const child of [n.left, n.right]) {
			if (!child) continue;
			edges.push(`e-${n.value}-${child.value}-${depth}-${depth + 1}`);
			walk(child, depth + 1);
		}
	};
	walk(root, 0);
	return { root: root.value, nodes, edges: edges.sort() };
}

/** Where each node is born, read from the component. */
async function bornDepths() {
	const component = await readFile(COMPONENT, 'utf8');
	const literal = component.match(/const born: Record<number, number> = \{([^}]*)\}/)[1];
	return Object.fromEntries([...literal.matchAll(/(\d+): (\d)/g)].map(([, k, d]) => [k, Number(d)]));
}

/** Plays the cues and calls `check` after every one, with what is visible and where each node is. */
function replay(born, check) {
	const visible = new Set();
	const depth = { ...born };
	for (const step of script.steps) {
		for (const cue of step.motion.cues) {
			if (cue.do === 'enter' || cue.do === 'draw') visible.add(cue.el);
			if (cue.do === 'exit') visible.delete(cue.el);
			const moved = cue.do === 'move' && cue.el.match(/^n(\d+)$/);
			if (moved) depth[moved[1]] = Number(cue.to.split('-')[2]);
			check({ step, cue, visible, depth });
		}
		check({ step, visible, depth, end: true });
	}
}

test('every visible pointer joins the two nodes where they are, at every moment', async () => {
	replay(await bornDepths(), ({ step, visible, depth }) => {
		for (const id of visible) {
			if (!id.startsWith('e-')) continue;
			const [, p, c, dp, dc] = id.split('-').map(String);
			assert.ok(visible.has(`n${p}`) && visible.has(`n${c}`), `${step.id}: ${id} without its nodes`);
			assert.deepEqual([depth[p], depth[c]], [Number(dp), Number(dc)], `${step.id}: ${id} does not follow its nodes`);
		}
	});
});

test('pointers are erased before a node slides and drawn after it arrives', () => {
	for (const step of script.steps) {
		const cues = step.motion.cues;
		for (const move of cues.filter((cue) => cue.do === 'move' && /^n\d+$/.test(cue.el))) {
			const key = move.el.slice(1);
			for (const cue of cues.filter((c) => /^e-/.test(c.el ?? '') && c.el.split('-').slice(1, 3).includes(key))) {
				if (cue.do === 'exit' && cue.at <= move.at) assert.ok(cueEnd(cue) <= move.at, `${step.id}: ${cue.el} still visible while ${key} slides`);
				if (cue.do === 'draw' && cue.at >= move.at) assert.ok(cue.at >= cueEnd(move), `${step.id}: ${cue.el} drawn before ${key} arrives`);
			}
		}
	}
});

test('after each insertion the tree, the heights and the factors are the real ones', async () => {
	// Which values are in the tree when each step ends.
	const inserted = { factor: 2, third: 3, rotate: 3, climb: 5, elbow: 6, double: 6, close: 6 };
	const values = [10, 20, 30, 40, 50, 25];
	replay(await bornDepths(), ({ step, visible, depth, end }) => {
		if (!end || !(step.id in inserted)) return;
		// Before a rotation runs, the picture is the unbalanced tree of a plain insertion.
		if (step.id === 'third' || step.id === 'elbow') return;
		const tree = avl(values.slice(0, inserted[step.id]));
		assert.deepEqual([...visible].filter((id) => id.startsWith('e-')).sort(), tree.edges, `${step.id} pointers`);
		const stored = [...visible].filter((id) => id.startsWith('s-')).sort();
		const expected = Object.entries(tree.nodes).map(([k, n]) => `s-${k}-${n.height}-${n.factor < 0 ? `m${-n.factor}` : n.factor}`);
		assert.deepEqual(stored, expected.sort(), `${step.id} heights and factors`);
		for (const [k, n] of Object.entries(tree.nodes)) assert.equal(depth[k], n.depth, `${step.id}: depth of ${k}`);
	});
});

test('the two unbalanced moments show factor -2 on the right node', async () => {
	const seen = {};
	replay(await bornDepths(), ({ step, visible, end }) => {
		if (end) seen[step.id] = [...visible].filter((id) => id.startsWith('s-')).sort();
	});
	assert.deepEqual(seen.third, ['s-10-3-m2', 's-20-2-m1', 's-30-1-0']);
	assert.deepEqual(seen.elbow, ['s-10-1-0', 's-20-4-m2', 's-25-1-0', 's-30-2-1', 's-40-3-1', 's-50-1-0']);
});

test('the bar and the flow never start a move before the previous one ends', () => {
	for (const step of script.steps) {
		for (const el of ['hl', 'fx', 'probe', 'root']) {
			const moves = step.motion.cues.filter((cue) => cue.do === 'move' && cue.el === el);
			for (let i = 1; i < moves.length; i += 1) assert.ok(moves[i].at >= cueEnd(moves[i - 1]), `${step.id}: ${el} at ${moves[i].at}`);
		}
	}
});

test('the pointers are drawn between node positions, one per parent and child', async () => {
	const component = await readFile(COMPONENT, 'utf8');
	assert.match(component, /d: `M\$\{column\[p\]\} \$\{rowY\(dp\)\} L\$\{column\[c\]\} \$\{rowY\(dc\)\}`/);
});
