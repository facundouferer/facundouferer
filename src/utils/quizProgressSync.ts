// Reads and writes a signed-in learner's quiz progress in the Supabase
// `quiz_progress` table. Row-level security limits every query to the
// learner's own rows; this module only shapes the requests.

import type { SupabaseClient } from '@supabase/supabase-js';
import type { QuizAnswers } from '../data/activities/grading';
import {
	fromProgressRow,
	toProgressRow,
	type ProgressQuestion,
	type RestoredProgress,
} from '../data/activities/progress';

const TABLE = 'quiz_progress';
const ANSWER_SAVE_DELAY_MS = 600;

export type SyncStatus = 'saving' | 'saved' | 'error';

export type QuizProgressSync = {
	/** Saves in-progress answers after a short pause; clears any previous score. */
	saveAnswers(answers: QuizAnswers): void;
	/** Saves the graded answers and their score right away. */
	saveGraded(answers: QuizAnswers, score: number): void;
	/** Resets the stored progress, as when the learner retries the quiz. */
	clear(): void;
};

export async function loadQuizProgress(
	supabase: SupabaseClient,
	questions: ProgressQuestion[],
	activityKey: string,
): Promise<RestoredProgress | null> {
	const { data, error } = await supabase
		.from(TABLE)
		.select('answers, score')
		.eq('activity_key', activityKey)
		.maybeSingle();
	if (error) throw error;
	return fromProgressRow(questions, data);
}

/** Every saved quiz of the signed-in learner; RLS returns only their rows. */
export async function listQuizProgress(supabase: SupabaseClient): Promise<unknown[]> {
	const { data, error } = await supabase
		.from(TABLE)
		.select('activity_key, score, updated_at')
		.order('updated_at', { ascending: false });
	if (error) throw error;
	return data ?? [];
}

export function createQuizProgressSync(options: {
	supabase: SupabaseClient;
	userId: string;
	activityKey: string;
	onStatus: (status: SyncStatus) => void;
}): QuizProgressSync {
	const { supabase, userId, activityKey, onStatus } = options;
	let pendingTimer: ReturnType<typeof setTimeout> | undefined;
	// Writes run one after another so a slow request can never overwrite a
	// newer one that the learner made afterwards.
	let queue: Promise<void> = Promise.resolve();

	async function write(answers: QuizAnswers, score: number | null): Promise<void> {
		onStatus('saving');
		const row = toProgressRow({ userId, activityKey, answers, score });
		const { error } = await supabase.from(TABLE).upsert(row, { onConflict: 'user_id,activity_key' });
		onStatus(error ? 'error' : 'saved');
	}

	function enqueue(answers: QuizAnswers, score: number | null): void {
		clearTimeout(pendingTimer);
		queue = queue.then(() => write(answers, score)).catch(() => onStatus('error'));
	}

	return {
		saveAnswers(answers) {
			clearTimeout(pendingTimer);
			pendingTimer = setTimeout(() => enqueue(answers, null), ANSWER_SAVE_DELAY_MS);
		},
		saveGraded(answers, score) {
			enqueue(answers, score);
		},
		clear() {
			enqueue({}, null);
		},
	};
}
