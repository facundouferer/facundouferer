#!/usr/bin/env node
// Runs the code shown in the quiz and trivia questions of the Python, SQL,
// TypeScript, C# and C++ courses, so every keyed answer was tested.
//
// Each question with `code` in the course language carries a check comment
// (`# ...` in quiz YAML, `// ...` in trivia TypeScript) after the question id:
//   check: output "3\n4"   stdout equals this JSON string; in a single-choice
//                          question every line must be in the correct option
//   check: prints "3\n4"   the same, for questions that do not ask for the output
//   check: error "text"    must fail (compiler or runtime), mentioning the text
//   check: run             must run without errors
//   check: compile         must compile (declarations, no entry point)
//   check: skip "reason"   cannot be run; the reason is mandatory
// Optional, in the same question:
//   check-setup: "..."     code placed before the snippet (SQL tables, #include)
//   check-stdin: "..."     standard input
//
// SQL runs on an empty in-memory database with foreign keys on and prints rows
// as `a|b`, with NULL spelled out. A C++ snippet without `main` is wrapped in
// one, with the usual headers.
//
// Usage: node scripts/check-question-code.mjs <course> [text in the file path ...]
// Exit code 1 on any failure, 2 when the toolchain is missing.

import { spawnSync } from 'node:child_process';
import { existsSync, mkdirSync, mkdtempSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { availableParallelism, tmpdir } from 'node:os';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import yaml from 'js-yaml';
import { COURSES, run } from './check-course-examples.mjs';

const CPP_HEADERS = ['algorithm', 'array', 'cstddef', 'filesystem', 'format', 'fstream', 'functional', 'iostream', 'map', 'memory', 'numeric', 'optional', 'ranges', 'set', 'sstream', 'stdexcept', 'string', 'string_view', 'unordered_map', 'utility', 'vector'];
const CHECK = /^\s*(?:#|\/\/)\s*check: (?:(run|compile)|(output|prints|error|skip) ("(?:[^"\\]|\\.)*"))\s*$/m;
const extra = (source, name) => {
	const match = source.match(new RegExp(`^\\s*(?:#|//)\\s*check-${name}: ("(?:[^"\\\\]|\\\\.)*")\\s*$`, 'm'));
	return match ? JSON.parse(match[1]) : '';
};

/** Splits a file in one piece of source per question id (comments go after the id). */
function sourceByQuestion(text) {
	const starts = [...text.matchAll(/^(?:    |\t\t)id: '([^']+)'/gm)];
	return new Map(starts.map((match, index) => [match[1], text.slice(match.index, starts[index + 1]?.index)]));
}

/** Every question of a course: quizzes in both locales, then the trivia bank. */
export async function courseQuestions(course) {
	const questions = [];
	const add = (file, source, list) => {
		const sources = sourceByQuestion(source);
		for (const question of list) questions.push({ file, question, source: sources.get(question.id) ?? '' });
	};
	const quizzes = `src/content/activities/${course}`;
	if (existsSync(quizzes)) {
		for (const name of readdirSync(quizzes, { recursive: true }).filter((name) => name.endsWith('.md')).sort()) {
			const file = join(quizzes, name);
			const source = readFileSync(file, 'utf8');
			const data = yaml.load(source.split(/^---$/m)[1]);
			if (data.kind === 'quiz') add(file, source, data.questions);
		}
	}
	const trivia = `src/data/trivia/${course}`;
	if (existsSync(trivia)) {
		for (const name of readdirSync(trivia).filter((name) => name.endsWith('.ts')).sort()) {
			const file = join(trivia, name);
			const { questions: list } = await import(pathToFileURL(resolve(file)).href);
			add(file, readFileSync(file, 'utf8'), list);
		}
	}
	return questions;
}

function parseCheck(source) {
	const match = source.match(CHECK);
	if (!match) return null;
	return { kind: match[1] ?? match[2], text: match[3] ? JSON.parse(match[3]) : '', setup: extra(source, 'setup'), stdin: extra(source, 'stdin') };
}

/** Compiles with the SDK compiler directly: a project build per snippet takes seconds. */
export function csharpRunner() {
	const sdk = spawnSync('dotnet', ['--list-sdks'], { encoding: 'utf8' }).stdout.trim().split('\n').at(-1).match(/^(\S+) \[(.+)\]$/);
	const root = dirname(sdk[2]);
	const newest = (dir) => join(dir, readdirSync(dir).sort((a, b) => a.localeCompare(b, 'en', { numeric: true })).at(-1));
	const pack = newest(join(root, 'packs/Microsoft.NETCore.App.Ref'));
	const refs = newest(join(pack, 'ref'));
	const runtime = newest(join(root, 'shared/Microsoft.NETCore.App')).split('/').at(-1);
	const compiler = join(sdk[2], sdk[1], 'Roslyn/bincore/csc.dll');
	const usings = ['System', 'System.Collections.Generic', 'System.IO', 'System.Linq', 'System.Net.Http', 'System.Threading', 'System.Threading.Tasks'].map((name) => `global using ${name};`).join('\n');
	const env = { ...process.env, DOTNET_CLI_TELEMETRY_OPTOUT: '1', DOTNET_SYSTEM_GLOBALIZATION_INVARIANT: '1' };
	return async (code, dir, { library, stdin }) => {
		writeFileSync(join(dir, 'main.cs'), `${code}\n`);
		writeFileSync(join(dir, 'usings.cs'), usings);
		writeFileSync(join(dir, 'main.runtimeconfig.json'), JSON.stringify({ runtimeOptions: { framework: { name: 'Microsoft.NETCore.App', version: runtime } } }));
		const references = readdirSync(refs).filter((name) => name.endsWith('.dll')).map((name) => `/r:"${join(refs, name)}"`);
		writeFileSync(join(dir, 'main.rsp'), ['/nologo', '/nullable:enable', '/langversion:latest', `/target:${library ? 'library' : 'exe'}`, '/out:main.dll', ...references, 'main.cs', 'usings.cs'].join('\n'));
		const built = await run('dotnet', [compiler, '/shared', '/noconfig', '@main.rsp'], { cwd: dir, env });
		return built.status !== 0 || library ? built : run('dotnet', ['main.dll'], { cwd: dir, env, input: stdin });
	};
}

function wrapCpp(code) {
	const headers = CPP_HEADERS.map((name) => `#include <${name}>`).join('\n');
	const lines = code.split('\n');
	const isTop = (line) => /^\s*(#\s*include|using namespace)\b/.test(line);
	return `${headers}\n${lines.filter(isTop).join('\n')}\nint main() {\n${lines.filter((line) => !isTop(line)).join('\n')}\n}`;
}

const tidy = (text) => text.replace(/\r/g, '').split('\n').map((line) => line.trimEnd()).join('\n').trim();
const loose = (text) => text.replace(/[`\s]+/g, ' ').trim();

/** Problems of one question given the result of running its code. */
export function judge(question, check, result) {
	const output = `${result.stdout}\n${result.stderr}`.trim();
	if (check.kind === 'error') {
		if (result.status === 0) return [`expected an error, but it ran:\n${output}`];
		return output.includes(check.text) ? [] : [`the error does not mention ${JSON.stringify(check.text)}:\n${output}`];
	}
	if (result.status !== 0) return [output || 'failed'];
	if (check.kind !== 'output' && check.kind !== 'prints') return [];
	if (tidy(result.stdout) !== tidy(check.text)) return [`output differs. Actual: ${JSON.stringify(tidy(result.stdout))}`];
	if (check.kind === 'output' && question.kind === 'single-choice') {
		const { text } = question.options.find((option) => option.id === question.correctOptionId);
		for (const label of typeof text === 'string' ? [text] : Object.values(text)) {
			const missing = tidy(check.text).split('\n').find((line) => !loose(label).includes(loose(line)));
			if (missing !== undefined) return [`the correct option ${JSON.stringify(label)} does not show the output line ${JSON.stringify(missing)}`];
		}
	}
	return [];
}

/** Runs the code of every question; returns how many ran, were skipped, and the failures. */
export async function checkQuestions(course, filters = []) {
	const { fence, tool: findTool } = COURSES[course];
	const tool = findTool();
	const root = mkdtempSync(join(tmpdir(), `${course}-questions-`));
	const failures = [];
	const jobs = [];
	let skipped = 0;
	const questions = (await courseQuestions(course)).filter(({ file }) => filters.length === 0 || filters.some((text) => file.includes(text)));
	const fail = ({ file, question }, message) => failures.push(`${file} ${question.id}: ${message}`);
	for (const item of questions) {
		if (item.question.code === undefined || item.question.codeLanguage !== fence) continue;
		let check;
		try {
			check = parseCheck(item.source);
		} catch (error) {
			fail(item, `invalid check comment: ${error.message}`);
			continue;
		}
		if (!check) fail(item, 'code without a valid "check:" comment');
		else if (check.kind === 'skip') check.text.trim() ? skipped++ : fail(item, 'skip needs a reason');
		else jobs.push({ item, check, code: check.setup ? `${check.setup}\n${item.question.code}` : item.question.code, dir: join(root, `q${jobs.length}`) });
	}
	const checked = jobs.length;
	try {
		let types;
		let csharp;
		if (jobs.length > 0) {
			if (course === 'typescript') types = await COURSES.typescript.prepare(jobs.map(({ code, dir }) => ({ block: { code }, dir })), root);
			if (course === 'csharp') csharp = csharpRunner();
		}
		const execute = ({ code, check, dir }) => {
			mkdirSync(dir, { recursive: true });
			const compile = check.kind === 'compile';
			if (course === 'sql') return run(tool, ['-batch', '-bail', '-list', '-noheader', '-nullvalue', 'NULL', ':memory:'], { input: `PRAGMA foreign_keys = ON;\n${code}\n` });
			if (course === 'csharp') return csharp(code, dir, { library: compile, stdin: check.stdin });
			const block = { code, compile, stdin: check.stdin };
			if (course === 'cpp') {
				if (/\bmain\s*\(/.test(code)) return COURSES.cpp.run(block, dir, tool);
				if (!compile) return COURSES.cpp.run({ ...block, code: wrapCpp(code) }, dir, tool);
				writeFileSync(join(dir, 'main.cpp'), `${CPP_HEADERS.map((name) => `#include <${name}>`).join('\n')}\n${code}\n`);
				return run(tool, ['-std=c++20', '-Wall', '-Wextra', '-fsyntax-only', 'main.cpp'], { cwd: dir });
			}
			return COURSES[course].run(block, dir, tool, types);
		};
		const worker = async () => {
			for (let job = jobs.shift(); job; job = jobs.shift()) {
				for (const problem of judge(job.item.question, job.check, await execute(job))) fail(job.item, problem);
			}
		};
		await Promise.all(Array.from({ length: Math.max(2, Math.floor(availableParallelism() / 2)) }, worker));
	} finally {
		rmSync(root, { recursive: true, force: true });
	}
	return { checked, skipped, failures: failures.sort() };
}

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
	const [course, ...filters] = process.argv.slice(2);
	if (!COURSES[course]) {
		console.error(`Usage: node scripts/check-question-code.mjs <${Object.keys(COURSES).join('|')}> [text in the file path ...]`);
		process.exit(1);
	}
	if (!COURSES[course].tool()) {
		console.error(`No toolchain found for ${course}.`);
		process.exit(2);
	}
	const { checked, skipped, failures } = await checkQuestions(course, filters);
	for (const failure of failures) console.error(`\n✖ ${failure}`);
	console.log(`${course}: ${checked} snippets checked, ${skipped} skipped, ${failures.length} failed.`);
	process.exit(failures.length ? 1 : 0);
}
