// Pure mapping between a quiz's in-page answers and the `quiz_progress` row
// stored in Supabase. No Supabase/DOM dependency so it runs in `node --test`.
//
// Stored rows come from the network, so every read goes through
// `sanitizeAnswers`: unknown question ids and values of the wrong type are
// dropped instead of being trusted.

import type { QuizAnswers } from './grading';

/** The question fields the client needs to validate a stored answer. */
export type ProgressQuestion = {
	id: string;
	kind: 'single-choice' | 'true-false';
};

export type ProgressRow = {
	user_id: string;
	activity_key: string;
	answers: QuizAnswers;
	score: number | null;
	graded_at: string | null;
};

export type RestoredProgress = {
	answers: QuizAnswers;
	graded: boolean;
};

const MAX_OPTION_ID_LENGTH = 100;

export function buildActivityKey(course: string, lesson: string, activity: string): string {
	return `${course}/${lesson}/${activity}`;
}

function isPlainObject(value: unknown): value is Record<string, unknown> {
	return typeof value === 'object' && value !== null && !Array.isArray(value);
}

export function sanitizeAnswers(questions: ProgressQuestion[], raw: unknown): QuizAnswers {
	const answers: QuizAnswers = {};
	if (!isPlainObject(raw)) return answers;

	for (const question of questions) {
		const value = raw[question.id];
		if (question.kind === 'true-false' && typeof value === 'boolean') {
			answers[question.id] = value;
		} else if (
			question.kind === 'single-choice' &&
			typeof value === 'string' &&
			value.length > 0 &&
			value.length <= MAX_OPTION_ID_LENGTH
		) {
			answers[question.id] = value;
		}
	}
	return answers;
}

export function toProgressRow(input: {
	userId: string;
	activityKey: string;
	answers: QuizAnswers;
	score: number | null;
	now?: Date;
}): ProgressRow {
	const graded = input.score !== null;
	return {
		user_id: input.userId,
		activity_key: input.activityKey,
		answers: input.answers,
		score: input.score,
		graded_at: graded ? (input.now ?? new Date()).toISOString() : null,
	};
}

export function fromProgressRow(questions: ProgressQuestion[], row: unknown): RestoredProgress | null {
	if (!isPlainObject(row)) return null;
	return {
		answers: sanitizeAnswers(questions, row.answers),
		graded: typeof row.score === 'number',
	};
}
