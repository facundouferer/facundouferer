import type { TriviaBank } from './types.ts';
import { bank as c } from './c.ts';
import { bank as cpp } from './cpp.ts';
import { bank as csharp } from './csharp.ts';
import { bank as git } from './git.ts';
import { bank as java } from './java.ts';
import { bank as javascript } from './javascript.ts';
import { bank as python } from './python.ts';
import { bank as sql } from './sql.ts';
import { bank as typescript } from './typescript.ts';

/** Every course trivia bank, keyed by course slug. */
export const triviaBanks: Record<string, TriviaBank> = { c, cpp, csharp, git, java, javascript, python, sql, typescript };

export function getTriviaBank(course: string): TriviaBank | undefined {
	return triviaBanks[course];
}
