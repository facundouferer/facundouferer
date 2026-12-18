import type { TriviaBank } from './types.ts';
import { questions as fundamentos } from './git/fundamentos.ts';
import { questions as deshacer } from './git/deshacer.ts';
import { questions as conflictos } from './git/conflictos.ts';
import { questions as remotos } from './git/remotos.ts';
import { questions as ramasYRebase } from './git/ramas-y-rebase.ts';

/** Trivia bank for the `git` course. Content lives in the repo; see types.ts. */
export const bank: TriviaBank = {
	course: 'git',
	categories: [
		{
			id: 'fundamentos',
			title: { es: "Primeros pasos", en: "First steps" },
			lessons: ['el-principio-con-git'],
		},
		{
			id: 'deshacer',
			title: { es: "Deshacer cambios", en: "Undoing changes" },
			lessons: ['deshacer-cambios'],
		},
		{
			id: 'conflictos',
			title: { es: "Conflictos", en: "Conflicts" },
			lessons: ['conflictos'],
		},
		{
			id: 'remotos',
			title: { es: "Remotos", en: "Remotes" },
			lessons: ['bajar-y-subir-cambios'],
		},
		{
			id: 'ramas-y-rebase',
			title: { es: "Ramas, PRs y rebase", en: "Branches, PRs and rebase" },
			lessons: ['ramas-y-pull-requests', 'rebase-y-buenas-practicas'],
		},
	],
	questions: [...fundamentos, ...deshacer, ...conflictos, ...remotos, ...ramasYRebase],
};
