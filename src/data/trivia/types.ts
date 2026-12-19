/**
 * Trivia ("Preguntados") question bank types.
 *
 * Every course has its own bank in `src/data/trivia/<course>.ts`. The content lives in
 * the repository (never in the database): Supabase only keeps per-user counters.
 * Question ids are stable and never reused, so client-side history can refer to them.
 */

export type TriviaLocale = { es: string; en: string };

export type TriviaCategory = {
	/** Stable id, kebab-case, unique within the course. */
	id: string;
	title: TriviaLocale;
	/** Lesson frontmatter slugs this category draws from (roadmap order). */
	lessons: string[];
};

type TriviaQuestionBase = {
	/** Stable id: `<course>-<category>-NNN`, never reused. */
	id: string;
	/** Category id from the bank's `categories`. */
	category: string;
	/** Lesson frontmatter slug the question is grounded in. */
	lesson: string;
	/** 1 = recall, 2 = understanding, 3 = applying/tracing code. */
	difficulty: 1 | 2 | 3;
	prompt: TriviaLocale;
	/** Optional code snippet shown under the prompt; language-neutral (identifiers stay as in the lesson). */
	code?: string;
	/** Syntax hint for the snippet: 'c' | 'java' | 'javascript' | 'bash' | 'text'. */
	codeLanguage?: string;
	/** Short explanation shown after answering. */
	explanation: TriviaLocale;
};

export type TriviaSingleChoice = TriviaQuestionBase & {
	kind: 'single-choice';
	/** 3 or 4 options with ids 'a' | 'b' | 'c' | 'd'. */
	options: { id: string; text: TriviaLocale }[];
	correctOptionId: string;
};

export type TriviaTrueFalse = TriviaQuestionBase & {
	kind: 'true-false';
	correctAnswer: boolean;
};

export type TriviaQuestion = TriviaSingleChoice | TriviaTrueFalse;

export type TriviaBank = {
	/** Course slug, equal to the `course` field of lessons (c, git, java, javascript). */
	course: string;
	categories: TriviaCategory[];
	questions: TriviaQuestion[];
};
