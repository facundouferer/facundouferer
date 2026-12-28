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

// Syntax that must not appear in a quiz before the lesson that teaches it:
// [lesson that teaches it, pattern, description]. Checked against the code of
// the questions by tests/activities-new-languages.test.mjs, which ignores syntax
// that the lesson, or an earlier one, already shows.
export const TAUGHT_AT = {
	python: [
		['condicionales', /^\s*(?:if|elif|match)\b.*:/m, 'if/match'],
		['bucles', /^\s*(?:for|while)\b.*:/m, 'loops'],
		['listas-y-tuplas', /^\s*\w+\s*=\s*\[|\.append\(/m, 'lists'],
		['diccionarios-y-conjuntos', /^\s*\w+\s*=\s*\{|\.items\(/m, 'dictionaries and sets'],
		['funciones', /^\s*def\s|\blambda\b/m, 'function definitions'],
		['cadenas-y-comprensiones', /[[({][^\])}\n]*\sfor\s+\w+(?:,\s*\w+)*\s+in\s/, 'comprehensions'],
		['excepciones-y-archivos', /^\s*(?:try|except|with|raise)\b/m, 'exceptions and files'],
		['clases-y-objetos', /^\s*class\s/m, 'classes'],
		['herencia-y-dataclasses', /@dataclass|super\(\)/, 'inheritance and dataclasses'],
		['tipado-y-pruebas', /^\s*def\s.*->|unittest/m, 'type hints and unittest'],
	],
	sql: [
		['insertar-y-consultar-datos', /\bORDER\s+BY\b.*\bDESC\b|\bLIMIT\b|\bDISTINCT\b/i, 'DESC, LIMIT and DISTINCT'],
		['filtros-con-where', /\bWHERE\b|\bLIKE\b|\bBETWEEN\b/i, 'WHERE'],
		['actualizar-y-borrar-datos', /\bUPDATE\s+\w+\s+SET\b|\bDELETE\s+FROM\b/i, 'UPDATE and DELETE'],
		['funciones-y-expresiones', /\bCASE\b|\bCOALESCE\b|\bROUND\(/i, 'functions and CASE'],
		['agregaciones-y-group-by', /\bGROUP\s+BY\b|\bHAVING\b|\b(?:COUNT|SUM|AVG)\s*\(/i, 'aggregation'],
		['claves-y-relaciones', /\bREFERENCES\b/i, 'foreign keys'],
		['joins', /\bJOIN\b/i, 'joins'],
		['subconsultas-y-cte', /\(\s*SELECT\b|^\s*WITH\b/im, 'subqueries and CTEs'],
		['funciones-de-ventana', /\bOVER\s*\(/i, 'window functions'],
		['indices-y-rendimiento', /\bCREATE\s+(?:UNIQUE\s+)?INDEX\b|\bEXPLAIN\b/i, 'indexes'],
		['transacciones-vistas-y-seguridad', /\bCREATE\s+VIEW\b|\bROLLBACK\b|\bCOMMIT\b/i, 'transactions and views'],
	],
	typescript: [
		['objetos-interfaces-y-alias', /^\s*(?:export\s+)?interface\s|^\s*(?:export\s+)?type\s+\w+\s*=/m, 'interfaces and aliases'],
		['clases-y-modificadores', /^\s*(?:export\s+)?(?:abstract\s+)?class\s/m, 'classes'],
		['genericos', /\bfunction\s+\w+<|\b(?:interface|type|class)\s+\w+</, 'generic declarations'],
		['tipos-utilitarios', /\b(?:Partial|Pick|Omit|Readonly|ReturnType)</, 'utility types'],
		['tipos-avanzados', /\binfer\b|\[\w+\s+in\s+/, 'conditional and mapped types'],
		['modulos-y-declaraciones', /^\s*(?:import|export)\s/m, 'modules'],
		['asincronia-y-datos-externos', /\bawait\b|\basync\b/, 'async code'],
	],
	csharp: [
		['condicionales-y-switch', /^\s*(?:if|switch)\s*\(/m, 'if/switch'],
		['bucles', /^\s*(?:for|foreach|while|do)\b\s*[({]/m, 'loops'],
		['clases-y-objetos', /^\s*(?:public\s+|sealed\s+|abstract\s+)*class\s/m, 'classes'],
		['herencia-e-interfaces', /\binterface\s|\boverride\b|\bvirtual\b/, 'inheritance and interfaces'],
		['excepciones-y-nulabilidad', /\btry\b|\bcatch\b/, 'exceptions'],
		['colecciones-y-genericos', /\bnew\s+(?:List|Dictionary|HashSet|Queue|Stack)</, 'collections'],
		['delegados-lambdas-y-linq', /\.(?:Where|Select|OrderBy)\(|\b(?:Func|Action)</, 'delegates and LINQ'],
		['records-y-pattern-matching', /\brecord\s/, 'records'],
		['archivos-json-y-async', /\bawait\b|\bJsonSerializer\b/, 'JSON and async code'],
	],
	cpp: [
		['condicionales-y-bucles', /^\s*(?:if|switch|for|while)\s*\(/m, 'if and loops'],
		['cadenas-y-vectores', /std::vector|\.at\(/, 'vectors'],
		['punteros-y-memoria', /\b(?:int|double|char|bool)\s*\*\s*\w|\bnullptr\b|\bnew\s+\w/, 'pointers'],
		['estructuras-y-clases', /^\s*(?:struct|class|enum class)\s/m, 'structs and classes'],
		['herencia-y-polimorfismo', /\bvirtual\b|\boverride\b/, 'polymorphism'],
		['punteros-inteligentes', /std::(?:unique_ptr|shared_ptr|make_unique|make_shared)/, 'smart pointers'],
		['copia-y-movimiento', /&&\s*\w+\s*[,)]|std::exchange/, 'move operations'],
		['plantillas', /\btemplate\s*</, 'templates'],
		['contenedores-y-algoritmos', /std::(?:map|set|unordered_map|sort|accumulate|ranges)\b/, 'containers and algorithms'],
		['excepciones-y-archivos', /\bcatch\s*\(|std::(?:ifstream|ofstream)/, 'exceptions and files'],
	],
};
