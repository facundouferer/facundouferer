import type { Locale } from '../i18n/utils';

export type LocalizedText = Record<Locale, string>;
export type LocalizedList = Record<Locale, readonly string[]>;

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
		articleSlug: 'markdownly-trabajar-con-ia-sin-ide',
		published: true,
	},
] as const;

export function getPublishedSoftware(): readonly SoftwareProduct[] {
	return SOFTWARE_CATALOG.filter((item) => item.published);
}

export function getSoftwareBySlug(slug: string): SoftwareProduct | undefined {
	return SOFTWARE_CATALOG.find((item) => item.published && item.slug === slug);
}
