// Saves finished trivia games and reads trivia stats and the public ranking
// from Supabase. Counters are written only through the validated
// `record_trivia_game` function; row-level security limits reads to the
// learner's own rows, and the ranking function returns public data only.

import type { SupabaseClient } from '@supabase/supabase-js';

export type TriviaGameSummary = {
	course: string;
	answered: number;
	correct: number;
	points: number;
	bestStreak: number;
	medals: string[] | number;
};

export type RankingRow = {
	position: number;
	username: string;
	avatarUrl: string | null;
	triviaPct: number;
	quizPct: number;
	score: number;
	points: number;
	isMe: boolean;
};

const AVATAR_PREFIX = 'https://avatars.githubusercontent.com/';

/** Throws when the database refuses the game (invalid numbers, too many requests, signed out). */
export async function recordTriviaGame(supabase: SupabaseClient, summary: TriviaGameSummary): Promise<void> {
	const medals = Array.isArray(summary.medals) ? summary.medals.length : summary.medals;
	const { error } = await supabase.rpc('record_trivia_game', {
		p_course: summary.course,
		p_answered: Math.round(summary.answered),
		p_correct: Math.round(summary.correct),
		p_points: Math.round(summary.points),
		p_best_streak: Math.round(summary.bestStreak),
		p_medals: Math.round(medals),
	});
	if (error) throw error;
}

/** The signed-in learner's per-course counters; RLS returns only their rows. */
export async function listTriviaStats(supabase: SupabaseClient): Promise<unknown[]> {
	const { data, error } = await supabase
		.from('trivia_stats')
		.select('course, games, answered, correct, points, best_streak, best_game_points, medals_won');
	if (error) throw error;
	return data ?? [];
}

function toNumber(value: unknown): number {
	const number = typeof value === 'string' ? Number(value) : value;
	return typeof number === 'number' && Number.isFinite(number) ? number : 0;
}

/** Validates the rows from the network: unknown shapes are dropped and avatars are limited to GitHub's host. */
export function parseRanking(rows: unknown): RankingRow[] {
	if (!Array.isArray(rows)) return [];
	const parsed: RankingRow[] = [];
	for (const row of rows) {
		if (typeof row !== 'object' || row === null) continue;
		const record = row as Record<string, unknown>;
		if (typeof record.username !== 'string' || !/^[A-Za-z0-9-]{1,39}$/.test(record.username)) continue;
		const avatar = typeof record.avatar_url === 'string' && record.avatar_url.startsWith(AVATAR_PREFIX) ? record.avatar_url : null;
		parsed.push({
			position: toNumber(record.position),
			username: record.username,
			avatarUrl: avatar,
			triviaPct: toNumber(record.trivia_pct),
			quizPct: toNumber(record.quiz_pct),
			score: toNumber(record.score),
			points: toNumber(record.points),
			isMe: record.is_me === true,
		});
	}
	return parsed;
}

export async function getTriviaRanking(supabase: SupabaseClient, limit = 20): Promise<RankingRow[]> {
	const { data, error } = await supabase.rpc('get_trivia_ranking', { p_limit: limit });
	if (error) throw error;
	return parseRanking(data);
}
