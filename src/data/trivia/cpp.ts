import type { TriviaBank } from './types.ts';
import { questions as fundamentos } from './cpp/fundamentos.ts';
import { questions as funcionesYMemoria } from './cpp/funciones-y-memoria.ts';
import { questions as clasesYHerencia } from './cpp/clases-y-herencia.ts';
import { questions as recursosYMovimiento } from './cpp/recursos-y-movimiento.ts';
import { questions as plantillasYBiblioteca } from './cpp/plantillas-y-biblioteca.ts';

/** Trivia bank for the `cpp` course. Content lives in the repo; see types.ts. */
export const bank: TriviaBank = {
	course: 'cpp',
	categories: [
		{
			id: 'fundamentos',
			title: { es: 'Fundamentos', en: 'Fundamentals' },
			lessons: ['introduccion-y-compilacion', 'variables-tipos-y-entrada', 'condicionales-y-bucles'],
		},
		{
			id: 'funciones-y-memoria',
			title: { es: 'Funciones, vectores y punteros', en: 'Functions, vectors and pointers' },
			lessons: ['funciones-y-referencias', 'cadenas-y-vectores', 'punteros-y-memoria'],
		},
		{
			id: 'clases-y-herencia',
			title: { es: 'Clases y herencia', en: 'Classes and inheritance' },
			lessons: ['estructuras-y-clases', 'constructores-y-raii', 'herencia-y-polimorfismo'],
		},
		{
			id: 'recursos-y-movimiento',
			title: { es: 'Punteros inteligentes y movimiento', en: 'Smart pointers and moves' },
			lessons: ['punteros-inteligentes', 'copia-y-movimiento'],
		},
		{
			id: 'plantillas-y-biblioteca',
			title: { es: 'Plantillas y biblioteca estándar', en: 'Templates and standard library' },
			lessons: ['plantillas', 'contenedores-y-algoritmos', 'excepciones-y-archivos'],
		},
	],
	questions: [...fundamentos, ...funcionesYMemoria, ...clasesYHerencia, ...recursosYMovimiento, ...plantillasYBiblioteca],
};
