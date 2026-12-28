import type { BoxItem, ChipItem, Film, SceneItem, Shot, TableItem, Text } from '../data/films/types';

// Geometry and element ids of a film. The component draws with these functions and the
// tests check films with them, so both agree on what exists and where.

export type Point = { x: number; y: number };

/** Editor on the left, outside the camera. */
export const EDITOR = {
	x: 20,
	y: 20,
	w: 580,
	h: 680,
	codeX: 72,
	gutterX: 59,
	codeTop: 72,
	lineH: 22,
	barX: 28,
	barW: 564,
	consoleTop: 572,
	maxLines: 22,
	maxColumns: 65,
	consoleRows: 4,
	consoleColumns: 70,
};
/** Viewport on the right. World coordinates are canvas ones shifted by `VIEW_SHIFT`. */
export const VIEW = { x: 616, y: 20, w: 644, h: 680 };
export const VIEW_SHIFT = VIEW.x + VIEW.w / 2 - 640;
/** Part of the world on screen at zoom 1. */
export const WORLD = { left: VIEW.x - VIEW_SHIFT, right: VIEW.x - VIEW_SHIFT + VIEW.w, top: VIEW.y, bottom: VIEW.y + VIEW.h };

export const textIn = (text: Text, lang: 'es' | 'en') => (typeof text === 'string' ? text : text[lang]);

const round = (value: number) => Math.round(value * 10) / 10;
const poly = (points: Point[]) => points.map((p) => `${round(p.x)},${round(p.y)}`).join(' ');

export const boxSize = (item: BoxItem) => ({ w: item.w ?? 34, d: item.d ?? 19, h: item.h ?? 14 });

/** Faces of an isometric box whose top face is centered on (x, y). */
export function boxFaces(x: number, y: number, w: number, d: number, h: number) {
	const back = { x, y: y - d };
	const right = { x: x + w, y };
	const front = { x, y: y + d };
	const left = { x: x - w, y };
	const down = (p: Point) => ({ x: p.x, y: p.y + h });
	return {
		top: poly([back, right, front, left]),
		base: poly([back, right, front, left].map(down)),
		left: poly([left, front, down(front), down(left)]),
		right: poly([front, right, down(right), down(front)]),
	};
}

/** Widest text (px) that fits on the top face of a box, for 14 px letters. */
export const topFaceWidth = (item: BoxItem) => {
	const { w, d } = boxSize(item);
	return 2 * w * Math.max(0, 1 - 6 / d);
};

export const pillWidth = (text: string) => Math.max(44, Math.round(text.length * 7.9 + 22));
export const chipWidth = (item: ChipItem, lang: 'es' | 'en') =>
	Math.round(Math.max(...item.lines.map((text) => textIn(text, lang).length)) * (item.mono ? 7.7 : 7) + 30);

/** Front texts are line numbers (or one symbol); words do not fit on that edge and go below, as a label. */
export const isLineNumber = (text: string) => /^([\d\s·,–-]+|.)$/.test(text);

export const tableRowH = (item: TableItem) => item.rowH ?? 26;
export const tableWidth = (item: TableItem) => item.cols.reduce((sum, width) => sum + width, 0);

export const trackPath = (points: [number, number][], closed = false) =>
	points.map(([x, y], i) => `${i ? 'L' : 'M'}${x} ${y}`).join(' ') + (closed ? ' Z' : '');

/** Arrowhead at the end of a path, turned along its last segment. */
export function arrowHead(points: [number, number][]) {
	const [bx, by] = points[points.length - 1];
	const [ax, ay] = points[points.length - 2] ?? [bx - 1, by];
	const angle = Math.atan2(by - ay, bx - ax);
	const wing = (turn: number) => `${round(bx - 11 * Math.cos(angle + turn))} ${round(by - 11 * Math.sin(angle + turn))}`;
	return `M${wing(0.5)} L${bx} ${by} L${wing(-0.5)}`;
}

/** Centers the camera on a point: the player frames this rectangle exactly. */
export const shotRect = (shot: Shot) => ({
	x: round(shot.x - 640 / shot.zoom),
	y: round(shot.y - 360 / shot.zoom),
	w: round(1280 / shot.zoom),
	h: round(720 / shot.zoom),
});

/** Where things stop when they move to `a-<id>`: behind the text of a box (beside it when the box has a name), left of a table row, or on the item. */
function itemAnchors(item: SceneItem): (Point & { id: string })[] {
	if (item.kind === 'track') return [];
	if (item.kind === 'table') {
		const h = tableRowH(item);
		return item.rows.map((_, row) => ({ id: `a-${item.id}-r${row}`, x: item.x - 16, y: item.y + h * (row + 1.5) }));
	}
	if (item.kind === 'box') {
		const { w, d } = boxSize(item);
		// A named box has its name above: things stop at its left corner instead.
		return [{ id: `a-${item.id}`, ...(item.name ? { x: item.x - w - 6, y: item.y } : { x: item.x, y: item.y - d - 5 }) }];
	}
	return [{ id: `a-${item.id}`, x: item.x, y: item.y }];
}

export function filmAnchors(film: Film) {
	return [...film.scene.flatMap(itemAnchors), ...(film.anchors ?? [])];
}

export const suffix = (index: number) => (index === 0 ? '' : `-${index + 1}`);

/** Ids of every element a cue can act on. */
export function filmElements(film: Film): string[] {
	return [
		'fx',
		'hl',
		...film.programs.flatMap((_, i) => [`ed${suffix(i)}`, `file${suffix(i)}`]),
		...film.console.map((row) => row.id),
		...film.scene.flatMap((item) => {
			if (item.kind === 'box') return [item.id, ...(item.values ?? []).map((_, i) => `${item.id}-v${i}`)];
			if (item.kind === 'table')
				return [item.id, ...item.rows.map((_, i) => `${item.id}-r${i}`), ...(item.marks ?? []).map((mark) => `${item.id}-${mark.id}`)];
			return [item.id];
		}),
	];
}

/** Ids a `move` or `camera` cue can point to. */
export function filmTargets(film: Film): string[] {
	const longest = Math.max(...film.programs.map((program) => program.source.es.split('\n').length));
	return [
		...filmAnchors(film).map((anchor) => anchor.id),
		...film.shots.map((shot) => shot.id),
		...Array.from({ length: longest }, (_, i) => `ln-${i + 1}`),
	];
}
