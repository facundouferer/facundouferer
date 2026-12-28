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

- [ ] T1 (S2, S4) shared kit, highlighter languages, pages, catalog, generic test, review script, pilot film. Route: inline.
- [ ] T2 (S1, S3, S5) Python, 14 films. Route: delegated, parallel units.
- [ ] T3 (S1, S3, S5) SQL, 14 films. Route: delegated, parallel units.
- [ ] T4 (S1, S3, S5) TypeScript, 12 films. Route: delegated, parallel units.
- [ ] T5 (S1, S3, S5) C#, 14 films. Route: delegated, parallel units.
- [ ] T6 (S1, S3, S5) C++, 14 films. Route: delegated, parallel units.
- [ ] T7 (S1, S2) full suite, `astro check`, build and browser review. Route: inline.

## Log

- L1 (2026-12-27, user): "Debes colocarle a los cursos las autoevaluaciones y las animaciones por cada una de las lecciones."
- L2 (2026-12-27, user): "También debes agregarle el preguntado y todo lo que los otros cursos tienen."
