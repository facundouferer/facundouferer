import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import {
	RANKING_SCALE,
	TRIVIA_MIN_BASE,
	quizPct,
	rankingScore,
	summarizeTriviaStats,
	triviaPct,
} from '../src/data/trivia/score.ts';

const MIGRATION = new URL('../supabase/migrations/20261219000000_trivia_stats.sql', import.meta.url);

test('constants match the spec', () => {
	assert.equal(TRIVIA_MIN_BASE, 50);
	assert.equal(RANKING_SCALE, 1000);
});

test('triviaPct counts accuracy over at least 50 questions', () => {
	assert.equal(triviaPct(10, 10), 10 / 50);
	assert.equal(triviaPct(100, 80), 0.8);
	assert.equal(triviaPct(0, 0), 0);
	assert.equal(triviaPct(50, 50), 1);
});

test('quizPct averages graded scores out of 10 and is 0 with none', () => {
	assert.equal(quizPct([]), 0);
	assert.equal(quizPct([10, 5]), 0.75);
	assert.equal(quizPct([0]), 0);
});

test('rankingScore averages both components and scales by 1000', () => {
	assert.equal(rankingScore({ answered: 100, correct: 80, quizScores: [10, 6] }), Math.round((1000 * (0.8 + 0.8)) / 2));
	assert.equal(rankingScore({ answered: 100, correct: 100, quizScores: [] }), 500);
	assert.equal(rankingScore({ answered: 0, correct: 0, quizScores: [10] }), 500);
	assert.equal(rankingScore({ answered: 0, correct: 0, quizScores: [] }), 0);
	assert.equal(rankingScore({ answered: 500, correct: 500, quizScores: [10] }), 1000);
});

test('summarizeTriviaStats groups per course and totals, ignoring invalid rows', () => {
	const summary = summarizeTriviaStats([
		{ course: 'java', games: 2, answered: 20, correct: 15, points: 3000, best_streak: 7, best_game_points: 2000, medals_won: 1 },
		{ course: 'c', games: 1, answered: 10, correct: 4, points: 500, best_streak: 2, best_game_points: 500, medals_won: 0 },
		{ course: 'x', games: 'no' },
		null,
	]);
	assert.equal(summary.courses.length, 2);
	const java = summary.courses.find((row) => row.course === 'java');
	assert.equal(java.accuracy, 75);
	assert.equal(java.bestStreak, 7);
	assert.equal(summary.totals.games, 3);
	assert.equal(summary.totals.answered, 30);
	assert.equal(summary.totals.correct, 19);
	assert.equal(summary.totals.points, 3500);
	assert.equal(summary.totals.bestStreak, 7);
	assert.equal(summary.totals.medals, 1);
});

test('summarizeTriviaStats of nothing is empty', () => {
	const summary = summarizeTriviaStats([]);
	assert.deepEqual(summary.courses, []);
	assert.equal(summary.totals.answered, 0);
});

test('the SQL ranking uses the same constants', async () => {
	const sql = await readFile(MIGRATION, 'utf8');
	assert.match(sql, /greatest\(\s*[a-z_.]*answered,\s*50\s*\)/i);
	assert.match(sql, /\b1000\s*\*/);
});
