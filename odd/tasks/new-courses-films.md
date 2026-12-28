# Lesson films for the new courses

Objective: one film per lesson of the Python, SQL, TypeScript, C# and C++ courses (68).
Branch: `feat/new-courses-films`. Delivery: ask-on-risk (publishing is the user's decision). Test runner: `node --test`.

## Specs

- S1. "Debes colocarle a los cursos las autoevaluaciones y las animaciones por cada una de las lecciones." Every one of the 68 lessons has one film, reachable from its lesson page in both languages. (Quizzes, projects and "Preguntados" are done by the linked session on `feat/new-courses-quizzes-trivia`.)
- S2. "También debes agregarle el preguntado y todo lo que los otros cursos tienen." The films show up wherever the other courses show theirs: lesson menu, card, lesson list badge, detail pages.
- S3. Each film follows `CLAUDE.md` §Lesson films: one story, five or six questions answered, one persistent canvas, 90 to 120 seconds in both languages, the lesson's own code, editor on the left and isometric system on the right.
- S4. Assumption: films are data (`src/data/films/<course>/<lesson>.ts`) drawn by one shared component, instead of about 1,500 copied lines per film.
- S5. Each film is looked at, frame by frame, before it is reported done.

## Tasks

- [x] T1 (S2, S4) shared kit, highlighter languages, pages, catalog, generic test, review script, pilot film. Route: inline. Commit: 27ef0f2, 6aa0e06.
- [x] T2 (S1, S3, S5) Python, 14 films. Route: delegated, parallel units. Commit: 9e265d3.
- [x] T3 (S1, S3, S5) SQL, 14 films. Route: delegated, parallel units. Commit: 10ad068.
- [x] T4 (S1, S3, S5) TypeScript, 12 films. Route: delegated, parallel units. Commit: 685c329.
- [x] T5 (S1, S3, S5) C#, 14 films. Route: delegated, parallel units. Commit: 3ebe9c5.
- [x] T6 (S1, S3, S5) C++, 14 films. Route: delegated, parallel units. Commit: ab19b7c.
- [x] T7 (S1, S2) full suite, `astro check`, build and browser review. Route: inline. Commit: 7f6e2b9.

## Log

- L1 (2026-12-27, user): "Debes colocarle a los cursos las autoevaluaciones y las animaciones por cada una de las lecciones."
- L2 (2026-12-27, user): "También debes agregarle el preguntado y todo lo que los otros cursos tienen."
- L3 (2026-12-28, review): scenes of the 68 films seen in Spanish and in English; corrected films seen again. That review found Spanish names left in seven English scenes: fixed, and the film test now looks for them. Mobile playback was tried on one film.
- L4 (2026-12-28, decisions): the anchor of a box with a `name` is its left corner; SQL may wrap long lines so excerpts are whole statements.
- L5 (2026-12-28, checks): full suite 2624 pass, 1 skipped, 1 failed because a second build ran at the same time; that file alone passes 9 of 9. `astro check` 0 errors. Build of 1158 pages. The 136 lesson pages and 136 film pages answer in both languages. Review switch is off; assessed tier medium.
- L6 (2026-12-28, checks after L3): 1167 animation tests and the 9 of the test that builds the site pass; `astro check` 0 errors.
- Risk: none for stored data or contracts; content and drawing only.
- Next: publishing is the user's decision, together with `feat/new-courses-quizzes-trivia`.
