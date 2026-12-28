import type { AnimationStep, MotionCue, Subtitle } from '../animations/types';
import type { Text } from './types';

// Helpers to write film choreographies. Times are ms from the start of the step.

/** Nested lists of cues are flattened and sorted by `step`. */
export type Cues = MotionCue | Cues[];

const flatten = (cues: Cues): MotionCue[] => (Array.isArray(cues) ? cues.flatMap(flatten) : [cues]);

const PAUSE_BETWEEN_CAPTIONS_MS = 200;

/** Same formula as `subtitleReadingTime`, for the slower language. */
const readingMs = (sub: Subtitle) => 1200 + Math.max(sub.text.es.length, sub.text.en.length) * 55;

export const l = (es: string, en: string) => ({ es, en });

/** The text of one language. */
export const pick = (text: Text, lang: 'es' | 'en') => (typeof text === 'string' ? text : text[lang]);

/** One caption. `from` delays it when the scene needs more time before it. */
export const say = (es: string, en: string, from = 0): Subtitle => ({ at: from, text: { es, en } });

/**
 * Builds a motion step. Each caption starts once the previous one has been read, or at
 * its own `from` when that is later. `cues` receives `at(i)`, the start of caption `i`,
 * so the choreography can be written relative to the narration.
 */
export function step(input: {
	id: string;
	chapter: string;
	title: { es: string; en: string };
	captions: Subtitle[];
	cues: (at: (caption: number) => number) => Cues[];
}): AnimationStep {
	let cursor = 0;
	const subtitles = input.captions.map((caption) => {
		const at = Math.max(cursor, caption.at ?? 0);
		cursor = at + readingMs(caption) + PAUSE_BETWEEN_CAPTIONS_MS;
		return { ...caption, at };
	});
	const cues = flatten(input.cues((caption) => subtitles[caption].at))
		.map((cue, index) => ({ cue, index }))
		.sort((a, b) => a.cue.at - b.cue.at || a.index - b.index)
		.map((entry) => entry.cue);
	return { id: input.id, chapter: input.chapter, scene: 'journey', title: input.title, subtitles, motion: { cues } };
}

export const enter = (at: number, ...els: string[]): Cues => els.map((el) => ({ at, do: 'enter' as const, el }));
export const exit = (at: number, ...els: string[]): Cues => els.map((el) => ({ at, do: 'exit' as const, el, dur: 350 }));
export const pulse = (at: number, ...els: string[]): Cues => els.map((el) => ({ at, do: 'pulse' as const, el }));
export const draw = (at: number, el: string, dur = 800): Cues => ({ at, do: 'draw', el, dur });
export const flow = (at: number, ...els: string[]): Cues => els.map((el) => ({ at, do: 'flow' as const, el }));
/** Types a console line, left to right. */
export const type = (at: number, el: string, dur = 700): Cues => ({ at, do: 'type', el, dur });
/** Moves an element to an anchor; `a-<id>` is the anchor of the item `<id>`. */
export const move = (at: number, el: string, to: string, dur = 600): Cues => ({ at, do: 'move', el, to, dur });
/** One element leaves and another takes its place. */
export const swap = (at: number, from: string, to: string): Cues => [
	{ at, do: 'exit', el: from, dur: 250 },
	{ at: at + 100, do: 'enter', el: to, dur: 350 },
];
/** Moves the camera to one of the film's shots. */
export const shot = (at: number, id: string, dur = 1800): Cues => ({ at, do: 'camera', to: [id], dur, pad: 0 });
/** Pulls the camera back to the whole system. */
export const wide = (at: number, dur = 2400): Cues => ({ at, do: 'camera', to: 'all', dur });
/** Slides the editor bar to a line. */
export const line = (at: number, n: number): Cues => ({ at, do: 'move', el: 'hl', to: `ln-${n}`, dur: 350 });
/** Runs a line: the bar slides to it and the flow particle reaches the item that owns it. */
export const run = (at: number, n: number, item: string, travel = 500): Cues => [
	line(at, n),
	move(at, 'fx', `a-${item}`, travel),
	pulse(at + travel, item),
];
/** `ids('row', 3)` is `['row-0', 'row-1', 'row-2']`. */
export const ids = (prefix: string, count: number) => Array.from({ length: count }, (_, i) => `${prefix}-${i}`);
