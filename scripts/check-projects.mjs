#!/usr/bin/env node
// Runs the reference solution of every project activity of the Python, SQL,
// TypeScript, C# and C++ courses and compares it with the `exampleOutput`
// shown to the learner, so the example is always the output of a real run.
//
// Solutions: tests/fixtures/projects/<course>/<lesson-slug>.<lang>.<ext>, or a
// folder <lesson-slug>.<lang>/ with `main.<ext>` when the project has several files.
// A program that reads input declares it in its first line, as a JSON string:
//   # check-stdin: "7\n"        (or // for TypeScript, C# and C++)
//
// `exampleOutput` is a terminal transcript: lines that start with "$ " (the
// commands) are ignored, and what the learner types appears after its prompt.
// SQL prints like the lessons: `.mode column` with headers and NULL spelled out.
//
// Usage: node scripts/check-projects.mjs <course> [lesson-slug ...]
// Exit code 1 on any failure, 2 when the toolchain is missing.

import { cpSync, existsSync, mkdirSync, mkdtempSync, readdirSync, readFileSync, rmSync } from 'node:fs';
import { availableParallelism, tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import yaml from 'js-yaml';
import { COURSES, run } from './check-course-examples.mjs';
import { csharpRunner } from './check-question-code.mjs';

export const EXTENSIONS = { python: 'py', sql: 'sql', typescript: 'ts', csharp: 'cs', cpp: 'cpp' };
const CPP_FLAGS = ['-std=c++20', '-Wall', '-Wextra', '-Wpedantic', '-Werror'];

/** Every project activity of a course: `{ file, lesson, lang, data }`. */
export function courseProjects(course) {
	const root = `src/content/activities/${course}`;
	if (!existsSync(root)) return [];
	return readdirSync(root, { recursive: true })
		.filter((name) => name.endsWith('.md'))
		.sort()
		.map((name) => {
			const file = join(root, name);
			const [, frontmatter, ...body] = readFileSync(file, 'utf8').split(/^---$/m);
			const data = yaml.load(frontmatter);
			return { file, data, body: body.join('---'), lesson: data.lesson, lang: data.lang };
		})
		.filter(({ data }) => data.kind === 'project');
}

/** Path of a reference solution (a file or a folder), and the path of its main file. */
export function solutionOf(course, lesson, lang) {
	const base = `tests/fixtures/projects/${course}/${lesson}.${lang}`;
	const extension = EXTENSIONS[course];
	return existsSync(base) ? { path: base, main: `${base}/main.${extension}`, folder: true } : { path: `${base}.${extension}`, main: `${base}.${extension}`, folder: false };
}

/** Whether `transcript` is `stdout` with the typed lines of `stdin` in between. */
export function matchesTranscript(transcript, stdout, stdin = '') {
	const tidy = (text) => text.replace(/\r/g, '').split('\n').map((line) => line.trimEnd()).join('\n').trim();
	const expected = tidy(transcript.split('\n').filter((line) => !line.startsWith('$ ')).join('\n'));
	if (stdin === '') return expected === tidy(stdout);
	const typed = stdin.split('\n');
	if (typed.at(-1) === '') typed.pop();
	// Trailing spaces were trimmed from the transcript only at line ends, so spaces are compared loosely.
	const squeeze = (text) => text.replace(/\s+/g, '');
	const wanted = squeeze(expected);
	const actual = squeeze(stdout);
	const inputs = typed.map(squeeze);
	// Tries both readings when the next text could be typed or printed.
	const match = (at, from, input) => {
		for (;;) {
			if (at === wanted.length && from === actual.length && input === inputs.length) return true;
			const typedHere = input < inputs.length && wanted.startsWith(inputs[input], at);
			const same = at < wanted.length && wanted[at] === actual[from];
			if (typedHere && same && match(at + inputs[input].length, from, input + 1)) return true;
			if (same) {
				at++;
				from++;
			} else if (typedHere) {
				at += inputs[input].length;
				input++;
			} else return false;
		}
	};
	return match(0, 0, 0);
}

/** Runs the solution of every project; returns how many ran and the failures. */
export async function checkProjects(course, lessons = []) {
	const tool = COURSES[course].tool();
	const root = mkdtempSync(join(tmpdir(), `${course}-projects-`));
	const failures = [];
	const jobs = [];
	const extension = EXTENSIONS[course];
	for (const project of courseProjects(course)) {
		if (lessons.length > 0 && !lessons.includes(project.lesson)) continue;
		const solution = solutionOf(course, project.lesson, project.lang);
		if (!existsSync(solution.main)) {
			failures.push(`${project.file}: missing solution ${solution.main}`);
			continue;
		}
		const code = readFileSync(solution.main, 'utf8');
		const stdin = code.split('\n', 1)[0].match(/check-stdin: (".*")\s*$/)?.[1];
		jobs.push({ project, solution, code, stdin: stdin ? JSON.parse(stdin) : '', dir: join(root, `p${jobs.length}`) });
	}
	const checked = jobs.length;
	try {
		let types;
		if (course === 'typescript' && checked > 0) {
			for (const { solution, dir } of jobs) if (solution.folder) cpSync(resolve(solution.path), dir, { recursive: true });
			types = await COURSES.typescript.prepare(jobs.map(({ code, dir }) => ({ block: { code }, dir })), root);
		}
		const csharp = course === 'csharp' && checked > 0 ? csharpRunner() : null;
		const execute = async ({ solution, code, stdin, dir }) => {
			mkdirSync(dir, { recursive: true });
			if (solution.folder) cpSync(resolve(solution.path), dir, { recursive: true });
			if (csharp) return csharp(code, dir, { library: false, stdin });
			if (course === 'cpp') {
				if (!solution.folder) cpSync(resolve(solution.path), join(dir, `main.${extension}`));
				const sources = readdirSync(dir).filter((name) => name.endsWith('.cpp'));
				const built = await run(tool, [...CPP_FLAGS, ...sources, '-o', 'main', '-pthread'], { cwd: dir });
				return built.status !== 0 ? built : run('./main', [], { cwd: dir, input: stdin });
			}
			return COURSES[course].run({ code, stdin }, dir, tool, types);
		};
		const normalize = COURSES[course].normalize ?? String;
		const worker = async () => {
			for (let job = jobs.shift(); job; job = jobs.shift()) {
				const { status, stdout, stderr } = await execute(job);
				if (status !== 0) failures.push(`${job.solution.main}: failed\n${stdout}\n${stderr}`.trim());
				else if (!matchesTranscript(normalize(job.project.data.exampleOutput ?? ''), normalize(stdout), job.stdin)) {
					failures.push(`${job.project.file}: exampleOutput differs from the solution output:\n${stdout}`);
				}
			}
		};
		await Promise.all(Array.from({ length: Math.max(2, Math.floor(availableParallelism() / 2)) }, worker));
	} finally {
		rmSync(root, { recursive: true, force: true });
	}
	return { checked, failures: failures.sort() };
}

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
	const [course, ...lessons] = process.argv.slice(2);
	if (!COURSES[course]) {
		console.error(`Usage: node scripts/check-projects.mjs <${Object.keys(COURSES).join('|')}> [lesson-slug ...]`);
		process.exit(1);
	}
	if (!COURSES[course].tool()) {
		console.error(`No toolchain found for ${course}.`);
		process.exit(2);
	}
	const { checked, failures } = await checkProjects(course, lessons);
	for (const failure of failures) console.error(`\n✖ ${failure}`);
	console.log(`${course}: ${checked} projects checked, ${failures.length} failed.`);
	process.exit(failures.length ? 1 : 0);
}
