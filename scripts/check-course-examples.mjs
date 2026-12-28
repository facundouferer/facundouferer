#!/usr/bin/env node
// Runs the code examples shown in the Python, SQL, TypeScript, C# and C++
// courses, so the lessons only show code (and output) that was tested.
//
// Checked blocks, by course: every ```python, ```sql, ```typescript and
// ```csharp fence, and every ```cpp fence that defines `main`. Each block runs
// on its own, except SQL: the blocks of a lesson share one database, in order.
// When the block is followed by a ```text fence introduced by a line "Salida:"
// / "Output:" (or "Resultado:" / "Result:"), stdout must equal that fence.
//
// Markers, on the line before the fence:
//   <!-- check: skip -->            wrong on purpose, a fragment or multi-file
//   <!-- check: compile -->         compiled, not run (not for SQL)
//   <!-- check: stdin "Ana\n20" --> run with this JSON string as stdin
//
// Usage: node scripts/check-course-examples.mjs <course> [file.md ...]
// Exit code 1 on any failure, 2 when the toolchain is missing.

import { spawn, spawnSync } from 'node:child_process';
import { mkdirSync, mkdtempSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { availableParallelism, tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const TSC = resolve('node_modules/typescript/bin/tsc');
const CPP_FLAGS = ['-std=c++20', '-Wall', '-Wextra', '-Wpedantic', '-Werror'];
const MARKER = /^<!-- check: (skip|compile|stdin (".*")) -->$/;
const OUTPUT_LABEL = /^\**(Salida|Output|Resultado|Result):?\**:?$/;

const firstCommand = (names, args = ['--version']) =>
	names.find((name) => spawnSync(name, args, { stdio: 'ignore' }).status === 0) ?? null;

export function run(command, args, { input = '', ...options } = {}) {
	return new Promise((done) => {
		const child = spawn(command, args, { timeout: 120_000, ...options });
		let stdout = '';
		let stderr = '';
		child.stdout.on('data', (chunk) => (stdout += chunk));
		child.stderr.on('data', (chunk) => (stderr += chunk));
		child.stdin.on('error', () => {});
		child.on('error', (error) => done({ status: 1, stdout, stderr: String(error) }));
		child.on('close', (status) => done({ status, stdout, stderr }));
		child.stdin.end(input);
	});
}

export const COURSES = {
	python: {
		fence: 'python',
		tool: () => firstCommand(['python3', 'python']),
		run: async (block, dir, tool) => {
			writeFileSync(join(dir, 'main.py'), `${block.code}\n`);
			return block.compile
				? run(tool, ['-m', 'py_compile', 'main.py'], { cwd: dir })
				: run(tool, ['main.py'], { cwd: dir, input: block.stdin });
		},
	},
	sql: {
		fence: 'sql',
		sequential: true,
		// Column alignment and rule width depend on the sqlite3 version.
		normalize: (text) => text.replace(/[ \t]+/g, ' ').replace(/-{2,}/g, '--').replace(/^ /gm, ''),
		tool: () => firstCommand(['sqlite3']),
		run: (block, dir, tool) =>
			run(tool, ['-batch', '-bail', '-header', '-column', '-nullvalue', 'NULL', join(dir, 'course.db')], { input: `PRAGMA foreign_keys = ON;\n${block.code}\n` }),
	},
	typescript: {
		fence: 'typescript',
		tool: () => (spawnSync('node', [TSC, '--version'], { stdio: 'ignore' }).status === 0 ? 'node' : null),
		// One compiler run for all the blocks: starting tsc per block takes minutes.
		// Returns the type errors by block directory.
		prepare: async (entries, root) => {
			writeFileSync(join(root, 'package.json'), '{"type":"module"}');
			for (const { block, dir } of entries) {
				mkdirSync(dir, { recursive: true });
				writeFileSync(join(dir, 'main.ts'), `${block.code}\n`);
			}
			const compilerOptions = { noEmit: true, strict: true, noUncheckedIndexedAccess: true, erasableSyntaxOnly: true, moduleDetection: 'force', target: 'es2024', lib: ['es2024', 'dom', 'dom.iterable'], module: 'nodenext', types: [] };
			writeFileSync(join(root, 'tsconfig.json'), JSON.stringify({ compilerOptions, include: ['*/main.ts'] }));
			const { status, stdout, stderr } = await run('node', [TSC, '--pretty', 'false'], { cwd: root });
			const errors = new Map();
			let current = null;
			for (const line of stdout.split('\n')) {
				current = line.match(/^([^/\s]+)\/main\.ts\(/)?.[1] ?? (/^\s/.test(line) ? current : null);
				if (current) errors.set(join(root, current), `${errors.get(join(root, current)) ?? ''}${line}\n`);
			}
			if (status !== 0 && errors.size === 0) throw new Error(`tsc failed:\n${stdout}${stderr}`);
			return errors;
		},
		run: (block, dir, _tool, errors) => {
			if (errors.has(dir)) return { status: 1, stdout: errors.get(dir), stderr: '' };
			if (block.compile) return { status: 0, stdout: '', stderr: '' };
			return run('node', ['--no-warnings', 'main.ts'], { cwd: dir, input: block.stdin });
		},
	},
	csharp: {
		fence: 'csharp',
		tool: () => firstCommand(['dotnet']),
		run: async (block, dir, tool) => {
			writeFileSync(join(dir, 'main.cs'), `${block.code}\n`);
			const env = { ...process.env, DOTNET_CLI_TELEMETRY_OPTOUT: '1', DOTNET_NOLOGO: '1', DOTNET_SYSTEM_GLOBALIZATION_INVARIANT: '1' };
			const result = await run(tool, [block.compile ? 'build' : 'run', 'main.cs'], { cwd: dir, env, input: block.stdin });
			// A block with only type declarations has no entry point: check it as a library.
			if (!/CS5001/.test(result.stdout + result.stderr)) return result;
			writeFileSync(join(dir, 'main.cs'), `#:property OutputType=Library\n${block.code}\n`);
			return run(tool, ['build', 'main.cs'], { cwd: dir, env });
		},
	},
	cpp: {
		fence: 'cpp',
		wants: (code) => /\bmain\s*\(/.test(code) && !/^\s*#\s*include\s*"/m.test(code),
		// Some installations have a compiler without its standard library headers.
		tool: () =>
			[process.env.CXX, 'c++', 'clang++', 'g++', 'g++-16', 'g++-15', 'g++-14']
				.filter(Boolean)
				.find((cc) => spawnSync(cc, ['-std=c++20', '-fsyntax-only', '-x', 'c++', '-'], { input: '#include <format>\n#include <iostream>\n' }).status === 0) ?? null,
		run: async (block, dir, tool) => {
			writeFileSync(join(dir, 'main.cpp'), `${block.code}\n`);
			const built = await run(tool, [...CPP_FLAGS, 'main.cpp', '-o', 'main', '-pthread'], { cwd: dir });
			return built.status !== 0 || block.compile ? built : run('./main', [], { cwd: dir, input: block.stdin });
		},
	},
};

/** Extracts the checkable blocks of a Markdown document. */
export function extractBlocks(markdown, { fence, wants = () => true }) {
	const lines = markdown.split('\n');
	const blocks = [];
	const closing = (from) => {
		let end = from;
		while (end < lines.length && !/^```\s*$/.test(lines[end])) end++;
		return end;
	};
	const nextText = (from) => {
		let at = from;
		while (at < lines.length && lines[at].trim() === '') at++;
		return at;
	};
	for (let i = 0; i < lines.length; i++) {
		if (!/^```\S/.test(lines[i])) continue;
		const end = closing(i + 1);
		const code = lines.slice(i + 1, end).join('\n');
		if (lines[i].trim() === `\`\`\`${fence}` && wants(code)) {
			let previous = i - 1;
			while (previous >= 0 && lines[previous].trim() === '') previous--;
			const marker = previous >= 0 ? lines[previous].trim().match(MARKER) : null;
			const block = { line: i + 1, code, skip: marker?.[1] === 'skip', compile: marker?.[1] === 'compile', stdin: marker?.[2] ? JSON.parse(marker[2]) : '', expected: null };
			const label = nextText(end + 1);
			if (OUTPUT_LABEL.test(lines[label]?.trim() ?? '')) {
				const text = nextText(label + 1);
				if (lines[text]?.trim() === '```text') block.expected = lines.slice(text + 1, closing(text + 1)).join('\n');
			}
			blocks.push(block);
		}
		i = end;
	}
	return blocks;
}

const normalize = (text) => text.replace(/\r/g, '').split('\n').map((line) => line.trimEnd()).join('\n').trim();

export function courseFiles(course) {
	const dir = `src/content/courses/${course}`;
	return readdirSync(dir).filter((name) => /\.(es|en)\.md$/.test(name)).sort().map((name) => join(dir, name));
}

/** Runs every block of the given lessons; returns how many ran and the failures. */
export async function checkFiles(course, files) {
	const config = COURSES[course];
	const tool = config.tool();
	const root = mkdtempSync(join(tmpdir(), `${course}-check-`));
	const failures = [];
	const comparable = (text) => normalize((config.normalize ?? String)(text));
	let checked = 0;
	const checkBlock = async (file, block, dir) => {
		mkdirSync(dir, { recursive: true });
		checked++;
		const result = await config.run(block, dir, tool, prepared);
		if (result.status !== 0) {
			failures.push({ file, line: block.line, output: `${result.stdout}\n${result.stderr}`.trim() });
		} else if (!block.compile && block.expected !== null && comparable(result.stdout) !== comparable(block.expected)) {
			failures.push({ file, line: block.line, output: `Output differs. Actual:\n${result.stdout}` });
		}
	};
	const jobs = [];
	const entries = [];
	let prepared;
	files.forEach((file, index) => {
		const blocks = extractBlocks(readFileSync(file, 'utf8'), config).filter((block) => !block.skip);
		if (config.sequential) {
			jobs.push(async () => {
				for (const block of blocks) await checkBlock(file, block, join(root, `f${index}`));
			});
		} else {
			for (const block of blocks) {
				const dir = join(root, `f${index}-${block.line}`);
				entries.push({ block, dir });
				jobs.push(() => checkBlock(file, block, dir));
			}
		}
	});
	try {
		prepared = await config.prepare?.(entries, root);
		const worker = async () => {
			for (let job = jobs.shift(); job; job = jobs.shift()) await job();
		};
		await Promise.all(Array.from({ length: Math.max(2, Math.floor(availableParallelism() / 2)) }, worker));
	} finally {
		rmSync(root, { recursive: true, force: true });
	}
	failures.sort((a, b) => a.file.localeCompare(b.file) || a.line - b.line);
	return { checked, failures };
}

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
	const [course, ...args] = process.argv.slice(2);
	if (!COURSES[course]) {
		console.error(`Usage: node scripts/check-course-examples.mjs <${Object.keys(COURSES).join('|')}> [file.md ...]`);
		process.exit(1);
	}
	if (!COURSES[course].tool()) {
		console.error(`No toolchain found for ${course}.`);
		process.exit(2);
	}
	const { checked, failures } = await checkFiles(course, args.length ? args : courseFiles(course));
	for (const failure of failures) console.error(`\n✖ ${failure.file}:${failure.line}\n${failure.output}`);
	console.log(`${course}: ${checked} examples checked, ${failures.length} failed.`);
	process.exit(failures.length ? 1 : 0);
}
