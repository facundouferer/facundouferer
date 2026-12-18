import type { TriviaBank } from './types.ts';
import { bank as c } from './c.ts';
import { bank as git } from './git.ts';
import { bank as java } from './java.ts';
import { bank as javascript } from './javascript.ts';

/** Every course trivia bank, keyed by course slug. */
export const triviaBanks: Record<string, TriviaBank> = { c, git, java, javascript };

export function getTriviaBank(course: string): TriviaBank | undefined {
	return triviaBanks[course];
}
