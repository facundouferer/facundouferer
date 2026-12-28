# Quizzes and trivia for the Python, SQL, TypeScript, C# and C++ courses

Objective: self-assessment quizzes (es/en) and trivia banks for the five courses added in `feat/new-language-courses`.
Branch: `feat/new-courses-quizzes-trivia` (from `feat/new-language-courses`) · Delivery: ask-on-risk · Tests: `npm test`, `npx astro check`, `node scripts/check-question-code.mjs <course>`.

## Specs

- **S1** "One quiz per lesson, in Spanish and English, under `src/content/activities/<course>/<lesson-slug>/`, covering the whole lesson and using nothing taught later. Follow the format of the C course quizzes."
  - Files `autoevaluacion-<lesson-slug>.es.md` and `.en.md`: frontmatter only (no body), `order: 1`, `published: true`, same `slug` in both.
  - 10 to 12 questions, ids `q1`, `q2`, ... Same ids, order, kinds, option order and answers in both locales (saved progress is shared). Between a half and three quarters single-choice (4 options, 3 at least), the rest true-false with both true and false answers. At least 4 questions read code; mix concept, output prediction and error detection. Correct options spread over a, b, c and d.
  - Every section of the lesson gets a question. Only that lesson plus earlier ones, in prose, code, options and explanations.
  - Reference: `src/content/activities/c/sentencia-for/autoevaluacion-sentencia-for.es.md`.
- **S2** "A trivia bank per course in `src/data/trivia/` (at least 100 questions each, both locales, lesson slug, explanation), registered in `src/data/trivia/index.ts`."
  - One fragment per category, 105 to 115 questions per bank (never over 120: `record_trivia_game` rejects longer games), 5 categories covering the lessons in order, about 8 questions per lesson (4 at least), about 20 to 25 per category (12 at least). At least 20 true-false, 50 single-choice and 25 with code. Trivia questions are not copies of the quiz ones.
  - Players race a 20 to 35 second timer: short prompts, short snippets (up to 8 lines), short options.
  - `code` is shared by both locales: use neutral identifiers and strings (`x`, `total`, `"ana"`).
- **S3** "A new Supabase migration that extends the allowed courses of `public.trivia_stats` (today only c, git, java, javascript). Write and test it locally only: do not apply it to the remote database without the user's explicit approval."
- **S4** "Update the tests with hardcoded course lists (`tests/trivia-banks.test.mjs`, `tests/trivia-stats-setup.test.mjs`) and AGENTS.md if a convention changes."
- **S5** "Verify code shown in questions by running it." Every question with code in the course language has a check comment right after its `id` line; the header of `scripts/check-question-code.mjs` defines the comments. `output` when the question asks what is printed; `error` with a text from the message when the code fails; `skip` only with a real reason.
- **S6** Quality: exactly one defensible answer, checked against the lesson. Wrong options are plausible mistakes, similar in length and form to the right one (the right one is not always the longest). The explanation says why it is right and, when useful, why the tempting option is wrong; it never refers to options by letter unless the letters match. No trick wording, no trivia about dates or versions.
- **S7** Language: neutral Latin American Spanish, tuteo, never voseo; plain precise English, equivalent and not literal. In quizzes, identifiers and string literals are localized per file like in the lessons.
- **S8** "Done: `npm test`, `npx astro check` and `npm run build` pass, and a quiz and a trivia game were checked in the browser."
- **S9** English activity pages (`/en/courses/<course>/<lesson>/activities`): needed by S1, since activities were rendered only in Spanish.
- **S10** "One `kind: 'project'` activity per lesson (68), like the C course has", "Its example output must come from a real run of a reference solution, and it must only need what the lesson and earlier ones teach. Same locales as your quizzes."
  - Files `src/content/activities/<course>/<lesson-slug>/<project-slug>.es.md` and `.en.md`: same Spanish kebab-case `slug` in both, `order: 2`, `published: true`, `estimatedMinutes` 25 to 60. Reference: `src/content/activities/c/sentencia-for/tabla-de-multiplicar.es.md` (same frontmatter fields and body sections: `## Contexto`, `## Consigna`, `## Criterios de evaluación` / `## Context`, `## Instructions`, `## Evaluation criteria`, with a starter skeleton and the command to run it as the course teaches it).
  - A small realistic program with its own theme, not an exercise of the lesson nor a quiz snippet. Requirements are concrete and checkable against `exampleOutput`; a learner who follows them gets that output exactly.
  - Reference solution per locale in `tests/fixtures/projects/<course>/`, run by `scripts/check-projects.mjs` (its header defines the layout, the input and the transcript).
- **S11** "Everything else the other courses show for quizzes, projects and trivia (progress page, ranking, counts) must work for the new courses."

## Tasks

- **T1** English activity routes, question checker, structure tests (S5, S8, S9) · inline · done
- **T2** Python quizzes and trivia (S1, S2, S5-S7) · delegated: parallel units · done (149 questions per locale, 112 trivia questions; 241 snippets run, 0 failed; 14 projects)
- **T3** SQL quizzes and trivia (S1, S2, S5-S7) · delegated: parallel units · done (157 questions per locale, 113 trivia questions; 194 snippets run, 0 failed; 14 projects)
- **T4** TypeScript quizzes and trivia (S1, S2, S5-S7) · delegated: parallel units · done (237 snippets run, 0 failed; 110 trivia questions; 12 projects)
- **T5** C# quizzes and trivia (S1, S2, S5-S7) · delegated: parallel units · done (156 questions per locale, 112 trivia questions; 262 snippets run, 0 failed; 14 projects)
- **T6** C++ quizzes and trivia (S1, S2, S5-S7) · delegated: parallel units · done (168 questions per locale, 116 trivia questions; 209 snippets run, 7 skipped for undefined behavior or leaks, 0 failed; 14 projects)
- **T9** Projects of the five courses (S10, S6, S7) · delegated: same writer per course, after its quizzes and trivia · done (68 projects per locale, 136 files checked against a real run)
- **T7** Trivia stats migration (S3, S4) · inline · done (run twice on an in-memory PostgreSQL, PGlite: the five courses are accepted, unknown ones, replays, direct inserts and anonymous calls are still rejected)
- **T8** Seam: full suite, `astro check`, build, browser review, AGENTS.md (S4, S8, S11) · inline · done (2867 tests: 2866 pass, 1 skipped; `astro check` 0 errors; build ok; quiz graded and trivia game played in the browser; mobile width checked on quiz, activity and course pages)

## Log

- **L1** 2026-12-27, task from the session that built the courses: "Add self-assessment quizzes and trivia banks for the Python, SQL, TypeScript, C# and C++ courses." with the four points quoted in S1-S4, and "Verify code shown in questions by running it. Done: `npm test`, `npx astro check` and `npm run build` pass, and a quiz and a trivia game were checked in the browser. Commit on a feature branch with conventional commits and no AI attribution; do not push or open a PR without asking."
- **L2** 2026-12-27: lesson films belong to another session (branch `feat/new-courses-films`).
- **L3** 2026-12-27: writers share one tree with disjoint surfaces (one course each); the parent owns git, tests, scripts and shared files.
- **L4** 2026-12-27, scope extended through the parent session, quoting the user: "Debes colocarle a los cursos las autoevaluaciones y las animaciones por cada una de las lecciones." and "También debes agregarle el preguntado y todo lo que los otros cursos tienen." Adds S10 and S11 (projects); films stay with the other session, which owns `src/data/animations*`, `src/components/anim*`, `public/img/animations/`, `src/utils/highlightCode.ts`, the `animaciones/[slug].astro` pages and the Animations section of AGENTS.md.
