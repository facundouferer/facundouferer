import test from 'node:test';
import assert from 'node:assert/strict';

const MODULE_PATH = '../src/data/trivia/game.ts';
const game = await import(MODULE_PATH);
const { createGame, scoreAnswer, isCorrect, TIME_LIMITS, LIVES, CROWN_STREAK, MEDAL_BONUS } = game;

/** Deterministic RNG (mulberry32). */
function rng(seed = 1) {
	let a = seed;
	return () => {
		a |= 0;
		a = (a + 0x6d2b79f5) | 0;
		let t = Math.imul(a ^ (a >>> 15), 1 | a);
		t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
		return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
	};
}

const loc = (s) => ({ es: s, en: s });

function question(category, n, difficulty = 1, kind = 'single-choice') {
	const base = {
		id: `x-${category}-${String(n).padStart(3, '0')}`,
		category,
		lesson: 'l',
		difficulty,
		prompt: loc(`Q ${category} ${n}`),
		explanation: loc('because'),
	};
	if (kind === 'true-false') return { ...base, kind, correctAnswer: true };
	return {
		...base,
		kind,
		options: [
			{ id: 'a', text: loc('A') },
			{ id: 'b', text: loc('B') },
			{ id: 'c', text: loc('C') },
		],
		correctOptionId: 'b',
	};
}

function makeBank(categories = ['alpha', 'beta', 'gamma'], perCategory = 6) {
	return {
		course: 'x',
		categories: categories.map((id) => ({ id, title: loc(id), lessons: ['l'] })),
		questions: categories.flatMap((id) => Array.from({ length: perCategory }, (_, i) => question(id, i + 1, ((i % 3) + 1)))),
	};
}

/** Play one turn: spin (or crown pick), answer right or wrong. Returns the answer result. */
function playTurn(g, right, { timeLeft = 0, crownCategory } = {}) {
	let q;
	if (g.state.status === 'crown-choice') {
		q = g.chooseCrownCategory(crownCategory ?? g.crownChoices()[0]);
	} else {
		q = g.pickQuestion(g.spin());
	}
	const answer = q.kind === 'true-false' ? right : right ? q.correctOptionId : 'a';
	const result = g.answer(answer, timeLeft);
	return { q, result };
}

test('constants match the rules', () => {
	assert.equal(LIVES, 3);
	assert.equal(CROWN_STREAK, 3);
	assert.equal(MEDAL_BONUS, 250);
	assert.deepEqual(TIME_LIMITS, { 1: 20, 2: 25, 3: 35 });
});

test('isCorrect handles single-choice and true-false', () => {
	assert.equal(isCorrect(question('a', 1), 'b'), true);
	assert.equal(isCorrect(question('a', 1), 'a'), false);
	assert.equal(isCorrect(question('a', 1, 1, 'true-false'), true), true);
	assert.equal(isCorrect(question('a', 1, 1, 'true-false'), false), false);
	assert.equal(isCorrect(question('a', 1), undefined), false);
});

test('scoreAnswer: difficulty multiplier, time bonus and streak multiplier', () => {
	// No time left, no streak: base only.
	assert.equal(scoreAnswer({ difficulty: 1, streak: 0, timeLeft: 0 }), 100);
	assert.equal(scoreAnswer({ difficulty: 2, streak: 0, timeLeft: 0 }), 150);
	assert.equal(scoreAnswer({ difficulty: 3, streak: 0, timeLeft: 0 }), 200);
	// Full time adds the whole 50 bonus.
	assert.equal(scoreAnswer({ difficulty: 1, streak: 0, timeLeft: 20 }), 150);
	// Half the time adds half the bonus.
	assert.equal(scoreAnswer({ difficulty: 1, streak: 0, timeLeft: 10 }), 125);
	// Streak multiplier: (100) * (1 + 0.1 * 5)
	assert.equal(scoreAnswer({ difficulty: 1, streak: 5, timeLeft: 0 }), 150);
	// Time left is clamped to the limit.
	assert.equal(scoreAnswer({ difficulty: 1, streak: 0, timeLeft: 999 }), 150);
});

test('scoreAnswer: streak multiplier is capped at 10', () => {
	const at10 = scoreAnswer({ difficulty: 1, streak: 10, timeLeft: 0 });
	assert.equal(at10, 200);
	assert.equal(scoreAnswer({ difficulty: 1, streak: 50, timeLeft: 0 }), at10);
});

test('a correct answer adds points, streak, correct, answered and crown meter', () => {
	const g = createGame(makeBank(), { rng: rng(3) });
	assert.equal(g.state.lives, LIVES);
	const { q, result } = playTurn(g, true, { timeLeft: 0 });
	assert.equal(result.correct, true);
	assert.equal(g.state.status, 'feedback');
	assert.equal(g.state.streak, 1);
	assert.equal(g.state.answered, 1);
	assert.equal(g.state.correct, 1);
	assert.equal(g.state.crown, 1);
	assert.equal(g.state.points, scoreAnswer({ difficulty: q.difficulty, streak: 0, timeLeft: 0 }));
	assert.equal(result.points, g.state.points);
});

test('a wrong answer costs a life and resets streak and crown meter', () => {
	const g = createGame(makeBank(), { rng: rng(4) });
	playTurn(g, true);
	g.next();
	playTurn(g, true);
	g.next();
	assert.equal(g.state.streak, 2);
	assert.equal(g.state.crown, 2);
	const before = g.state.points;
	const { result } = playTurn(g, false);
	assert.equal(result.correct, false);
	assert.equal(g.state.lives, LIVES - 1);
	assert.equal(g.state.streak, 0);
	assert.equal(g.state.crown, 0);
	assert.equal(g.state.points, before);
	assert.equal(g.state.bestStreak, 2);
});

test('timeout counts as a wrong answer', () => {
	const g = createGame(makeBank(), { rng: rng(5) });
	g.pickQuestion(g.spin());
	const result = g.timeout();
	assert.equal(result.correct, false);
	assert.equal(result.timedOut, true);
	assert.equal(g.state.lives, LIVES - 1);
	assert.equal(g.state.answered, 1);
	assert.equal(g.state.correct, 0);
});

test('game over at 0 lives', () => {
	const g = createGame(makeBank(), { rng: rng(6) });
	for (let i = 0; i < LIVES; i++) {
		assert.notEqual(g.state.status, 'over');
		playTurn(g, false);
		g.next();
	}
	assert.equal(g.state.lives, 0);
	assert.equal(g.state.status, 'over');
	assert.equal(g.summary().won, false);
});

test('crown: the meter reaches 3, the next turn lets the player choose a category without a medal', () => {
	const g = createGame(makeBank(), { rng: rng(7) });
	for (let i = 0; i < CROWN_STREAK; i++) {
		playTurn(g, true);
		g.next();
	}
	assert.equal(g.state.crown, CROWN_STREAK);
	assert.equal(g.state.status, 'crown-choice');
	assert.deepEqual([...g.crownChoices()].sort(), ['alpha', 'beta', 'gamma']);
	const pick = g.crownChoices()[1];
	const q = g.chooseCrownCategory(pick);
	assert.equal(q.category, pick);
	const before = g.state.points;
	const result = g.answer(q.kind === 'true-false' ? true : q.correctOptionId, 0);
	assert.equal(result.medal, pick);
	assert.deepEqual(g.state.medals, [pick]);
	assert.equal(g.state.crown, 0);
	assert.equal(result.points, scoreAnswer({ difficulty: q.difficulty, streak: 3, timeLeft: 0 }) + MEDAL_BONUS);
	assert.equal(g.state.points, before + result.points);
	g.next();
	assert.equal(g.state.status, 'spinning');
	assert.ok(!g.crownChoices().includes(pick));
});

test('crown: a wrong answer only costs a life, no medal, meter reset', () => {
	const g = createGame(makeBank(), { rng: rng(8) });
	for (let i = 0; i < CROWN_STREAK; i++) {
		playTurn(g, true);
		g.next();
	}
	const { result } = playTurn(g, false);
	assert.equal(result.medal, null);
	assert.deepEqual(g.state.medals, []);
	assert.equal(g.state.lives, LIVES - 1);
	assert.equal(g.state.crown, 0);
});

test('crown cannot pick a category that already has a medal', () => {
	const g = createGame(makeBank(), { rng: rng(9) });
	for (let i = 0; i < CROWN_STREAK; i++) {
		playTurn(g, true);
		g.next();
	}
	playTurn(g, true, { crownCategory: 'alpha' });
	g.next();
	for (let i = 0; i < CROWN_STREAK; i++) {
		playTurn(g, true);
		g.next();
	}
	assert.equal(g.state.status, 'crown-choice');
	assert.throws(() => g.chooseCrownCategory('alpha'));
});

test('win condition: all categories with medals', () => {
	const g = createGame(makeBank(['alpha', 'beta'], 12), { rng: rng(10) });
	let guard = 0;
	while (g.state.status !== 'won' && g.state.status !== 'over' && guard++ < 100) {
		playTurn(g, true);
		g.next();
	}
	assert.equal(g.state.status, 'won');
	assert.deepEqual([...g.state.medals].sort(), ['alpha', 'beta']);
	const s = g.summary();
	assert.equal(s.won, true);
	assert.equal(s.medals.length, 2);
	assert.equal(s.answered, g.state.answered);
	assert.equal(s.correct, g.state.correct);
	assert.equal(s.points, g.state.points);
	assert.equal(s.bestStreak, g.state.bestStreak);
	assert.deepEqual(Object.keys(s).sort(), ['answered', 'bestStreak', 'correct', 'medals', 'points', 'won']);
});

test('no question repeats within a game and the game ends when none are left', () => {
	const bank = makeBank(['alpha', 'beta'], 3);
	const g = createGame(bank, { rng: rng(11), lives: 99 });
	const seen = new Set();
	let guard = 0;
	while (g.state.status !== 'over' && g.state.status !== 'won' && guard++ < 50) {
		// Answer wrong on purpose so no crown or medal can end the game early.
		const { q } = playTurn(g, false);
		assert.ok(!seen.has(q.id), `repeated ${q.id}`);
		seen.add(q.id);
		g.next();
	}
	assert.equal(seen.size, bank.questions.length);
	assert.equal(g.state.status, 'over');
});

test('spin only returns categories with unseen questions', () => {
	const bank = makeBank(['alpha', 'beta'], 2);
	const g = createGame(bank, { rng: rng(12), lives: 99 });
	const counts = {};
	for (let i = 0; i < 4; i++) {
		const { q } = playTurn(g, false);
		counts[q.category] = (counts[q.category] ?? 0) + 1;
		g.next();
	}
	assert.deepEqual(counts, { alpha: 2, beta: 2 });
});

test('spin is uniform across categories (deterministic RNG)', () => {
	const bank = makeBank(['alpha', 'beta', 'gamma'], 50);
	const g = createGame(bank, { rng: rng(13) });
	const counts = { alpha: 0, beta: 0, gamma: 0 };
	for (let i = 0; i < 300; i++) counts[g.spin()]++;
	for (const c of Object.values(counts)) assert.ok(c > 60 && c < 140, JSON.stringify(counts));
});

test('recent history is avoided when other questions exist', () => {
	const bank = makeBank(['alpha'], 6);
	const recent = bank.questions.slice(0, 5).map((q) => q.id);
	for (let seed = 1; seed <= 20; seed++) {
		const g = createGame(bank, { rng: rng(seed), recent });
		const q = g.pickQuestion('alpha');
		assert.equal(q.id, bank.questions[5].id);
	}
});

test('recent history never blocks the game when it is all that is left', () => {
	const bank = makeBank(['alpha'], 3);
	const g = createGame(bank, { rng: rng(14), recent: bank.questions.map((q) => q.id) });
	const q = g.pickQuestion('alpha');
	assert.ok(bank.questions.some((x) => x.id === q.id));
});

test('empty and tiny banks are handled', () => {
	const empty = createGame({ course: 'x', categories: [], questions: [] }, { rng: rng(1) });
	assert.equal(empty.state.status, 'over');
	const noQuestions = createGame(
		{ course: 'x', categories: [{ id: 'a', title: loc('a'), lessons: [] }], questions: [] },
		{ rng: rng(1) },
	);
	assert.equal(noQuestions.state.status, 'over');
	const tiny = createGame(makeBank(['alpha'], 1), { rng: rng(1) });
	playTurn(tiny, true);
	tiny.next();
	assert.ok(['over', 'won'].includes(tiny.state.status));
});

test('bestStreak tracks the longest run', () => {
	const g = createGame(makeBank(['alpha', 'beta', 'gamma'], 8), { rng: rng(15), lives: 9 });
	playTurn(g, true); g.next();
	playTurn(g, true); g.next();
	playTurn(g, false); g.next();
	playTurn(g, true); g.next();
	assert.equal(g.state.bestStreak, 2);
	assert.equal(g.state.streak, 1);
});
