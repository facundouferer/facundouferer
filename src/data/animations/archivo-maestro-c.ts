import type { AnimationScript, MotionCue, Subtitle } from './types';

// "Master and transactions": a two-minute short for the C lesson "Updating Master
// Files". It plays on a single persistent canvas (`data-scene="journey"` in
// `src/components/animaciones/archivo-maestro-c.astro`): the lesson's update loop on
// the left, and on the right one continuous journey. The old master and the
// transactions are two lanes with a read-ahead marker each, a work plate holds `key`,
// `current` and `exists`, and the new master grows one record at a time. Light blue
// is the flow, violet what resolves a key, magenta the invalid transaction.

const say = (es: string, en: string): Subtitle => ({ text: { es, en } });

/**
 * Pins captions on the step timeline: each one starts once the previous has been
 * read (same formula as `subtitleReadingTime`, for the slower locale) plus a pause,
 * or later when `from` asks for it. Cues are placed relative to those starts.
 */
const readingMs = (sub: Subtitle) => 1200 + Math.max(sub.text.es.length, sub.text.en.length) * 55;
function timed(...items: (Subtitle | [number, Subtitle])[]) {
	let at = 0;
	const starts: number[] = [];
	const list = items.map((item) => {
		const [from, sub] = Array.isArray(item) ? item : [0, item];
		at = Math.max(at, from);
		starts.push(at);
		const placed: Subtitle = { ...sub, at };
		at += readingMs(sub) + 200;
		return placed;
	});
	return { list, start: (index: number) => starts[index] ?? 0 };
}

/** Cues in chronological order: later cues must be scheduled after the ones they override. */
type Cues = MotionCue | Cues[];
const seq = (...cues: Cues[]): MotionCue[] =>
	(cues.flat(5) as MotionCue[])
		.map((cue, index) => ({ cue, index }))
		.sort((a, b) => a.cue.at - b.cue.at || a.index - b.index)
		.map((entry) => entry.cue);

/** Camera cue that frames one of the `shot-*` anchors exactly (they carry their own zoom). */
const shot = (at: number, to: string, dur: number): MotionCue => ({ at, do: 'camera', to: [to], dur, pad: 0 });

const enter = (at: number, ...els: string[]): MotionCue[] => els.map((el) => ({ at, do: 'enter' as const, el }));
const clear = (at: number, ...els: string[]): MotionCue[] => els.map((el) => ({ at, do: 'exit' as const, el, dur: 350 }));
const pulse = (at: number, el: string): MotionCue => ({ at, do: 'pulse', el });
const move = (at: number, el: string, to: string, dur = 500): MotionCue => ({ at, do: 'move', el, to, dur });
const draw = (at: number, el: string): MotionCue => ({ at, do: 'draw', el, dur: 800 });
const type = (at: number, el: string, dur = 700): MotionCue => ({ at, do: 'type', el, dur });

/** Runs editor line `line`: the bar slides to it, the flow reaches its module. */
const run = (at: number, line: number): MotionCue[] => [move(at, 'hl', `ln-${line}`, 300), move(at, 'fx', `a-m${line}`, 350), pulse(at + 350, `m-${line}`)];

/** The three slots of the work plate: each shows one value at a time. */
const shown: Record<string, string | undefined> = {};
const set = (at: number, slot: 'k' | 'ac' | 'ex', value: string): MotionCue[] => {
	const next = `${slot}-${value}`;
	const before = shown[slot];
	shown[slot] = next;
	if (before === next) return [pulse(at, next)];
	return [...(before ? [{ at, do: 'exit' as const, el: before, dur: 200 }] : []), { at: at + 100, do: 'enter', el: next, dur: 300 }];
};

/** Reads the next master record: the marker `m` moves on and the previous one is spent. */
const nextMaster = (at: number, i: number): Cues[] => [i === 4 ? enter(at, 'om-4') : [], move(at, 'pm', `a-pm${i}`), enter(at + 300, `used-om-${i - 1}`)];
/** Reads the next transaction. */
const nextChange = (at: number, i: number): Cues[] => [i === 5 ? enter(at, 'tx-5') : [], move(at, 'pv', `a-pv${i}`), enter(at + 300, `used-tx-${i - 1}`)];

/** Lines 2 to 4 and 6: choose the key, empty the plate, ask the master. */
const begin = (t: number, key: number): Cues[] => [
	run(t, 2),
	set(t + 400, 'k', String(key)),
	run(t + 700, 3),
	set(t + 1100, 'ac', '0'),
	run(t + 1400, 4),
	set(t + 1800, 'ex', 'f'),
	run(t + 2100, 6),
];
/** Lines 7 to 9: the master has the key, so its record goes to the plate. */
const take = (t: number, record: string, next: number): Cues[] => [
	run(t, 7),
	set(t + 400, 'ac', record),
	run(t + 700, 8),
	set(t + 1100, 'ex', 't'),
	run(t + 1400, 9),
	nextMaster(t + 1700, next),
];

const stateStep = timed(
	say('El maestro guarda el estado actual; las novedades, lo que pasó desde la última actualización.', 'The master stores the current state; the transactions, what happened since the last update.'),
	say('Los dos están ordenados por código. No se modifica el maestro: se escribe uno nuevo.', 'Both are sorted by code. The master is not modified: a new one is written.'),
);
const smallerStep = timed(
	say('Se leen `m` y `v` antes del ciclo. `clave` es la menor de sus dos códigos: aquí, 10.', '`m` and `t` are read before the loop. `key` is the smaller of their two codes: here, 10.'),
	say('El maestro tiene el 10: se copia a `actual`, `existe` pasa a verdadero y se lee otro.', 'The master has 10: it is copied to `current`, `exists` becomes true and another is read.'),
);
const modifyStep = timed(
	say('`aplicar` recibe cada novedad de esa clave. La `M` resta 5 al stock: 40 − 5 = 35.', '`apply` gets each transaction of that key. The `M` takes 5 from the stock: 40 − 5 = 35.'),
	say('La siguiente es del 15. Como `existe` es verdadero, se escribe 10 Yerba 35 en el nuevo.', 'The next one is for 15. Since `exists` is true, 10 Yerba 35 goes to the new file.'),
);
const addStep = timed(
	say('La menor clave es 15. El maestro no la tiene: `existe` queda en falso y `m` no avanza.', 'The smaller key is 15. The master lacks it: `exists` stays false and `m` does not move.'),
	say('La `A` crea Té con 30 y pone `existe` en verdadero. Después, la `M` suma 10: 40.', 'The `A` creates Tea with 30 and sets `exists` to true. Then the `M` adds 10: 40.'),
	say('Se aplicaron dos novedades de una misma clave, en orden. Se escribe 15 Té 40.', 'Two transactions of one key were applied, in order. 15 Tea 40 is written.'),
);
const copyStep = timed(
	say('La clave 20 no tiene novedades: el registro pasa igual, con 25, al maestro nuevo.', 'Key 20 has no transactions: the record goes to the new master unchanged, with 25.'),
);
const deleteStep = timed(
	say('La clave 30 está en el maestro y su novedad es una baja: `existe` pasa a falso.', 'Key 30 is in the master and its transaction is a deletion: `exists` becomes false.'),
	say('Como `existe` es falso, no se escribe nada: así una baja quita el registro.', 'Since `exists` is false, nothing is written: that is how a deletion removes it.'),
);
const endStep = timed(
	say('La clave 40 se copia. El maestro viejo se terminó: `m.codigo` vale `CLAVE_ALTA`.', 'Key 40 is copied. The old master is over: `m.code` now holds `HIGH_KEY`.'),
	say('La 50 trae una `M`, pero no existe: es inválida. Se informa y no se escribe.', 'Key 50 brings an `M` but does not exist: it is invalid, reported and not written.'),
	say('Las dos claves son altas: el ciclo termina y `main` muestra el maestro nuevo.', 'Both keys are high: the loop ends and `main` shows the new master.'),
);
const replaceStep = timed(
	say('Antes de reemplazar se comprueba `fclose`: si falla, el nuevo puede estar incompleto.', 'Before replacing, `fclose` is checked: if it fails, the new file may be incomplete.'),
	say('Si la luz se corta mientras se escribe, el maestro original sigue intacto.', 'If the power fails while writing, the original master is still intact.'),
	say('Recién entonces, el viejo se renombra como respaldo y el nuevo toma su nombre.', 'Only then is the old one renamed as a backup and the new one takes its name.'),
);

const modules = [1, 2, 3, 4, 6, 7, 8, 9, 11, 12, 13, 15].map((n) => `m-${n}`);
const tracks = ['lane-head', 'lane-take', 'lane-skip', 'lane-apply', 'lane-write'];
const ids = (prefix: string, count: number) => Array.from({ length: count }, (_, i) => `${prefix}-${i}`);

export const script: AnimationScript = {
	chapters: [
		{ id: 'files', label: { es: 'Dos archivos', en: 'Two files' } },
		{ id: 'first', label: { es: 'La menor clave', en: 'The smaller key' } },
		{ id: 'add', label: { es: 'Un alta', en: 'An addition' } },
		{ id: 'drop', label: { es: 'Copiar y borrar', en: 'Copy and delete' } },
		{ id: 'end', label: { es: 'El final', en: 'The end' } },
		{ id: 'replace', label: { es: 'Reemplazar', en: 'Replace' } },
	],
	steps: [
		// ─── Scene 1. State and events ───────────────────────────────────────
		{
			id: 'state',
			chapter: 'files',
			scene: 'journey',
			title: { es: 'Estado y movimientos', en: 'State and movements' },
			subtitles: stateStep.list,
			motion: {
				cues: seq(
					shot(0, 'shot-top', 1600),
					enter(200, 'h-om'),
					ids('om', 4).map((el, i): MotionCue => ({ at: 500 + i * 250, do: 'enter', el, dur: 350 })),
					enter(1600, 'h-tx'),
					ids('tx', 5).map((el, i): MotionCue => ({ at: 1900 + i * 250, do: 'enter', el, dur: 350 })),
					enter(3300, 'c-state'),
					pulse(4200, 'h-om'),
					pulse(5200, 'h-tx'),
					clear(stateStep.start(1), 'c-state'),
					enter(stateStep.start(1) + 400, 'c-sorted'),
					ids('om', 4).map((el, i) => pulse(stateStep.start(1) + 700 + i * 200, el)),
					enter(stateStep.start(1) + 2400, 'h-nm', 'slots'),
					pulse(stateStep.start(1) + 3400, 'h-nm'),
				),
			},
		},

		// ─── Scene 2. The smaller key, a modification ────────────────────────
		{
			id: 'smaller',
			chapter: 'first',
			scene: 'journey',
			title: { es: 'La menor de las dos claves', en: 'The smaller of the two keys' },
			subtitles: smallerStep.list,
			motion: {
				cues: seq(
					shot(0, 'shot-all', 1600),
					clear(0, 'c-sorted'),
					enter(200, 'ed', 'file', 'cmd'),
					enter(400, ...modules),
					tracks.map((el) => draw(600, el)),
					enter(1000, 'plate', 'pm', 'pv'),
					enter(1700, 'hl', 'fx'),
					pulse(2200, 'om-0'),
					pulse(2200, 'tx-0'),
					run(2600, 1),
					begin(3400, 10),
					take(smallerStep.start(1) + 600, '10', 1),
				),
			},
		},
		{
			id: 'modify',
			chapter: 'first',
			scene: 'journey',
			title: { es: 'Modificar y escribir', en: 'Modify and write' },
			subtitles: modifyStep.list,
			motion: {
				cues: seq(
					run(200, 11),
					run(1200, 12),
					set(2200, 'ac', '10b'),
					pulse(2900, 'tx-0'),
					run(3600, 13),
					nextChange(4000, 1),
					run(modifyStep.start(1), 11),
					pulse(modifyStep.start(1) + 500, 'tx-1'),
					run(modifyStep.start(1) + 1800, 15),
					enter(modifyStep.start(1) + 2400, 'nm-0'),
					run(modifyStep.start(1) + 3600, 1),
				),
			},
		},

		// ─── Scene 3. An addition ────────────────────────────────────────────
		{
			id: 'add',
			chapter: 'add',
			scene: 'journey',
			title: { es: 'Una clave que no estaba', en: 'A key that was not there' },
			subtitles: addStep.list,
			motion: {
				cues: seq(
					begin(300, 15),
					pulse(3200, 'om-1'),
					run(addStep.start(1), 11),
					run(addStep.start(1) + 600, 12),
					set(addStep.start(1) + 1100, 'ac', '15'),
					set(addStep.start(1) + 1400, 'ex', 't'),
					run(addStep.start(1) + 2000, 13),
					nextChange(addStep.start(1) + 2300, 2),
					run(addStep.start(1) + 3000, 11),
					run(addStep.start(1) + 3600, 12),
					set(addStep.start(1) + 4100, 'ac', '15b'),
					run(addStep.start(1) + 4800, 13),
					nextChange(addStep.start(1) + 5100, 3),
					run(addStep.start(2), 11),
					run(addStep.start(2) + 1200, 15),
					enter(addStep.start(2) + 1800, 'nm-1'),
					run(addStep.start(2) + 3200, 1),
				),
			},
		},

		// ─── Scene 4. Copy and delete ────────────────────────────────────────
		{
			id: 'copy',
			chapter: 'drop',
			scene: 'journey',
			title: { es: 'Sin novedades: se copia', en: 'No transactions: copy it' },
			subtitles: copyStep.list,
			motion: {
				cues: seq(
					begin(200, 20),
					take(2700, '20', 2),
					run(5000, 11),
					pulse(5400, 'tx-3'),
					run(5900, 15),
					enter(6500, 'nm-2'),
					run(7300, 1),
				),
			},
		},
		{
			id: 'delete',
			chapter: 'drop',
			scene: 'journey',
			title: { es: 'Una baja: no se copia', en: 'A deletion: do not copy it' },
			subtitles: deleteStep.list,
			motion: {
				cues: seq(
					begin(200, 30),
					take(2700, '30', 3),
					run(deleteStep.start(1) - 1000, 11),
					run(deleteStep.start(1) - 400, 12),
					set(deleteStep.start(1) + 100, 'ex', 'f'),
					enter(deleteStep.start(1) + 300, 'struck'),
					run(deleteStep.start(1) + 900, 13),
					nextChange(deleteStep.start(1) + 1200, 4),
					run(deleteStep.start(1) + 1900, 11),
					run(deleteStep.start(1) + 2600, 15),
					enter(deleteStep.start(1) + 3200, 'c-skip'),
					run(deleteStep.start(1) + 4600, 1),
				),
			},
		},

		// ─── Scene 5. The last keys ──────────────────────────────────────────
		{
			id: 'end',
			chapter: 'end',
			scene: 'journey',
			title: { es: 'La clave inválida y el fin', en: 'The invalid key and the end' },
			subtitles: endStep.list,
			motion: {
				cues: seq(
					clear(0, 'struck', 'c-skip'),
					begin(200, 40),
					take(2700, '40', 4),
					run(4600, 11),
					run(5200, 15),
					enter(5700, 'nm-3'),
					run(6200, 1),
					begin(endStep.start(1) + 800, 50),
					run(endStep.start(1) + 3300, 11),
					run(endStep.start(1) + 3900, 12),
					enter(endStep.start(1) + 4300, 'tray', 'err', 'out-err'),
					pulse(endStep.start(1) + 5000, 'err'),
					run(endStep.start(1) + 5300, 13),
					nextChange(endStep.start(1) + 5600, 5),
					run(endStep.start(2), 11),
					run(endStep.start(2) + 500, 15),
					run(endStep.start(2) + 1100, 1),
					enter(endStep.start(2) + 1600, 'c-end'),
					[0, 1, 2, 3].map((i) => type(endStep.start(2) + 2200 + i * 600, `out-${i}`, 500)),
				),
			},
		},

		// ─── Scene 6. Replacing the master ───────────────────────────────────
		{
			id: 'replace',
			chapter: 'replace',
			scene: 'journey',
			title: { es: 'Reemplazar sin perder datos', en: 'Replace without losing data' },
			subtitles: replaceStep.list,
			motion: {
				cues: seq(
					shot(0, 'shot-files', 1600),
					clear(0, 'hl', 'fx', 'c-end', 'tray', 'err', 'plate', 'k-50', 'ac-0', 'ex-f', 'pm', 'pv', 'slots', 'h-om', 'h-tx', 'h-nm'),
					clear(0, ...ids('om', 5), ...ids('tx', 6), ...ids('nm', 4), ...ids('used-om', 4), ...ids('used-tx', 5), ...modules, ...tracks),
					enter(500, 'files', 'f-old', 'f-new'),
					enter(1500, 'r-close'),
					pulse(2400, 'f-new'),
					enter(replaceStep.start(1) + 200, 'r-power', 'bolt'),
					pulse(replaceStep.start(1) + 1500, 'f-old'),
					enter(replaceStep.start(2) + 200, 'r-old'),
					move(replaceStep.start(2) + 700, 'f-old', 'sl-bak', 1300),
					enter(replaceStep.start(2) + 2400, 'r-new'),
					move(replaceStep.start(2) + 2900, 'f-new', 'sl-dat', 1300),
					pulse(replaceStep.start(2) + 4500, 'f-new'),
				),
			},
		},
	],
};
