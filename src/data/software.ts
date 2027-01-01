import type { Locale } from '../i18n/utils';

export type LocalizedText = Record<Locale, string>;
export type LocalizedList = Record<Locale, readonly string[]>;

export interface SoftwareScreenshot {
	readonly src: string;
	readonly alt: LocalizedText;
	readonly caption: LocalizedText;
}

export interface SoftwareVideo {
	readonly youtubeId: string;
	readonly title: LocalizedText;
	readonly caption?: LocalizedText;
}

export interface SoftwareProduct {
	readonly slug: string;
	readonly name: string;
	readonly version: string;
	readonly category: LocalizedText;
	readonly tagline: LocalizedText;
	readonly description: LocalizedText;
	readonly longDescription: LocalizedText;
	readonly platforms: readonly string[];
	readonly techStack: readonly string[];
	readonly highlights: LocalizedList;
	readonly repoUrl: string;
	readonly releasesUrl: string;
	readonly logo?: string;
	readonly icon?: string;
	readonly video?: SoftwareVideo;
	readonly screenshots?: readonly SoftwareScreenshot[];
	readonly articleSlug?: string;
	readonly published: boolean;
}

export const SOFTWARE_CATALOG: readonly SoftwareProduct[] = [
	{
		slug: 'markdownly',
		name: 'Markdownly',
		version: '0.2.0',
		category: {
			es: 'Escritorio · Productividad',
			en: 'Desktop · Productivity',
		},
		tagline: {
			es: 'Editor y visor de Markdown de escritorio en Rust y Tauri v2.',
			en: 'Desktop Markdown viewer and editor built with Rust and Tauri v2.',
		},
		description: {
			es: 'Editá directamente sobre el documento formateado con tablas, Mermaid, fórmulas matemáticas y recarga automática cuando una IA o herramienta externa modifica el archivo.',
			en: 'Edit directly on the formatted document with tables, Mermaid diagrams, math formulas, and automatic reload whenever an AI or external tool updates the file.',
		},
		longDescription: {
			es: 'Markdownly es una aplicación de escritorio nativa y liviana para macOS, Windows y Linux, construida con Rust y Tauri v2. Ofrece un Modo Diseño WYSIWYG (Milkdown Crepe) para escribir y leer sin fricción visual, y un Modo Código (CodeMirror) para editar Markdown crudo sin vistas divididas innecesarias. Recarga automáticamente cualquier archivo modificado desde afuera, nunca reescribe documentos sin cambios y exporta a PDF (A4) o HTML autónomo.',
			en: 'Markdownly is a lightweight, native desktop application for macOS, Windows, and Linux built with Rust and Tauri v2. It pairs a WYSIWYG Design Mode (Milkdown Crepe) for distraction-free reading and editing with a Code Mode (CodeMirror) for raw Markdown without cluttered split panes. It automatically reloads files modified externally, never rewrites unmodified documents, and exports to A4 PDF or standalone HTML.',
		},
		platforms: ['macOS', 'Windows', 'Linux'],
		techStack: ['Rust', 'Tauri v2', 'Milkdown Crepe', 'CodeMirror', 'Mermaid'],
		highlights: {
			es: [
				'Modo Diseño WYSIWYG con tablas, listas de tareas, código resaltado, Mermaid, fórmulas matemáticas y menú `/` para insertar bloques.',
				'Modo Código en Markdown crudo con CodeMirror (Ctrl/Cmd+E), sin vistas lado a lado que distraigan.',
				'Barra lateral con Archivos, Esquema de títulos y Búsqueda en toda la carpeta.',
				'Recarga automática en vivo cuando otro programa o agente de IA modifica el archivo en disco.',
				'Guardado atómico en Rust, gestión de imágenes en assets/ y exportación a PDF (A4) y HTML autónomo.',
				'Cinco temas integrados (Sistema, Claro, Oscuro, Nord y Sepia) con tipografía limpia y foco en el texto.',
			],
			en: [
				'WYSIWYG Design Mode with tables, task lists, syntax-highlighted code, Mermaid diagrams, math formulas, and `/` slash commands.',
				'Raw Markdown Code Mode powered by CodeMirror (Ctrl/Cmd+E), with no cluttered side-by-side split views.',
				'Sidebar with Files tree, document Outline, and full-folder Search.',
				'Automatic live reload whenever another program or AI agent modifies the file on disk.',
				'Atomic saves in Rust, automatic image copying into assets/, and export to A4 PDF or standalone HTML.',
				'Five built-in themes (System, Light, Dark, Nord, and Sepia) focused on clean typography.',
			],
		},
		repoUrl: 'https://github.com/facundouferer/markdownly',
		releasesUrl: 'https://github.com/facundouferer/markdownly/releases',
		logo: '/img/software/markdownly-logo.png',
		icon: '/img/software/markdownly-icon.png',
		screenshots: [
			{
				src: '/img/software/markdownly/01-diseno.png',
				alt: {
					es: 'Markdownly en modo Diseño con tablas, listas de tareas y panel de archivos',
					en: 'Markdownly in Design Mode showing tables, task lists, and the folder sidebar',
				},
				caption: {
					es: 'Modo Diseño: edición directa sobre el documento formateado con tablas, tareas y árbol de archivos.',
					en: 'Design Mode: direct editing on the formatted document with tables, tasks, and file tree.',
				},
			},
			{
				src: '/img/software/markdownly/02-diagramas.png',
				alt: {
					es: 'Diagrama Mermaid, fórmula matemática KaTeX y código resaltado en tema Oscuro',
					en: 'Mermaid diagram, KaTeX math formula, and syntax-highlighted code in Dark theme',
				},
				caption: {
					es: 'Diagramas Mermaid, fórmulas matemáticas con KaTeX y código resaltado en tema Oscuro.',
					en: 'Mermaid diagrams, KaTeX math formulas, and syntax-highlighted code in Dark theme.',
				},
			},
			{
				src: '/img/software/markdownly/03-codigo.png',
				alt: {
					es: 'El mismo documento en modo Código con CodeMirror y tema Nord',
					en: 'The same document in Code Mode with CodeMirror and Nord theme',
				},
				caption: {
					es: 'Modo Código en Markdown crudo con CodeMirror y tema Nord (Ctrl/Cmd+E).',
					en: 'Raw Markdown Code Mode powered by CodeMirror in Nord theme (Ctrl/Cmd+E).',
				},
			},
			{
				src: '/img/software/markdownly/04-esquema.png',
				alt: {
					es: 'Panel de esquema de títulos para navegar documentos largos en Markdownly',
					en: 'Document outline sidebar for navigating long Markdown files in Markdownly',
				},
				caption: {
					es: 'Esquema de títulos y búsqueda en toda la carpeta para recorrer especificaciones extensas.',
					en: 'Document outline and full-folder search to navigate large specs effortlessly.',
				},
			},
		],
		articleSlug: 'markdownly-trabajar-con-ia-sin-ide',
		published: true,
	},
	{
		slug: 'ceriusblack',
		name: 'Ceriusblack',
		version: '0.3.0',
		category: {
			es: 'Escritorio · Educación',
			en: 'Desktop · Education',
		},
		tagline: {
			es: 'Aplicación de escritorio para aprender lenguajes de programación viendo el código en acción.',
			en: 'Desktop app for learning programming languages by seeing the code in action.',
		},
		description: {
			es: 'Escribe código, mira su diagrama de flujo al instante y ejecuta o depura el programa en la misma ventana. Funciona sin internet, en español y en inglés.',
			en: 'Write code, see its flowchart instantly, and run or debug the program in the same window. It works offline, in Spanish and English.',
		},
		longDescription: {
			es: 'Ceriusblack es una aplicación de escritorio para aprender lenguajes de programación —hoy con soporte para C, C++, Java y Python—, construida con Rust y Tauri v2. Reúne en una sola ventana el explorador de archivos, el editor con sugerencias y errores en vivo, el diagrama de flujo, la consola y la terminal del sistema, además de un depurador real, un simulador paso a paso, un constructor por bloques y cursos integrados. Para ejecutar programas usa las herramientas instaladas de cada lenguaje (Clang, JDK o Python 3); el diagrama, el simulador, los bloques y los cursos funcionan sin ellas. Los instaladores aún no están firmados, por lo que Windows o macOS pueden mostrar una advertencia al abrirlos.',
			en: 'Ceriusblack is a desktop app for learning programming languages—currently supporting C, C++, Java, and Python—built with Rust and Tauri v2. It brings together a file explorer, an editor with live diagnostics and code suggestions, an instant flowchart, a console, and a system terminal in one window, plus a real debugger, a step-by-step simulator, a block builder, and built-in courses. Running programs uses each language’s installed toolchain (Clang, a JDK, or Python 3); the flowchart, simulator, blocks, and courses work without them. The installers are not signed yet, so Windows or macOS may show a warning when opening them.',
		},
		platforms: ['macOS', 'Windows', 'Linux'],
		techStack: ['Rust', 'Tauri v2', 'JavaScript', 'Clang', 'JDK', 'Python 3'],
		highlights: {
			es: [
				'Soporte multilenguaje (C17, C++20, Java y Python 3) con diagrama de flujo en vivo: al seleccionar un bloque se marcan sus líneas en el código.',
				'Editor completo sin extensiones: búsqueda y reemplazo, plegado, múltiples cursores, sugerencias, errores mientras escribes, ir a definición (F12), buscar usos y renombrar (F2).',
				'Proyectos de varios archivos con explorador integrado, argumentos y opciones de compilación, consola interactiva y terminal del sistema.',
				'Depurador real con puntos de interrupción, avance paso a paso, variables y memoria (F5 en macOS y Linux), más simulador paso a paso que avanza y retrocede sin compilar.',
				'Constructor por bloques que genera código en cualquiera de los lenguajes soportados, y vistas del programa (pseudocódigo, diagramas y llamadas) exportables a SVG, PNG y PDF.',
				'Sección Aprender integrada con cursos, ejemplos para abrir en el editor, desafíos, visualizador de algoritmos animados y glosario.',
			],
			en: [
				'Multi-language support (C17, C++20, Java, and Python 3) with a live flowchart: selecting a block highlights its lines in the code.',
				'Full editor with no extensions needed: search and replace, folding, multiple cursors, code suggestions, live compiler diagnostics, go to definition (F12), find uses, and rename (F2).',
				'Multi-file projects with a built-in explorer, arguments and compiler options, interactive console, and system terminal.',
				'Real debugger with breakpoints, stepping, variables, and memory (F5 on macOS and Linux), plus a step-by-step simulator that moves forwards and backwards without compiling.',
				'Block builder that generates code in any of the supported languages, and program views (pseudocode, diagrams, and call graphs) exportable to SVG, PNG, and PDF.',
				'Built-in Learn section with courses, starter examples, challenges, an animated algorithms visualizer, and a glossary.',
			],
		},
		repoUrl: 'https://github.com/facundouferer/Ceriusblack',
		releasesUrl: 'https://github.com/facundouferer/Ceriusblack/releases',
		icon: '/img/software/ceriusblack-icon.png',
		video: {
			youtubeId: 'zpNs0GGons4',
			title: {
				es: 'Demostración de Ceriusblack mostrando qué hace el código',
				en: 'Ceriusblack demo showing what the code does',
			},
			caption: {
				es: 'Recorrido en video mostrando qué hace el código en Ceriusblack.',
				en: 'Video walkthrough showing what the code does in Ceriusblack.',
			},
		},
		screenshots: [
			{
				src: '/img/software/ceriusblack/01-principal.png',
				alt: {
					es: 'Ventana principal de Ceriusblack con explorador de archivos, código, diagrama de flujo y consola',
					en: 'Ceriusblack main window with file explorer, code editor, flowchart, and console',
				},
				caption: {
					es: 'Ventana principal: explorador de archivos, código al centro, diagrama de flujo a la derecha y consola abajo.',
					en: 'Main window: file explorer, code in the center, flowchart on the right, and console below.',
				},
			},
			{
				src: '/img/software/ceriusblack/02-simulador.png',
				alt: {
					es: 'Simulador paso a paso con la línea actual, su bloque en el diagrama y la memoria a la vista',
					en: 'Step-by-step simulator with the current line, its flowchart block, and memory in view',
				},
				caption: {
					es: 'Paso a paso: la línea actual, su bloque en el diagrama y los punteros y variables en memoria.',
					en: 'Step by step: the current line, its flowchart block, and pointers and variables in memory.',
				},
			},
			{
				src: '/img/software/ceriusblack/03-bloques.png',
				alt: {
					es: 'Constructor por bloques con un bucle, una condición y el código generado',
					en: 'Block builder with a loop, a condition, and the generated code',
				},
				caption: {
					es: 'Constructor por bloques: arma la lógica visualmente y genera el código en distintos lenguajes.',
					en: 'Block builder: assemble logic visually and generate code across supported languages.',
				},
			},
			{
				src: '/img/software/ceriusblack/04-aprender.png',
				alt: {
					es: 'Sección Aprender de Ceriusblack con cursos, ejemplos, desafíos, algoritmos y glosario',
					en: 'Ceriusblack Learn section with courses, examples, challenges, algorithms, and glossary',
				},
				caption: {
					es: 'Aprender: cursos integrados con lecciones guiadas, ejemplos ejecutables, desafíos y progreso.',
					en: 'Learn: built-in courses with guided lessons, runnable examples, challenges, and progress tracking.',
				},
			},
			{
				src: '/img/software/ceriusblack/05-algoritmos.png',
				alt: {
					es: 'Visualizador de algoritmos animados en Ceriusblack con complejidad temporal y código en vivo',
					en: 'Animated algorithms visualizer in Ceriusblack with time complexity and live source code',
				},
				caption: {
					es: 'Algoritmos animados: visualización paso a paso con datos propios, complejidad y código sincronizado.',
					en: 'Animated algorithms: step-by-step visualization with custom inputs, complexity metrics, and synced code.',
				},
			},
			{
				src: '/img/software/ceriusblack/06-python.png',
				alt: {
					es: 'Editor de Ceriusblack trabajando en Python 3 junto al panel de diagrama de flujo y consola',
					en: 'Ceriusblack editor working in Python 3 alongside the flowchart panel and console',
				},
				caption: {
					es: 'Entorno multilenguaje: cambia entre C, C++, Java y Python 3 desde la misma ventana.',
					en: 'Multi-language workspace: switch between C, C++, Java, and Python 3 in the same window.',
				},
			},
		],
		published: true,
	},
] as const;

export function getPublishedSoftware(): readonly SoftwareProduct[] {
	return SOFTWARE_CATALOG.filter((item) => item.published);
}

export function getSoftwareBySlug(slug: string): SoftwareProduct | undefined {
	return SOFTWARE_CATALOG.find((item) => item.published && item.slug === slug);
}
