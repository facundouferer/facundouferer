// Curriculum of the Python, SQL, TypeScript, C# and C++ courses
// (odd/tasks/new-language-courses.md): modules and lesson slugs, in order.
// The file of lesson N is `NN-<slug>.<lang>.md`.
export const CURRICULUM = {
	python: {
		fence: 'python',
		modules: [
			['introduccion', 'variables-y-tipos-de-datos', 'operadores-y-entrada-de-datos'],
			['condicionales', 'bucles'],
			['listas-y-tuplas', 'diccionarios-y-conjuntos', 'funciones', 'cadenas-y-comprensiones'],
			['excepciones-y-archivos', 'modulos-y-entornos-virtuales'],
			['clases-y-objetos', 'herencia-y-dataclasses', 'tipado-y-pruebas'],
		],
	},
	sql: {
		fence: 'sql',
		modules: [
			['introduccion-a-bases-de-datos', 'crear-tablas-y-tipos', 'insertar-y-consultar-datos', 'filtros-con-where', 'actualizar-y-borrar-datos'],
			['funciones-y-expresiones', 'agregaciones-y-group-by'],
			['claves-y-relaciones', 'joins', 'subconsultas-y-cte', 'funciones-de-ventana'],
			['normalizacion-y-diseno', 'indices-y-rendimiento', 'transacciones-vistas-y-seguridad'],
		],
	},
	typescript: {
		fence: 'typescript',
		modules: [
			['introduccion-y-configuracion', 'tipos-basicos-e-inferencia', 'objetos-interfaces-y-alias', 'uniones-y-estrechamiento'],
			['funciones-tipadas', 'arreglos-tuplas-y-literales', 'clases-y-modificadores'],
			['genericos', 'tipos-utilitarios', 'tipos-avanzados'],
			['modulos-y-declaraciones', 'asincronia-y-datos-externos'],
		],
	},
	csharp: {
		fence: 'csharp',
		modules: [
			['introduccion-a-csharp-y-dotnet', 'variables-y-tipos', 'operadores-y-entrada-de-datos'],
			['condicionales-y-switch', 'bucles', 'metodos', 'arreglos-y-cadenas'],
			['clases-y-objetos', 'herencia-e-interfaces', 'excepciones-y-nulabilidad'],
			['colecciones-y-genericos', 'delegados-lambdas-y-linq', 'records-y-pattern-matching', 'archivos-json-y-async'],
		],
	},
	cpp: {
		fence: 'cpp',
		modules: [
			['introduccion-y-compilacion', 'variables-tipos-y-entrada', 'condicionales-y-bucles'],
			['funciones-y-referencias', 'cadenas-y-vectores', 'punteros-y-memoria'],
			['estructuras-y-clases', 'constructores-y-raii', 'herencia-y-polimorfismo'],
			['punteros-inteligentes', 'copia-y-movimiento', 'plantillas', 'contenedores-y-algoritmos', 'excepciones-y-archivos'],
		],
	},
};

export const lessonsOf = (course) =>
	CURRICULUM[course].modules.flat().map((slug, index) => ({
		slug,
		order: index + 1,
		file: `${String(index + 1).padStart(2, '0')}-${slug}`,
	}));
