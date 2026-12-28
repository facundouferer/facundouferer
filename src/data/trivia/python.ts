import type { TriviaBank } from './types.ts';
import { questions as fundamentos } from './python/fundamentos.ts';
import { questions as controlDeFlujo } from './python/control-de-flujo.ts';
import { questions as coleccionesYFunciones } from './python/colecciones-y-funciones.ts';
import { questions as erroresYModulos } from './python/errores-y-modulos.ts';
import { questions as clasesYPruebas } from './python/clases-y-pruebas.ts';

/** Trivia bank for the `python` course. Content lives in the repo; see types.ts. */
export const bank: TriviaBank = {
	course: 'python',
	categories: [
		{
			id: 'fundamentos',
			title: { es: 'Fundamentos', en: 'Fundamentals' },
			lessons: ['introduccion', 'variables-y-tipos-de-datos', 'operadores-y-entrada-de-datos'],
		},
		{
			id: 'control-de-flujo',
			title: { es: 'Control de flujo', en: 'Control flow' },
			lessons: ['condicionales', 'bucles'],
		},
		{
			id: 'colecciones-y-funciones',
			title: { es: 'Colecciones y funciones', en: 'Collections and functions' },
			lessons: ['listas-y-tuplas', 'diccionarios-y-conjuntos', 'funciones', 'cadenas-y-comprensiones'],
		},
		{
			id: 'errores-y-modulos',
			title: { es: 'Errores, archivos y módulos', en: 'Errors, files and modules' },
			lessons: ['excepciones-y-archivos', 'modulos-y-entornos-virtuales'],
		},
		{
			id: 'clases-y-pruebas',
			title: { es: 'Clases, tipado y pruebas', en: 'Classes, typing and tests' },
			lessons: ['clases-y-objetos', 'herencia-y-dataclasses', 'tipado-y-pruebas'],
		},
	],
	questions: [...fundamentos, ...controlDeFlujo, ...coleccionesYFunciones, ...erroresYModulos, ...clasesYPruebas],
};
