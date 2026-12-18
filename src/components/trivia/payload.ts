import type { TriviaBank } from '../../data/trivia/types.ts';
import { CATEGORY_ICONS } from './icons.ts';

export type PayloadQuestion = {
	id: string;
	/** Category id. */
	c: string;
	/** Difficulty 1..3. */
	d: 1 | 2 | 3;
	/** 'sc' single-choice, 'tf' true-false. */
	k: 'sc' | 'tf';
	/** Prompt. */
	p: string;
	code?: string;
	/** Options of a single-choice question. */
	o?: { id: string; t: string }[];
	/** Correct option id (sc) or boolean (tf). */
	a: string | boolean;
	/** Explanation. */
	e: string;
};

export type TriviaPayload = {
	course: string;
	locale: 'es' | 'en';
	categories: { id: string; title: string; icon: string; count: number }[];
	questions: PayloadQuestion[];
};

/** Reduces a bank to the strings of one locale, so the page only ships what it shows. */
export function buildTriviaPayload(bank: TriviaBank, locale: 'es' | 'en'): TriviaPayload {
	return {
		course: bank.course,
		locale,
		categories: bank.categories.map((category, index) => ({
			id: category.id,
			title: category.title[locale],
			icon: CATEGORY_ICONS[index % CATEGORY_ICONS.length],
			count: bank.questions.filter((q) => q.category === category.id).length,
		})),
		questions: bank.questions.map((q) => {
			const base = {
				id: q.id,
				c: q.category,
				d: q.difficulty,
				p: q.prompt[locale],
				...(q.code ? { code: q.code } : {}),
				e: q.explanation[locale],
			};
			return q.kind === 'true-false'
				? { ...base, k: 'tf' as const, a: q.correctAnswer }
				: {
						...base,
						k: 'sc' as const,
						o: q.options.map((o) => ({ id: o.id, t: o.text[locale] })),
						a: q.correctOptionId,
					};
		}),
	};
}

/** Safe to inline in a <script type="application/json"> element. */
export function toInlineJson(value: unknown): string {
	return JSON.stringify(value).replace(/</g, '\\u003c').replace(/\u2028/g, '\\u2028').replace(/\u2029/g, '\\u2029');
}
