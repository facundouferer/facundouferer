import type { CodeLanguage } from '../../utils/highlightCode';
import type { AnimationChapter, AnimationStep, Localized } from '../animations/types';

/** A text that is the same in both languages, or one text per language. */
export type Text = string | Localized;

/**
 * Meaning of a color, the same in every film: `flow` is the normal course of things,
 * `magenta` the problem or exceptional element, `violet` what handles or resolves it.
 * `steel` is neutral machinery and `ghost` something that is not there (dashed outline).
 */
export type Tone = 'steel' | 'flow' | 'violet' | 'magenta' | 'ghost';

/** Shared by everything that can travel: drawn around (x, y) and moved with `move` cues. */
interface Placed {
	id: string;
	x: number;
	y: number;
	/** Set it on elements that receive `move` cues. */
	travels?: boolean;
}

/** An isometric box. (x, y) is the center of its top face; `w` and `d` are half sizes. */
export interface BoxItem extends Placed {
	kind: 'box';
	w?: number;
	d?: number;
	h?: number;
	tone?: Tone;
	/** Text on the top face. */
	top?: Text;
	/** Small text on the front corner, usually the editor line that owns the box. */
	front?: Text;
	/** Pill above the box. */
	name?: Text;
	/** Caption below the box. */
	label?: Text;
	/**
	 * Successive contents of the box: each one is its own hidden element `<id>-v0`,
	 * `<id>-v1`… drawn on the top face. Not available on boxes that travel.
	 */
	values?: Text[];
}

export interface TextItem extends Placed {
	kind: 'text';
	text: Text;
	/** `value` 15 px mono, `char` 20 px mono, `label` 14 px bold, `mono` 13 px, `small` 12 px. */
	look?: 'value' | 'char' | 'label' | 'mono' | 'small';
	tone?: Tone;
	align?: 'middle' | 'start' | 'end';
}

/** A floating note: one to three short lines in a rounded pill, centered on (x, y). */
export interface ChipItem extends Placed {
	kind: 'chip';
	lines: Text[];
	tone?: Tone;
	mono?: boolean;
}

/** A path the flow follows. Use it with `draw` and `flow` cues. */
export interface TrackItem {
	kind: 'track';
	id: string;
	points: [number, number][];
	closed?: boolean;
	tone?: Tone;
	/** `rail` is a wide bed with a bright line; `wire` a thin line; `dashed` a thin dashed one. */
	look?: 'rail' | 'wire' | 'dashed';
	/** Arrowhead at the last point. */
	arrow?: boolean;
}

/** A light gate: a vertical glowing barrier standing on (x, y). */
export interface GateItem extends Placed {
	kind: 'gate';
	tone?: Tone;
	height?: number;
}

/** A small round body: the thing that travels, or a marker. */
export interface OrbItem extends Placed {
	kind: 'orb';
	tone?: Tone;
	r?: number;
	text?: Text;
}

/** A flat table with its top left corner at (x, y). Rows and marks are separate elements. */
export interface TableItem {
	kind: 'table';
	id: string;
	x: number;
	y: number;
	name?: Text;
	cols: number[];
	header: Text[];
	/** Row `i` is the element `<id>-r<i>`. */
	rows: Text[][];
	/** Highlights behind a row or one cell; each is the element `<id>-<mark.id>`. */
	marks?: { id: string; row: number; col?: number; tone: Tone }[];
	/** Row height, 26 by default. */
	rowH?: number;
}

/** A Lucide icon (24 × 24 path data) in a round badge centered on (x, y). */
export interface IconItem extends Placed {
	kind: 'icon';
	paths: string[];
	tone?: Tone;
	/** Badge radius, 22 by default. */
	r?: number;
}

/** Free line art for shapes the kit does not have. `d` is relative to (x, y). */
export interface ShapeItem extends Placed {
	kind: 'shape';
	d: string;
	tone?: Tone;
	fill?: boolean;
	width?: number;
	dashed?: boolean;
}

/** Several items that act as one element. Its items are placed relative to (x, y). */
export interface GroupItem extends Placed {
	kind: 'group';
	items: SceneItem[];
}

export type SceneItem =
	| BoxItem
	| TextItem
	| ChipItem
	| TrackItem
	| GateItem
	| OrbItem
	| TableItem
	| IconItem
	| ShapeItem
	| GroupItem;

/** Source shown in the editor. The first program is visible from the start. */
export interface Program {
	/** File name in the editor bar. */
	file: Text;
	/** A contiguous excerpt of the lesson, verbatim in each language. */
	source: Localized;
}

/** One line of the console, `row` 0 to 3 from the top. */
export interface ConsoleLine {
	id: string;
	row: number;
	text: Text;
	look?: 'cmd' | 'out' | 'err';
}

/** A camera position: the point it centers and its zoom. */
export interface Shot {
	id: string;
	x: number;
	y: number;
	zoom: number;
}

export interface Film {
	/** `<lesson>-<course>`; also the URL, the thumbnail name and the catalog slug. */
	slug: string;
	course: string;
	lesson: string;
	title: Localized;
	/** What the film shows, one sentence for the lesson card. */
	description: Localized;
	language: CodeLanguage;
	/** Elements `ed`/`file` for the first program, `ed-2`/`file-2` for the second… */
	programs: Program[];
	console: ConsoleLine[];
	/** Drawn in order: later items cover earlier ones. */
	scene: SceneItem[];
	/** Extra stops for `move` cues. Every item with an id already has the anchor `a-<id>`. */
	anchors?: { id: string; x: number; y: number }[];
	shots: Shot[];
	/** Where the flow particle `fx` starts: the id of an item. */
	start: string;
	/** What a student can answer after watching: a fragment of the narration per question. */
	answers: { question: string; es: string; en: string }[];
	chapters: AnimationChapter[];
	steps: AnimationStep[];
}
