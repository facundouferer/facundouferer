import type { TriviaBank } from './types.ts';
import { questions as fundamentos } from './typescript/fundamentos.ts';
import { questions as objetosYUniones } from './typescript/objetos-y-uniones.ts';
import { questions as funcionesYClases } from './typescript/funciones-y-clases.ts';
import { questions as genericosYTiposAvanzados } from './typescript/genericos-y-tipos-avanzados.ts';
import { questions as modulosYAsincronia } from './typescript/modulos-y-asincronia.ts';

/** Trivia bank for the `typescript` course. Content lives in the repo; see types.ts. */
export const bank: TriviaBank = {
	course: 'typescript',
	categories: [
		{
			id: 'fundamentos',
			title: { es: 'Primeros tipos', en: 'First types' },
			lessons: ['introduccion-y-configuracion', 'tipos-basicos-e-inferencia'],
		},
		{
			id: 'objetos-y-uniones',
			title: { es: 'Objetos y uniones', en: 'Objects and unions' },
			lessons: ['objetos-interfaces-y-alias', 'uniones-y-estrechamiento'],
		},
		{
			id: 'funciones-y-clases',
			title: { es: 'Funciones, arreglos y clases', en: 'Functions, arrays and classes' },
			lessons: ['funciones-tipadas', 'arreglos-tuplas-y-literales', 'clases-y-modificadores'],
		},
		{
			id: 'genericos-y-tipos-avanzados',
			title: { es: 'Genéricos y tipos avanzados', en: 'Generics and advanced types' },
			lessons: ['genericos', 'tipos-utilitarios', 'tipos-avanzados'],
		},
		{
			id: 'modulos-y-asincronia',
			title: { es: 'Módulos y asincronía', en: 'Modules and async code' },
			lessons: ['modulos-y-declaraciones', 'asincronia-y-datos-externos'],
		},
	],
	questions: [...fundamentos, ...objetosYUniones, ...funcionesYClases, ...genericosYTiposAvanzados, ...modulosYAsincronia],
};
