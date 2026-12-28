import type { TriviaBank } from './types.ts';
import { questions as fundamentos } from './csharp/fundamentos.ts';
import { questions as controlYMetodos } from './csharp/control-y-metodos.ts';
import { questions as objetosYErrores } from './csharp/objetos-y-errores.ts';
import { questions as coleccionesYLinq } from './csharp/colecciones-y-linq.ts';
import { questions as csharpModerno } from './csharp/csharp-moderno.ts';

/** Trivia bank for the `csharp` course. Content lives in the repo; see types.ts. */
export const bank: TriviaBank = {
	course: 'csharp',
	categories: [
		{
			id: 'fundamentos',
			title: { es: 'Fundamentos y .NET', en: 'Fundamentals and .NET' },
			lessons: ['introduccion-a-csharp-y-dotnet', 'variables-y-tipos', 'operadores-y-entrada-de-datos'],
		},
		{
			id: 'control-y-metodos',
			title: { es: 'Control de flujo y métodos', en: 'Control flow and methods' },
			lessons: ['condicionales-y-switch', 'bucles', 'metodos', 'arreglos-y-cadenas'],
		},
		{
			id: 'objetos-y-errores',
			title: { es: 'Objetos y errores', en: 'Objects and errors' },
			lessons: ['clases-y-objetos', 'herencia-e-interfaces', 'excepciones-y-nulabilidad'],
		},
		{
			id: 'colecciones-y-linq',
			title: { es: 'Colecciones y LINQ', en: 'Collections and LINQ' },
			lessons: ['colecciones-y-genericos', 'delegados-lambdas-y-linq'],
		},
		{
			id: 'csharp-moderno',
			title: { es: 'C# moderno', en: 'Modern C#' },
			lessons: ['records-y-pattern-matching', 'archivos-json-y-async'],
		},
	],
	questions: [...fundamentos, ...controlYMetodos, ...objetosYErrores, ...coleccionesYLinq, ...csharpModerno],
};
