import type { TriviaBank } from './types.ts';
import { questions as fundamentos } from './javascript/fundamentos.ts';
import { questions as operadoresYControl } from './javascript/operadores-y-control.ts';
import { questions as arraysYBucles } from './javascript/arrays-y-bucles.ts';
import { questions as objetosYClases } from './javascript/objetos-y-clases.ts';
import { questions as funcionesYDom } from './javascript/funciones-y-dom.ts';

/** Trivia bank for the `javascript` course. Content lives in the repo; see types.ts. */
export const bank: TriviaBank = {
	course: 'javascript',
	categories: [
		{
			id: 'fundamentos',
			title: { es: "Fundamentos y tipos", en: "Fundamentals and types" },
			lessons: ['introduccion', 'variables-y-comentarios', 'tipos-de-datos'],
		},
		{
			id: 'operadores-y-control',
			title: { es: "Operadores y control de flujo", en: "Operators and control flow" },
			lessons: ['operadores-y-conversion', 'estructuras-de-control'],
		},
		{
			id: 'arrays-y-bucles',
			title: { es: "Arrays y bucles", en: "Arrays and loops" },
			lessons: ['bucles-e-iteradores', 'arrays-a-fondo'],
		},
		{
			id: 'objetos-y-clases',
			title: { es: "Objetos, this y clases", en: "Objects, this and classes" },
			lessons: ['objetos-y-this', 'clases-y-herencia'],
		},
		{
			id: 'funciones-y-dom',
			title: { es: "Funciones y DOM", en: "Functions and the DOM" },
			lessons: ['funciones-y-orden-superior', 'dom-y-eventos'],
		},
	],
	questions: [...fundamentos, ...operadoresYControl, ...arraysYBucles, ...objetosYClases, ...funcionesYDom],
};
