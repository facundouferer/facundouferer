/**
 * Pure rules engine for the course trivia ("Preguntados"). No DOM, no Supabase: the UI
 * drives it and an injected RNG keeps it deterministic in tests.
 *
 * Turn flow:  spin() -> pickQuestion(category) -> answer()/timeout() -> next()
 * Crown flow: when the crown meter is full the turn starts in `crown-choice`:
 *             crownChoices() -> chooseCrownCategory(id) -> answer()/timeout() -> next()
 */
import type { TriviaBank, TriviaQuestion } from './types.ts';

export const LIVES = 3;
/** Consecutive correct answers that fill the crown meter. */
export const CROWN_STREAK = 3;
/** Flat bonus (not multiplied) for winning a category medal. */
export const MEDAL_BONUS = 250;
/** Seconds to answer, by question difficulty. */
export const TIME_LIMITS: Record<1 | 2 | 3, number> = { 1: 20, 2: 25, 3: 35 };
export const DIFFICULTY_MULTIPLIER: Record<1 | 2 | 3, number> = { 1: 1, 2: 1.5, 3: 2 };
export const BASE_POINTS = 100;
export const MAX_TIME_BONUS = 50;
export const MAX_STREAK_MULTIPLIER_STEPS = 10;

export type GameStatus = 'spinning' | 'question' | 'feedback' | 'crown-choice' | 'over' | 'won';
export type TriviaAnswer = string | boolean | undefined;

export type GameState = {
	lives: number;
	streak: number;
	bestStreak: number;
	points: number;
	answered: number;
	correct: number;
	/** Crown meter, 0..CROWN_STREAK. */
	crown: number;
	/** Category ids with a medal. */
	medals: string[];
	/** Question ids already asked in this game. */
	seen: string[];
	status: GameStatus;
	/** Category of the current or last question. */
	category: string | null;
	question: TriviaQuestion | null;
	/** True while the current question is a crown question. */
	crownTurn: boolean;
};

export type AnswerResult = {
	correct: boolean;
	timedOut: boolean;
	points: number;
	/** Category id when this answer won a medal. */
	medal: string | null;
	/** Streak after the answer. */
	streak: number;
};

export type GameSummary = {
	answered: number;
	correct: number;
	points: number;
	bestStreak: number;
	medals: string[];
	won: boolean;
};

export type GameOptions = {
	/** Returns a number in [0, 1). Defaults to Math.random. */
	rng?: () => number;
	/** Recently seen question ids (cross-session) to avoid when other questions exist. */
	recent?: readonly string[];
	lives?: number;
};

export function isCorrect(question: TriviaQuestion, answer: TriviaAnswer): boolean {
	if (question.kind === 'true-false') return typeof answer === 'boolean' && answer === question.correctAnswer;
	return typeof answer === 'string' && answer === question.correctOptionId;
}

export function timeLimitFor(question: Pick<TriviaQuestion, 'difficulty'>): number {
	return TIME_LIMITS[question.difficulty] ?? TIME_LIMITS[1];
}

/**
 * Points for a correct answer:
 * (100 x difficulty multiplier + up to 50 proportional to the time left) x (1 + 0.1 x min(streak, 10)),
 * where `streak` is the streak BEFORE this answer. Rounded to an integer.
 */
export function scoreAnswer(input: { difficulty: 1 | 2 | 3; streak: number; timeLeft: number }): number {
	const limit = TIME_LIMITS[input.difficulty] ?? TIME_LIMITS[1];
	const left = Math.min(Math.max(input.timeLeft, 0), limit);
	const base = BASE_POINTS * (DIFFICULTY_MULTIPLIER[input.difficulty] ?? 1);
	const bonus = MAX_TIME_BONUS * (left / limit);
	const steps = Math.min(Math.max(input.streak, 0), MAX_STREAK_MULTIPLIER_STEPS);
	return Math.round((base + bonus) * (1 + 0.1 * steps));
}

export function createGame(bank: TriviaBank, options: GameOptions = {}) {
	const rng = options.rng ?? Math.random;
	const recent = new Set(options.recent ?? []);
	const questionsByCategory = new Map<string, TriviaQuestion[]>();
	for (const category of bank.categories) questionsByCategory.set(category.id, []);
	for (const q of bank.questions) questionsByCategory.get(q.category)?.push(q);
	/** Categories that can be played (and medalled): they have at least one question. */
	const playable = bank.categories.map((c) => c.id).filter((id) => (questionsByCategory.get(id)?.length ?? 0) > 0);

	const state: GameState = {
		lives: options.lives ?? LIVES,
		streak: 0,
		bestStreak: 0,
		points: 0,
		answered: 0,
		correct: 0,
		crown: 0,
		medals: [],
		seen: [],
		status: 'spinning',
		category: null,
		question: null,
		crownTurn: false,
	};

	const pick = <T>(items: T[]): T => items[Math.min(items.length - 1, Math.floor(rng() * items.length))];
	const unseenIn = (category: string) =>
		(questionsByCategory.get(category) ?? []).filter((q) => !state.seen.includes(q.id));
	const spinnable = () => playable.filter((id) => unseenIn(id).length > 0);
	const crownable = () => spinnable().filter((id) => !state.medals.includes(id));

	/** Decides how the next turn starts (or whether the game ended). */
	function startTurn() {
		state.question = null;
		state.crownTurn = false;
		if (playable.length > 0 && playable.every((id) => state.medals.includes(id))) {
			state.status = 'won';
		} else if (state.lives <= 0 || spinnable().length === 0) {
			state.status = 'over';
		} else if (state.crown >= CROWN_STREAK && crownable().length > 0) {
			state.status = 'crown-choice';
		} else {
			// A full meter with nothing to crown cannot be used: drop it.
			if (state.crown >= CROWN_STREAK) state.crown = 0;
			state.status = 'spinning';
		}
	}

	function assertStatus(expected: GameStatus, action: string) {
		if (state.status !== expected) throw new Error(`trivia: ${action} is not allowed while status is "${state.status}"`);
	}

	function ask(category: string): TriviaQuestion {
		const unseen = unseenIn(category);
		if (unseen.length === 0) throw new Error(`trivia: category "${category}" has no unseen questions`);
		const fresh = unseen.filter((q) => !recent.has(q.id));
		const question = pick(fresh.length > 0 ? fresh : unseen);
		state.seen.push(question.id);
		state.category = category;
		state.question = question;
		state.status = 'question';
		return question;
	}

	function resolve(correct: boolean, timedOut: boolean, timeLeft: number): AnswerResult {
		const question = state.question;
		if (!question) throw new Error('trivia: no active question');
		state.answered += 1;
		let points = 0;
		let medal: string | null = null;
		if (correct) {
			points = scoreAnswer({ difficulty: question.difficulty, streak: state.streak, timeLeft });
			state.correct += 1;
			state.streak += 1;
			state.bestStreak = Math.max(state.bestStreak, state.streak);
			if (state.crownTurn) {
				medal = question.category;
				if (!state.medals.includes(medal)) state.medals.push(medal);
				points += MEDAL_BONUS;
				state.crown = 0;
			} else {
				state.crown = Math.min(CROWN_STREAK, state.crown + 1);
			}
			state.points += points;
		} else {
			state.lives -= 1;
			state.streak = 0;
			state.crown = 0;
		}
		state.status = 'feedback';
		return { correct, timedOut, points, medal, streak: state.streak };
	}

	startTurn();

	return {
		state,
		/** Picks a uniformly random category that still has unseen questions. */
		spin(): string {
			assertStatus('spinning', 'spin');
			return pick(spinnable());
		},
		/** Random unseen question of the category (avoids recent history when possible). */
		pickQuestion(category: string): TriviaQuestion {
			assertStatus('spinning', 'pickQuestion');
			return ask(category);
		},
		/** Category ids the player may choose on a crown turn. */
		crownChoices(): string[] {
			return crownable();
		},
		chooseCrownCategory(category: string): TriviaQuestion {
			assertStatus('crown-choice', 'chooseCrownCategory');
			if (!crownable().includes(category)) throw new Error(`trivia: "${category}" cannot be chosen for the crown`);
			state.crownTurn = true;
			return ask(category);
		},
		/** `timeLeft` is in seconds; it only feeds the time bonus. */
		answer(answer: TriviaAnswer, timeLeft = 0): AnswerResult {
			assertStatus('question', 'answer');
			return resolve(isCorrect(state.question as TriviaQuestion, answer), false, timeLeft);
		},
		timeout(): AnswerResult {
			assertStatus('question', 'timeout');
			return resolve(false, true, 0);
		},
		/** Leaves the feedback screen: starts the next turn or ends the game. */
		next(): GameStatus {
			assertStatus('feedback', 'next');
			startTurn();
			return state.status;
		},
		summary(): GameSummary {
			return {
				answered: state.answered,
				correct: state.correct,
				points: state.points,
				bestStreak: state.bestStreak,
				medals: [...state.medals],
				won: playable.length > 0 && playable.every((id) => state.medals.includes(id)),
			};
		},
	};
}

export type TriviaGame = ReturnType<typeof createGame>;
