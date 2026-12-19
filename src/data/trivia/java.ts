import type { TriviaBank } from './types.ts';
import { questions as fundamentos } from './java/fundamentos.ts';
import { questions as clasesYObjetos } from './java/clases-y-objetos.ts';
import { questions as herenciaYErrores } from './java/herencia-y-errores.ts';
import { questions as colecciones } from './java/colecciones.ts';
import { questions as estructurasDeDatos } from './java/estructuras-de-datos.ts';
import { questions as javaProfesional } from './java/java-profesional.ts';

/** Trivia bank for the `java` course. Content lives in the repo; see types.ts. */
export const bank: TriviaBank = {
	course: 'java',
	categories: [
		{
			id: 'fundamentos',
			title: { es: "Fundamentos y algoritmia", en: "Fundamentals and algorithms" },
			lessons: ['01-conceptos-basicos', '02-variables-tipos-datos-y-operadores', '03-control-de-flujo-y-bucles', '04-arrays-y-strings', '05-metodos-y-funciones', '23-algoritmia-verificacion-y-complejidad'],
		},
		{
			id: 'clases-y-objetos',
			title: { es: "Clases y objetos", en: "Classes and objects" },
			lessons: ['06-introduccion-y-pilares-poo', '07-fundamentos-poo-clases-y-objetos', '07-constructores-y-encapsulamiento', '09-arrays-de-objetos'],
		},
		{
			id: 'herencia-y-errores',
			title: { es: "Herencia, abstracción y excepciones", en: "Inheritance, abstraction and exceptions" },
			lessons: ['08-herencia-polimorfismo-y-sobrecarga', '09-clases-abstractas-interfaces-y-modelado', '10-excepciones-y-manejo-de-errores'],
		},
		{
			id: 'colecciones',
			title: { es: "Colecciones y genéricos", en: "Collections and generics" },
			lessons: ['13-java-collections-framework-y-genericos', '14-iteradores-ordenamiento-equals-hashcode'],
		},
		{
			id: 'estructuras-de-datos',
			title: { es: "Estructuras de datos", en: "Data structures" },
			lessons: ['11-tad-listas-estaticas-y-dinamicas', '12-tad-pilas-y-colas', '15-tad-arboles-binarios-y-busqueda', '26-arboles-n-arios-y-representacion-con-vectores', '16-grafos-representacion-y-algoritmos'],
		},
		{
			id: 'java-profesional',
			title: { es: "Java profesional", en: "Professional Java" },
			lessons: ['17-archivos-persistencia-y-empaquetado-jar', '19-programacion-concurrente-hilos-y-pools', '19-acceso-a-bases-de-datos-jdbc'],
		},
	],
	questions: [...fundamentos, ...clasesYObjetos, ...herenciaYErrores, ...colecciones, ...estructurasDeDatos, ...javaProfesional],
};
