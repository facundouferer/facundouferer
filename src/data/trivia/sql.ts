import type { TriviaBank } from './types.ts';
import { questions as consultasBasicas } from './sql/consultas-basicas.ts';
import { questions as funcionesYGrupos } from './sql/funciones-y-grupos.ts';
import { questions as relacionesYJoins } from './sql/relaciones-y-joins.ts';
import { questions as consultasAvanzadas } from './sql/consultas-avanzadas.ts';
import { questions as disenoYRendimiento } from './sql/diseno-y-rendimiento.ts';

/** Trivia bank for the `sql` course. Content lives in the repo; see types.ts. */
export const bank: TriviaBank = {
	course: 'sql',
	categories: [
		{
			id: 'consultas-basicas',
			title: { es: 'Tablas y consultas básicas', en: 'Tables and basic queries' },
			lessons: ['introduccion-a-bases-de-datos', 'crear-tablas-y-tipos', 'insertar-y-consultar-datos', 'filtros-con-where', 'actualizar-y-borrar-datos'],
		},
		{
			id: 'funciones-y-grupos',
			title: { es: 'Funciones y agrupación', en: 'Functions and grouping' },
			lessons: ['funciones-y-expresiones', 'agregaciones-y-group-by'],
		},
		{
			id: 'relaciones-y-joins',
			title: { es: 'Relaciones y joins', en: 'Relationships and joins' },
			lessons: ['claves-y-relaciones', 'joins'],
		},
		{
			id: 'consultas-avanzadas',
			title: { es: 'Subconsultas y ventanas', en: 'Subqueries and windows' },
			lessons: ['subconsultas-y-cte', 'funciones-de-ventana'],
		},
		{
			id: 'diseno-y-rendimiento',
			title: { es: 'Diseño, índices y transacciones', en: 'Design, indexes and transactions' },
			lessons: ['normalizacion-y-diseno', 'indices-y-rendimiento', 'transacciones-vistas-y-seguridad'],
		},
	],
	questions: [...consultasBasicas, ...funcionesYGrupos, ...relacionesYJoins, ...consultasAvanzadas, ...disenoYRendimiento],
};
