// Pure scoring rules shared by Mi progreso and mirrored by the SQL ranking in
// supabase/migrations/20261219000000_trivia_stats.sql. No Supabase here.

/** Trivia accuracy is measured over at least this many questions, so a lucky first game cannot top the ranking. */
export const TRIVIA_MIN_BASE = 50;
/** The ranking score is a 0..1 average scaled to this value. */
export const RANKING_SCALE = 1000;

export type TriviaCourseStats = {
	course: string;
	games: number;
	answered: number;
	correct: number;
	/** Rounded percentage, 0..100. */
	accuracy: number;
	points: number;
	bestStreak: number;
	bestGamePoints: number;
	medals: number;
};

export type TriviaStatsSummary = {
	courses: TriviaCourseStats[];
	totals: {
		games: number;
		answered: number;
		correct: number;
		accuracy: number;
		points: number;
		bestStreak: number;
		medals: number;
	};
};

export function triviaPct(answered: number, correct: number): number {
	return correct / Math.max(answered, TRIVIA_MIN_BASE);
}

/** Average of the graded lesson-quiz scores (each 0..10) as a 0..1 share; 0 when there are none. */
export function quizPct(scores: number[]): number {
	if (scores.length === 0) return 0;
	return scores.reduce((sum, value) => sum + value, 0) / scores.length / 10;
}

export function rankingScore(input: { answered: number; correct: number; quizScores: number[] }): number {
	return Math.round((RANKING_SCALE * (triviaPct(input.answered, input.correct) + quizPct(input.quizScores))) / 2);
}

function isRecord(value: unknown): value is Record<string, unknown> {
	return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function count(value: unknown): number | null {
	return typeof value === 'number' && Number.isFinite(value) && value >= 0 ? value : null;
}

const percent = (correct: number, answered: number): number => (answered === 0 ? 0 : Math.round((correct / answered) * 100));

/** Shapes `trivia_stats` rows from the network for the progress page; rows that do not look right are skipped. */
export function summarizeTriviaStats(rows: unknown[]): TriviaStatsSummary {
	const courses: TriviaCourseStats[] = [];
	for (const row of rows) {
		if (!isRecord(row) || typeof row.course !== 'string') continue;
		const games = count(row.games);
		const answered = count(row.answered);
		const correct = count(row.correct);
		const points = count(row.points);
		const bestStreak = count(row.best_streak);
		if (games === null || answered === null || correct === null || points === null || bestStreak === null) continue;
		courses.push({
			course: row.course,
			games,
			answered,
			correct,
			accuracy: percent(correct, answered),
			points,
			bestStreak,
			bestGamePoints: count(row.best_game_points) ?? 0,
			medals: count(row.medals_won) ?? 0,
		});
	}
	courses.sort((a, b) => b.points - a.points);

	const sum = (pick: (row: TriviaCourseStats) => number): number => courses.reduce((total, row) => total + pick(row), 0);
	const answered = sum((row) => row.answered);
	const correct = sum((row) => row.correct);
	return {
		courses,
		totals: {
			games: sum((row) => row.games),
			answered,
			correct,
			accuracy: percent(correct, answered),
			points: sum((row) => row.points),
			bestStreak: Math.max(0, ...courses.map((row) => row.bestStreak)),
			medals: sum((row) => row.medals),
		},
	};
}
