import test from 'node:test';
import assert from 'node:assert/strict';

const MODULE_PATH = '../src/data/activities/progress.ts';

const questions = [
	{ id: 'q1', kind: 'single-choice', correctOptionId: 'a' },
	{ id: 'q2', kind: 'true-false', correctAnswer: true },
];

test('progress module exports its helpers', async () => {
	const progress = await import(MODULE_PATH);
	assert.equal(typeof progress.buildActivityKey, 'function');
	assert.equal(typeof progress.sanitizeAnswers, 'function');
	assert.equal(typeof progress.toProgressRow, 'function');
	assert.equal(typeof progress.fromProgressRow, 'function');
});

test('buildActivityKey joins course, lesson and activity slugs', async () => {
	const { buildActivityKey } = await import(MODULE_PATH);
	assert.equal(buildActivityKey('git', 'conflictos', 'autoevaluacion-conflictos'), 'git/conflictos/autoevaluacion-conflictos');
});

test('sanitizeAnswers keeps only known questions with answers of the right type', async () => {
	const { sanitizeAnswers } = await import(MODULE_PATH);
	const raw = { q1: 'b', q2: false, unknown: 'x', extra: 1 };
	assert.deepEqual(sanitizeAnswers(questions, raw), { q1: 'b', q2: false });
});

test('sanitizeAnswers drops values whose type does not match the question kind', async () => {
	const { sanitizeAnswers } = await import(MODULE_PATH);
	assert.deepEqual(sanitizeAnswers(questions, { q1: true, q2: 'true' }), {});
	assert.deepEqual(sanitizeAnswers(questions, { q1: '' }), {});
	assert.deepEqual(sanitizeAnswers(questions, { q1: 'x'.repeat(101) }), {});
});

test('sanitizeAnswers returns an empty object for non-object input', async () => {
	const { sanitizeAnswers } = await import(MODULE_PATH);
	assert.deepEqual(sanitizeAnswers(questions, null), {});
	assert.deepEqual(sanitizeAnswers(questions, ['a']), {});
	assert.deepEqual(sanitizeAnswers(questions, 'q1'), {});
});

test('toProgressRow builds an ungraded row when there is no score', async () => {
	const { toProgressRow } = await import(MODULE_PATH);
	const row = toProgressRow({ userId: 'u1', activityKey: 'git/a/b', answers: { q1: 'a' }, score: null });
	assert.deepEqual(row, {
		user_id: 'u1',
		activity_key: 'git/a/b',
		answers: { q1: 'a' },
		score: null,
		graded_at: null,
	});
});

test('toProgressRow stamps graded_at when a score is given', async () => {
	const { toProgressRow } = await import(MODULE_PATH);
	const now = new Date('2026-12-18T10:00:00.000Z');
	const row = toProgressRow({ userId: 'u1', activityKey: 'git/a/b', answers: {}, score: 7.5, now });
	assert.equal(row.score, 7.5);
	assert.equal(row.graded_at, '2026-12-18T10:00:00.000Z');
});

test('fromProgressRow restores sanitized answers and a valid score', async () => {
	const { fromProgressRow } = await import(MODULE_PATH);
	const restored = fromProgressRow(questions, { answers: { q1: 'a', q9: 'z' }, score: 5, graded_at: '2026-12-18T10:00:00Z' });
	assert.deepEqual(restored, { answers: { q1: 'a' }, graded: true });
});

test('fromProgressRow treats a row without score as ungraded', async () => {
	const { fromProgressRow } = await import(MODULE_PATH);
	assert.deepEqual(fromProgressRow(questions, { answers: { q2: true }, score: null }), {
		answers: { q2: true },
		graded: false,
	});
});

test('fromProgressRow returns null when there is no row', async () => {
	const { fromProgressRow } = await import(MODULE_PATH);
	assert.equal(fromProgressRow(questions, null), null);
	assert.equal(fromProgressRow(questions, undefined), null);
});
