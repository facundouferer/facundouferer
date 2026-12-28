/**
 * Minimal, dependency-free syntax highlighter for the step-by-step animation
 * terminal panels. It emits `<span class="tok-*">` fragments whose colors are
 * mapped to Organic tokens by the player stylesheet, so the terminal stays on
 * the design-system palette instead of a third-party Shiki theme.
 *
 * Supported languages: `java`, `c` (C23), `python`, `sql`, `typescript`, `csharp`, `cpp`,
 * `bash` and `text` (escaped only). The output is
 * one HTML string per source line so a panel can emphasize individual lines.
 */

export type CodeLanguage = 'java' | 'c' | 'python' | 'sql' | 'typescript' | 'csharp' | 'cpp' | 'bash' | 'text';

export type TokenClass =
	| 'kw'
	| 'type'
	| 'fn'
	| 'str'
	| 'num'
	| 'cmt'
	| 'ann'
	| 'punct'
	| 'op'
	| 'cmd'
	| 'flag'
	| 'var'
	| 'plain';

interface Token {
	cls: TokenClass;
	text: string;
}

const JAVA_KEYWORDS = new Set([
	'abstract',
	'assert',
	'boolean',
	'break',
	'byte',
	'case',
	'catch',
	'char',
	'class',
	'const',
	'continue',
	'default',
	'do',
	'double',
	'else',
	'enum',
	'extends',
	'final',
	'finally',
	'float',
	'for',
	'goto',
	'if',
	'implements',
	'import',
	'instanceof',
	'int',
	'interface',
	'long',
	'native',
	'new',
	'package',
	'private',
	'protected',
	'public',
	'record',
	'return',
	'short',
	'static',
	'strictfp',
	'super',
	'switch',
	'synchronized',
	'this',
	'throw',
	'throws',
	'transient',
	'try',
	'var',
	'void',
	'volatile',
	'while',
	'yield',
	'true',
	'false',
	'null',
]);

const JAVA_PATTERN =
	/(\/\/[^\n]*)|(\/\*[\s\S]*?\*\/)|("(?:[^"\\\n]|\\.)*")|('(?:[^'\\\n]|\\.)*')|(@[A-Za-z_]\w*)|(\b\d[\d_]*(?:\.\d+)?[fFdDlL]?\b)|([A-Za-z_$][\w$]*)|([{}()[\];,.])|([+\-*/%=<>!&|?:^~]+)|(\n)|([^\S\n]+)|(.)/g;

// C23 keywords (including the C23 spellings bool/true/false/nullptr/constexpr/
// typeof and the older _Underscore forms).
const C_KEYWORDS = new Set([
	'alignas', 'alignof', 'auto', 'bool', 'break', 'case', 'char', 'const', 'constexpr', 'continue',
	'default', 'do', 'double', 'else', 'enum', 'extern', 'false', 'float', 'for', 'goto', 'if',
	'inline', 'int', 'long', 'nullptr', 'register', 'restrict', 'return', 'short', 'signed',
	'sizeof', 'static', 'static_assert', 'struct', 'switch', 'thread_local', 'true', 'typedef',
	'typeof', 'typeof_unqual', 'union', 'unsigned', 'void', 'volatile', 'while', '_Alignas',
	'_Alignof', '_Atomic', '_BitInt', '_Bool', '_Complex', '_Generic', '_Noreturn',
	'_Static_assert', '_Thread_local', 'NULL',
]);

// Standard typedef names that read as types (size_t, int32_t, FILE, ...).
const C_TYPE = /^(?:[a-z_][a-z0-9_]*_t|FILE|va_list|jmp_buf)$/;

const C_PATTERN =
	/(^[ \t]*#[ \t]*[A-Za-z]+)|((?<=#[ \t]*include[ \t]*)<[^>\n]+>)|(\/\/[^\n]*)|(\/\*[\s\S]*?\*\/)|("(?:[^"\\\n]|\\.)*")|('(?:[^'\\\n]|\\.)*')|(\b(?:0[xX][\da-fA-F']+|\d[\d']*(?:\.\d+)?(?:[eE][+-]?\d+)?)[uUlLfF]*\b)|([A-Za-z_]\w*)|([{}()[\];,.])|(->|[+\-*/%=<>!&|?:^~]+)|(\n)|([^\S\n]+)|(.)/gm;

const BASH_PATTERN =
	/(#[^\n]*)|("(?:[^"\\\n]|\\.)*"|'[^'\n]*')|(\$\{[^}\n]*\}|\$\w+)|(--?[A-Za-z][\w-]*)|([A-Za-z_][\w./:-]*)|(\n)|([^\S\n]+)|(&&|\|\||[|;<>])|(.)/g;

export function escapeHtml(value: string): string {
	return value
		.replaceAll('&', '&amp;')
		.replaceAll('<', '&lt;')
		.replaceAll('>', '&gt;')
		.replaceAll('"', '&quot;')
		.replaceAll("'", '&#39;');
}

function nextNonSpace(source: string, from: number): string {
	let index = from;
	while (index < source.length && (source[index] === ' ' || source[index] === '\t')) index += 1;
	return source[index] ?? '';
}

function tokenizeJava(source: string): Token[] {
	const tokens: Token[] = [];
	JAVA_PATTERN.lastIndex = 0;
	let match: RegExpExecArray | null;
	while ((match = JAVA_PATTERN.exec(source)) !== null) {
		const [text, lineCmt, blockCmt, str, chr, ann, num, ident, punct, op, newline] = match;
		if (text === '') {
			JAVA_PATTERN.lastIndex += 1;
			continue;
		}
		if (lineCmt || blockCmt) tokens.push({ cls: 'cmt', text });
		else if (str || chr) tokens.push({ cls: 'str', text });
		else if (ann) tokens.push({ cls: 'ann', text });
		else if (num) tokens.push({ cls: 'num', text });
		else if (ident) {
			if (JAVA_KEYWORDS.has(text)) tokens.push({ cls: 'kw', text });
			else if (nextNonSpace(source, match.index + text.length) === '(') tokens.push({ cls: 'fn', text });
			else if (/^[A-Z]/.test(text)) tokens.push({ cls: 'type', text });
			else tokens.push({ cls: 'plain', text });
		} else if (punct) tokens.push({ cls: 'punct', text });
		else if (op) tokens.push({ cls: 'op', text });
		else if (newline) tokens.push({ cls: 'plain', text });
		else tokens.push({ cls: 'plain', text });
	}
	return tokens;
}

function tokenizeC(source: string): Token[] {
	const tokens: Token[] = [];
	C_PATTERN.lastIndex = 0;
	let match: RegExpExecArray | null;
	while ((match = C_PATTERN.exec(source)) !== null) {
		const [text, directive, header, lineCmt, blockCmt, str, chr, num, ident, punct, op] = match;
		if (text === '') {
			C_PATTERN.lastIndex += 1;
			continue;
		}
		if (directive) {
			const indent = directive.match(/^[ \t]*/)?.[0] ?? '';
			if (indent) tokens.push({ cls: 'plain', text: indent });
			tokens.push({ cls: 'ann', text: directive.slice(indent.length) });
		} else if (lineCmt || blockCmt) tokens.push({ cls: 'cmt', text });
		else if (header || str || chr) tokens.push({ cls: 'str', text });
		else if (num) tokens.push({ cls: 'num', text });
		else if (ident) {
			if (C_KEYWORDS.has(text)) tokens.push({ cls: 'kw', text });
			else if (nextNonSpace(source, match.index + text.length) === '(') tokens.push({ cls: 'fn', text });
			else if (C_TYPE.test(text)) tokens.push({ cls: 'type', text });
			else tokens.push({ cls: 'plain', text });
		} else if (punct) tokens.push({ cls: 'punct', text });
		else if (op) tokens.push({ cls: 'op', text });
		else tokens.push({ cls: 'plain', text });
	}
	return tokens;
}

function tokenizeBash(source: string): Token[] {
	const tokens: Token[] = [];
	let expectCommand = true;
	BASH_PATTERN.lastIndex = 0;
	let match: RegExpExecArray | null;
	while ((match = BASH_PATTERN.exec(source)) !== null) {
		const [text, cmt, str, variable, flag, word, newline, space, separator] = match;
		if (text === '') {
			BASH_PATTERN.lastIndex += 1;
			continue;
		}
		if (cmt) tokens.push({ cls: 'cmt', text });
		else if (str) {
			tokens.push({ cls: 'str', text });
			expectCommand = false;
		} else if (variable) {
			tokens.push({ cls: 'var', text });
			expectCommand = false;
		} else if (flag) {
			tokens.push({ cls: 'flag', text });
			expectCommand = false;
		} else if (word) {
			tokens.push({ cls: expectCommand ? 'cmd' : 'plain', text });
			expectCommand = false;
		} else if (newline) {
			tokens.push({ cls: 'plain', text });
			expectCommand = true;
		} else if (space) tokens.push({ cls: 'plain', text });
		else if (separator) {
			tokens.push({ cls: 'op', text });
			expectCommand = true;
		} else tokens.push({ cls: 'plain', text });
	}
	return tokens;
}

/** What tells one language from another for the shared tokenizer below. */
interface Grammar {
	/** Alternatives, tried in order; each source is wrapped in its own group. */
	comment: RegExp;
	string: RegExp;
	/** Decorators, attributes and preprocessor directives. */
	annotation?: RegExp;
	keywords: Set<string>;
	/** Type names that do not start with a capital letter. */
	types?: Set<string>;
	ignoreCase?: boolean;
}

const words = (list: string) => new Set(list.split(/\s+/).filter(Boolean));

const GRAMMARS: Record<'python' | 'sql' | 'typescript' | 'csharp' | 'cpp', Grammar> = {
	python: {
		comment: /#[^\n]*/,
		string: /[rbfuRBFU]{0,2}(?:"""[\s\S]*?"""|'''[\s\S]*?'''|"(?:[^"\\\n]|\\.)*"|'(?:[^'\\\n]|\\.)*')/,
		annotation: /@[A-Za-z_][\w.]*/,
		keywords: words(`False None True and as assert async await break case class continue def del elif else except
			finally for from global if import in is lambda match nonlocal not or pass raise return try while with yield self`),
		types: words('int float str bool list dict set tuple bytes object'),
	},
	sql: {
		comment: /--[^\n]*|\/\*[\s\S]*?\*\//,
		string: /'(?:[^']|'')*'/,
		keywords: words(`add all alter and as asc avg begin between by case cast check coalesce column commit constraint count create
			cross current default delete desc distinct drop else end except exists explain foreign from full grant group having if in
			index inner insert intersect into is join key left like limit max min not null offset on or order outer over partition
			plan pragma primary query recursive references release replace restrict revoke right rollback row_number rank dense_rank
			savepoint select set sum table then to transaction trigger union unique update using values view when where window with
			cascade rows range preceding following unbounded row autoincrement strict returning conflict do nothing`),
		types: words('integer int text real numeric decimal date boolean blob varchar char timestamp'),
		ignoreCase: true,
	},
	typescript: {
		comment: /\/\/[^\n]*|\/\*[\s\S]*?\*\//,
		string: /`(?:[^`\\]|\\.)*`|"(?:[^"\\\n]|\\.)*"|'(?:[^'\\\n]|\\.)*'/,
		annotation: /@[A-Za-z_]\w*/,
		keywords: words(`abstract as asserts async await break case catch class const continue declare default delete do else enum
			export extends false finally for from function get if implements import in infer instanceof interface is keyof let new
			null of private protected public readonly return satisfies set static super switch this throw true try type typeof
			undefined var void while yield`),
		types: words('string number boolean unknown any never bigint symbol object'),
	},
	csharp: {
		comment: /\/\/[^\n]*|\/\*[\s\S]*?\*\//,
		string: /[$@]{0,2}(?:"""[\s\S]*?"""|"(?:[^"\\\n]|\\.)*")|'(?:[^'\\\n]|\\.)*'/,
		keywords: words(`abstract and as async await base break case catch class const continue default do else enum event false
			finally for foreach get global if implicit in init interface internal is lock namespace new not null operator or out
			override params private protected public readonly record ref required return sealed set static struct super switch this
			throw true try typeof using var virtual void when where while with yield`),
		types: words('int long short byte double float decimal bool char string object dynamic uint ulong'),
	},
	cpp: {
		comment: /\/\/[^\n]*|\/\*[\s\S]*?\*\//,
		string: /(?<=#[ \t]*include[ \t]*)<[^>\n]+>|"(?:[^"\\\n]|\\.)*"|'(?:[^'\\\n]|\\.)*'/,
		annotation: /#[ \t]*[A-Za-z]+/,
		keywords: words(`alignas auto break case catch class concept const consteval constexpr continue decltype default delete do
			else enum explicit export extern false final for friend if inline mutable namespace new noexcept nullptr operator
			override private protected public requires return sizeof static static_assert struct switch template this throw true try
			typedef typename union using virtual void while`),
		types: words('int long short double float bool char unsigned signed string vector map set size_t unique_ptr shared_ptr weak_ptr'),
	},
};

const compiled = new Map<Grammar, RegExp>();

function patternOf(grammar: Grammar): RegExp {
	const known = compiled.get(grammar);
	if (known) return known;
	const groups = [
		grammar.comment.source,
		grammar.string.source,
		grammar.annotation?.source ?? '(?!)',
		String.raw`\b\d[\d_']*(?:\.\d+)?(?:[eE][+-]?\d+)?[a-zA-Z]{0,3}\b`,
		String.raw`[\p{L}_$][\p{L}\p{N}_$]*`,
		String.raw`[{}()[\];,.:]`,
		String.raw`[+\-*/%=<>!&|?^~]+`,
		String.raw`\s+|.`,
	];
	const pattern = new RegExp(groups.map((source) => `(${source})`).join('|'), 'gu');
	compiled.set(grammar, pattern);
	return pattern;
}

function tokenizeWith(grammar: Grammar, source: string): Token[] {
	const tokens: Token[] = [];
	for (const match of source.matchAll(patternOf(grammar))) {
		const [text, comment, str, annotation, num, ident, punct, op] = match;
		const name = grammar.ignoreCase ? text.toLowerCase() : text;
		if (comment) tokens.push({ cls: 'cmt', text });
		else if (str) tokens.push({ cls: 'str', text });
		else if (annotation) tokens.push({ cls: 'ann', text });
		else if (num) tokens.push({ cls: 'num', text });
		else if (ident) {
			if (grammar.keywords.has(name)) tokens.push({ cls: 'kw', text });
			else if (grammar.types?.has(name)) tokens.push({ cls: 'type', text });
			else if (nextNonSpace(source, match.index + text.length) === '(') tokens.push({ cls: 'fn', text });
			else if (!grammar.ignoreCase && /^\p{Lu}/u.test(text)) tokens.push({ cls: 'type', text });
			else tokens.push({ cls: 'plain', text });
		} else if (punct) tokens.push({ cls: 'punct', text });
		else if (op) tokens.push({ cls: 'op', text });
		else tokens.push({ cls: 'plain', text });
	}
	return tokens;
}

function tokenize(source: string, language: Exclude<CodeLanguage, 'text'>): Token[] {
	if (language === 'java') return tokenizeJava(source);
	if (language === 'c') return tokenizeC(source);
	if (language === 'bash') return tokenizeBash(source);
	return tokenizeWith(GRAMMARS[language], source);
}

function renderToken(token: Token): string {
	const escaped = escapeHtml(token.text);
	return token.cls === 'plain' ? escaped : `<span class="tok-${token.cls}">${escaped}</span>`;
}

/**
 * Highlights `source` and returns one HTML fragment per line. Tokens that span
 * several lines (block comments) are split so every line stays self-contained.
 */
export function highlightCode(source: string, language: CodeLanguage): string[] {
	if (language === 'text') {
		return source.split('\n').map((line) => escapeHtml(line));
	}

	const tokens = tokenize(source, language);
	const lines: string[] = [''];

	for (const token of tokens) {
		const pieces = token.text.split('\n');
		pieces.forEach((piece, index) => {
			if (index > 0) lines.push('');
			if (piece.length > 0) {
				lines[lines.length - 1] += renderToken({ cls: token.cls, text: piece });
			}
		});
	}

	return lines;
}

/** Convenience wrapper for a single line (e.g. one shell command). */
export function highlightLine(line: string, language: CodeLanguage): string {
	return highlightCode(line, language)[0] ?? '';
}
