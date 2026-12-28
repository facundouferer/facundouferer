# Courses for SQL, Python, TypeScript, C# and C++

Objective: publish a complete course for each of the five languages that has none today (existing: C, Git, Java, JavaScript).
Branch: `feat/new-language-courses` (from `origin/main`) · Delivery: ask-on-risk · Tests: `npm test`, `npx astro check`, `node scripts/check-course-examples.mjs <course>`.

## Specs

- **S1** Goal (user, voice): "Quiero que analices el proyecto y veas si la lista de lenguajes que te pasé tienen o no curso. En el caso de que no tengan curso, quiero que hagas curso de esos lenguajes: SQL, Python, TypeScript, C Sharp y C++."
- **S2** Curriculum: exactly the lessons, order and slugs of `tests/helpers/language-courses-curriculum.mjs`; files `NN-<slug>.es.md` and `NN-<slug>.en.md` in `src/content/courses/<course>/`. `index.md` already exists. A lesson only uses concepts taught in it or in earlier lessons (prose, code, exercises); at most a short forward reference by title.
- **S3** Frontmatter: `title`, `course`, `slug` (no number prefix), `description` (15+ characters, no apostrophes), `order`, `lang`, `published: true`. Same `slug` and `order` in both locales.
- **S4** Lesson structure, in this order, no H1: a short introduction linking to the previous lesson and naming the problem solved; `## Objetivos` / `## Objectives`; explanation sections with small runnable examples; `## Errores comunes` / `## Common mistakes`; `## Resumen` / `## Summary`; `## Ejercicios prácticos` / `## Practice exercises` with 3 or 4 exercises, each with `<details><summary>Ver solución</summary>` / `<details><summary>Show solution</summary>`, blank lines around the content, and `</details>`. Reference for tone and depth: `src/content/courses/c/21-arreglos-unidimensionales-y-multidimensionales.{es,en}.md`. Length: about 1,000 to 1,600 words per locale including code.
- **S5** Language: neutral Latin American Spanish, tuteo, never voseo; plain precise English. The English file is a full equivalent, not a summary, with identifiers and string literals localized, and the same number of code blocks.
- **S6** Every example is verified by `scripts/check-course-examples.mjs` (its header documents fences, markers and output comparison). Programs that print show their output in a `text` fence introduced by a line `Salida:` / `Output:` (`Resultado:` / `Result:` in SQL). `skip` is only for code that is wrong on purpose, multi-file or environment-dependent, and the text says so when it is wrong.
- **S7** Versions: Python 3.12+; SQL standard on SQLite (nothing to install or configure) with short PostgreSQL notes where they differ; TypeScript 5.9 strict, runnable by Node with erasable syntax only (no `enum`, no parameter properties; explain why); C# 14 / .NET 10+ with top-level statements; C++20 with `-Wall -Wextra -Wpedantic`.
- **S8** ASSUMPTION: scope is lessons, roadmap and logo, like the JavaScript course at its base. Quizzes, trivia (needs a database migration) and films are not part of this feature.

## Tasks

- **T0** Shared base: curriculum, indexes, logos, checker, tests (S2, S6) · inline · done
- **T1** Python lessons (S2-S7) · delegated: parallel units · done (276 examples run, 0 failed)
- **T2** SQL lessons (S2-S7) · delegated: parallel units · done (260 examples run, 0 failed)
- **T3** TypeScript lessons (S2-S7) · delegated: parallel units · done (206 examples run, 0 failed)
- **T4** C# lessons (S2-S7) · delegated: parallel units · done (234 examples run, 0 failed)
- **T5** C++ lessons (S2-S7) · delegated: parallel units · done (182 examples run with GCC and Clang)
- **T6** Seam: full suite, `astro check`, build, browser review, AGENTS.md · inline · done

## Log

- **L1** 2026-12-27, first message: "SQL / Python / TypeScript / C# / C++". Then, by voice: the text quoted in S1.
- **L2** 2026-12-27: writers run in one tree with disjoint surfaces (one course directory each); the parent owns git, tests and shared files.
- **L3** 2026-12-27: T1-T5 delivered: 68 lessons in two locales. Evidence: `npm test` 2551 tests, 0 failed, 1 skipped (C# examples, run apart: 234 checked, 0 failed); `npx astro check` 0 errors; build of 954 pages; 0 broken internal links in the 146 pages of the new courses; catalog, course and lesson pages reviewed in the browser (desktop, mobile, English). Risk: none. Not published.
