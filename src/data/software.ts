import type { Locale } from '../i18n/utils';

export type LocalizedText = Record<Locale, string>;
export type LocalizedList = Record<Locale, readonly string[]>;

export interface SoftwareScreenshot {
	readonly src: string;
	readonly alt: LocalizedText;
	readonly caption: LocalizedText;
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
		version: '0.1.0',
		category: {
			es: 'Escritorio · Educación',
			en: 'Desktop · Education',
		},
		tagline: {
			es: 'Aplicación de escritorio para aprender C y C++ viendo el código en acción.',
			en: 'Desktop app for learning C and C++ by seeing the code in action.',
		},
		description: {
			es: 'Escribe código, mira su diagrama de flujo al instante y ejecuta el programa en la misma ventana. Funciona sin internet, en español y en inglés.',
			en: 'Write code, see its flowchart instantly, and run the program in the same window. It works offline, in Spanish and English.',
		},
		longDescription: {
			es: 'Ceriusblack es una aplicación de escritorio para aprender C y C++, construida con Rust y Tauri v2. Reúne el editor, el diagrama de flujo del programa y la consola en una sola ventana, y suma un simulador que avanza y retrocede paso a paso, un constructor por bloques y un curso integrado. Para ejecutar programas necesita Clang; el diagrama, el simulador, los bloques y el curso funcionan sin él. Los instaladores de esta primera versión no están firmados, por lo que Windows o macOS pueden mostrar una advertencia al abrirlos.',
			en: 'Ceriusblack is a desktop app for learning C and C++, built with Rust and Tauri v2. It brings the editor, the program flowchart, and the console together in one window, and adds a simulator that steps forwards and backwards, a block builder, and a built-in course. Running programs requires Clang; the flowchart, simulator, blocks, and course work without it. The installers of this first version are not signed, so Windows or macOS may show a warning when opening them.',
		},
		platforms: ['macOS', 'Windows', 'Linux'],
		techStack: ['Rust', 'Tauri v2', 'JavaScript', 'Clang'],
		highlights: {
			es: [
				'Diagrama de flujo que se genera a partir del código: al seleccionar un bloque se marcan sus líneas.',
				'Ejecución real de programas en C17 y C++20 con Clang, con entrada de datos desde la misma ventana.',
				'Simulador paso a paso que avanza y retrocede, con las variables y la memoria a la vista.',
				'Constructor por bloques que genera el código en C o C++.',
				'Vistas del programa en pseudocódigo, diagramas y llamadas, con exportación a SVG, PNG y PDF.',
				'Curso integrado de 14 lecciones, con desafíos, algoritmos animados y glosario.',
			],
			en: [
				'Flowchart generated from the code: selecting a block highlights its lines.',
				'Real execution of C17 and C++20 programs with Clang, with data input in the same window.',
				'Step-by-step simulator that moves forwards and backwards, with variables and memory in view.',
				'Block builder that generates the C or C++ code.',
				'Program views as pseudocode, diagrams, and calls, with export to SVG, PNG, and PDF.',
				'Built-in course with 14 lessons, challenges, animated algorithms, and a glossary.',
			],
		},
		repoUrl: 'https://github.com/facundouferer/Ceriusblack',
		releasesUrl: 'https://github.com/facundouferer/Ceriusblack/releases',
		icon: '/img/software/ceriusblack-icon.png',
		screenshots: [
			{
				src: '/img/software/ceriusblack/01-principal.png',
				alt: {
					es: 'Ventana principal de Ceriusblack con código en C, su diagrama de flujo y la consola',
					en: 'Ceriusblack main window with C code, its flowchart, and the console',
				},
				caption: {
					es: 'Ventana principal: el código a la izquierda, su diagrama de flujo a la derecha y la consola abajo.',
					en: 'Main window: the code on the left, its flowchart on the right, and the console below.',
				},
			},
			{
				src: '/img/software/ceriusblack/02-simulador.png',
				alt: {
					es: 'Simulador paso a paso con la línea actual, su bloque en el diagrama y los punteros en la memoria',
					en: 'Step-by-step simulator with the current line, its flowchart block, and pointers in memory',
				},
				caption: {
					es: 'Paso a paso: la línea actual, su bloque en el diagrama y los punteros en la memoria.',
					en: 'Step by step: the current line, its flowchart block, and the pointers in memory.',
				},
			},
			{
				src: '/img/software/ceriusblack/03-bloques.png',
				alt: {
					es: 'Constructor por bloques con un bucle, una condición y el código C generado',
					en: 'Block builder with a loop, a condition, and the generated C code',
				},
				caption: {
					es: 'Constructor por bloques: un bucle con una condición y el código C generado.',
					en: 'Block builder: a loop with a condition and the generated C code.',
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
