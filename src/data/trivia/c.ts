import type { TriviaBank } from './types.ts';
import { questions as fundamentos } from './c/fundamentos.ts';
import { questions as controlDeFlujo } from './c/control-de-flujo.ts';
import { questions as funciones } from './c/funciones.ts';
import { questions as arreglosYEstructuras } from './c/arreglos-y-estructuras.ts';
import { questions as punterosYMemoria } from './c/punteros-y-memoria.ts';
import { questions as estructurasYCModerno } from './c/estructuras-y-c-moderno.ts';

/** Trivia bank for the `c` course. Content lives in the repo; see types.ts. */
export const bank: TriviaBank = {
	course: 'c',
	categories: [
		{
			id: 'fundamentos',
			title: { es: "Fundamentos y compilación", en: "Fundamentals and compilation" },
			lessons: ['introduccion-y-estructura', 'procesos-y-estados', 'estrategias-de-resolucion-de-problemas', 'compilacion-y-enlazado', 'variables-y-constantes', 'tipos-de-datos', 'entrada-y-salida', 'operadores'],
		},
		{
			id: 'control-de-flujo',
			title: { es: "Control de flujo", en: "Control flow" },
			lessons: ['sentencia-if-else', 'operador-ternario', 'sentencia-switch-y-bloques-de-codigo', 'sentencia-while', 'sentencia-for', 'sentencia-do-while', 'programacion-esquematica-y-sentencias-anidadas', 'secuencias-de-caracteres'],
		},
		{
			id: 'funciones',
			title: { es: "Funciones y recursividad", en: "Functions and recursion" },
			lessons: ['modularizacion-subprogramas-y-funciones', 'variables-parametros-y-pasaje', 'recursividad'],
		},
		{
			id: 'arreglos-y-estructuras',
			title: { es: "Arreglos, cadenas y estructuras", en: "Arrays, strings and structs" },
			lessons: ['manejo-de-estructuras-secuenciales-de-datos', 'arreglos-unidimensionales-y-multidimensionales', 'operaciones-con-arreglos', 'matrices-y-tablas-estadisticas', 'cadenas-de-caracteres-y-operaciones', 'concepto-de-estructuras', 'busqueda-en-arreglos', 'ordenacion-de-arreglos', 'corte-de-control', 'apareo-y-mezcla', 'ordenamiento-eficiente'],
		},
		{
			id: 'punteros-y-memoria',
			title: { es: "Punteros y memoria", en: "Pointers and memory" },
			lessons: ['punteros-y-direcciones', 'punteros-arreglos-y-estructuras', 'duracion-y-ciclo-de-vida', 'memoria-dinamica', 'propiedad-y-errores-de-memoria'],
		},
		{
			id: 'estructuras-y-c-moderno',
			title: { es: "Estructuras dinámicas y C moderno", en: "Dynamic structures and modern C" },
			lessons: ['estructuras-dinamicas-listas', 'listas-circulares-y-dobles', 'estructuras-dinamicas-pilas', 'estructuras-dinamicas-colas', 'arboles-binarios', 'expresiones-y-notacion-postfija', 'arboles-balanceados-avl', 'biblioteca-estandar-y-errores', 'archivos', 'procesamiento-secuencial-de-archivos', 'actualizacion-de-archivos-maestros', 'archivos-indexados', 'depuracion-y-sanitizers', 'pruebas-estilo-y-portabilidad', 'c23-moderno', 'preprocesador-y-programacion-generica', 'concurrencia-threads-y-atomics', 'introduccion-a-poo-en-c', 'encapsulacion-y-abstraccion-en-c', 'objetos-metodos-y-diseno-basado-en-struct', 'polimorfismo-y-herencia-simulados-en-c'],
		},
	],
	questions: [...fundamentos, ...controlDeFlujo, ...funciones, ...arreglosYEstructuras, ...punterosYMemoria, ...estructurasYCModerno],
};
