# C course: algorithmics for UTN students

Objective: make `/cursos/c` teach algorithmics, with C as the vehicle, and cover what UTN first-year courses ask for.
Branch: `feat/c-algorithmics` · Delivery: ask-on-risk · Tests: `npm test`, `npx astro check`.
Status: T0, T9, T10 done and published (PR 65); T1-T8 authorized 2026-12-27 (L18); T1 to T6 done locally, not published; T7 and T8 pending.

## Specs

- **S1** Goal (user, voice): "este curso es para que un estudiante de la Universidad Tecnológica Nacional aprenda a programar, o sea, aprenda principios básicos de algoritmia y C es el lenguaje con el que los va a llevar adelante. Es por eso que es muy importante que las cuestiones que tengan que ver con algoritmia estén reflejadas en cómo se dan las clases sobre C."
- **S2** Modules 10 and 11 (user, voice): "eso que pusiste desde la 36 a la 44, que no sean como optativas, sino que sea parte del curso."
- **S3** Quizzes (user, voice): "quiero que veas que todas las lecciones tengan una actividad de autoevaluación". Applies to the existing lessons and to every new one.
- **S9** Projects (user, voice): "y también que tengan el programa que deben desarrollar y que sea adecuado para la elección, los temas que se están abordando en la elección" ("elección" read as "lección").
- **S10** Films (user, voice): "También es importante que veas las partes de las animaciones para que las animaciones se condigan con lo que debe estar explicado en la elección. Quiero que mejores las animaciones para que sean mucho más prácticas si consideras que la animación no está bien hecha o podría mejorarse."
- **S11** Trivia (user, voice): "hay una parte donde dice juego de preguntas de preguntados el cual quiero que incorpores el nuevo conocimiento si es que se ha colocado nuevo conocimiento del curso ese." Every task that adds content adds its questions to `src/data/trivia/c/` in the same unit.
- **S12** Failures (user, voice): "Si registras fallas, esas fallas deben resolverse." Covers the audit defects and the 8 test failures that already exist on `main`.
- **S13** Quiz coverage (user, voice): "También quiero que todas las lecciones en la parte donde está la autoevaluación eh, tenga todas las preguntas para poder evaluar el tema completo."
- **S4** Reference syllabi: Ord. 1877 and Ord. 2018 (minimum contents), FRBA "Algoritmos y Estructuras de Datos" syllabus, FRRe 2026 exercise guide. ASSUMPTION, not confirmed by the user: FRRe sets the priorities.
- **S5** Lesson path for algorithmic lessons: problem, strategy, pseudocode, desk check ("prueba de escritorio"), C, cost.
- **S6** Twelve new lessons (44 → 56). Existing slugs and URLs do not change. No lesson uses a topic taught later.

| # | New lesson (proposed slug) | Goes after | Covers |
| --- | --- | --- | --- |
| N1 | `estrategias-de-resolucion-de-problemas` | `procesos-y-estados` | reading a statement, data/result/constraints, splitting, pseudocode conventions, flowcharts, desk check |
| N2 | `secuencias-de-caracteres` | `programacion-esquematica-y-sentencias-anidadas` | character by character with `getchar`, words, flags, counting by condition, end of sequence |
| N3 | `matrices-y-tablas-estadisticas` | `operaciones-con-arreglos` | diagonals, transpose, maximum per row, row/column totals, counting and adding by category |
| N4 | `corte-de-control` | `ordenacion-de-arreglos` | grouped data, one and two break levels, subtotals and grand total, over arrays of `struct` |
| N5 | `apareo-y-mezcla` | N4 | matching two sorted sequences by key, merge, end of one sequence, repeated keys |
| N6 | `ordenamiento-eficiente` | N5 | divide and conquer, merge sort (reuses N5), quicksort, `O(n log n)` |
| N7 | `listas-circulares-y-dobles` | `estructuras-dinamicas-listas` | circular lists, full insert/delete on doubly linked lists |
| N8 | `expresiones-y-notacion-postfija` | `arboles-binarios` | postfix evaluation with a stack, expression tree, relation with traversals |
| N9 | `arboles-balanceados-avl` | N8 | balance factor, rotations, cost against a plain search tree |
| N10 | `procesamiento-secuencial-de-archivos` | `archivos` | N4 and N5 applied to files, read-ahead, grouped reports |
| N11 | `actualizacion-de-archivos-maestros` | N10 | master and transaction files; add, remove, modify; error report |
| N12 | `archivos-indexados` | N11 | direct access by key, in-memory index sorted by key, logical delete |

- **S7** Existing lessons to extend: `procesos-y-estados` (name the trace table "prueba de escritorio" too); lessons 8 to 13 (pseudocode next to the C code); `programacion-esquematica-y-sentencias-anidadas` (refer back to N1); `recursividad` (recursion over arrays and digits); `estructuras-dinamicas-listas` (link to N7).
- **S8** Every new lesson ships with: `es` and `en` text, solved exercises, a quiz of 10 or more questions covering the whole lesson, a code project, its film, and trivia questions where the category fits.

## Tasks

- [x] T0 (S2) Modules 10 and 11 presented as part of the course: inline, uncommitted
- [x] T9 (S9, S10) Audit the 44 projects and films against their lessons, then fix what the audit proves: four read-only explorers in parallel (mapping), fixes inline
- [x] T10 (S12) Fix the 8 test failures already present on `main`: inline
- [x] T1 (S6, S7, S8) Problem solving first: N1, N2 and the edits to lessons 2 and 8 to 14
- [x] T2 (S6, S8) Arrays: N3
- [x] T3 (S6, S8) Classic schemes: N4, N5
- [x] T4 (S6, S7, S8) Efficient sorting: N6 and the extra recursion practice
- [x] T5 (S6, S8) Files: N10, N11, N12
- [x] T6 (S6, S7, S8) Dynamic structures: N7, N8, N9
- [ ] T7 (S3) Quiz audit test covering all the lessons, new ones included
- [ ] T8 Final check: order, prerequisites, "lesson N" cross-references, roadmap, films, suite, browser

Suggested delivery order: T1, T3, T5, T2, T4, T6. T1 to T5 hold what the syllabi stress most. N3 does not block N4.

Cost to plan for: lesson files are numbered, so each insertion renames the later files and shifts `order` and the "lección N" mentions in the text. Do the renumbering once, at the start of T1, with all twelve positions reserved.

## Log

- **L1** (2026-12-27, user, voice transcript, verbatim): "Quiero saber, quiero saber qué contenidos me hace falta que investigues para qué contenidos me hace falta para contemplar todo lo que debería saber una persona sobre C, teniendo en cuenta que este curso es para que un estudiante de la Universidad Tecnológica Nacional aprenda a programar, o sea, aprenda principios básicos de algoritmia y C es el lenguaje con el que los va a llevar adelante. Es por eso que es muy importante que las cuestiones que tengan que ver con algoritmia estén reflejadas en cómo se dan las clases sobre C."
- **L2** (2026-12-27, user, voice): "Antes quiero que eso que pusiste desde la 36 a la 44, que no sean como optativas, sino que sea parte del curso."
- **L3** (2026-12-27, user, voice): "Cuando termines el plan de elecciones, quiero que veas que todas las lecciones tengan una actividad de autoevaluación" ("elecciones" read as "lecciones").
- **L4** Quiz audit: C 44 of 44 lessons have a published Spanish quiz (11 or 12 questions); Git 6 of 6; Java 23 of 23; JavaScript 0 of 11. No course has English quizzes (no English activity route exists).
- **L5** T0 checks: C activity and curriculum tests 619 pass; `npx astro check` 0 errors.
- **L6** (2026-12-27, user, voice): S9 and S10 requested.
- **L7** T0 suite: 2146 tests, 8 failures, the same 8 on a clean checkout of `ed00dfb`.
- **L8** (2026-12-27, user, voice): S11 and S12 requested.
- **L9** (2026-12-27, user, voice): S13 requested; quiz coverage added to the running audits.
- **L10** T10 causes: Testimonials (removed in ab87d81), CourseBreadcrumb (d9eda98), `docs/article-language-strategy.md` (e88d16a) and the home h1/nav changed on purpose, so their tests and snapshot were updated; Java lesson 08 quiz really was short (6 questions) and got three more; Java lesson 10 has a second project the test did not know about.
- **L11** T10 result: suite 2141/2141.
- **L12** T9 audit (4 read-only explorers over the 44 lessons). Fixed inline: 34 quizzes extended (78 new questions, upper cap removed from the test), a false sum in quiz 20, the C89 command in lesson 03 and its project, projects 17 (new recursive `a_binario`), 33 (minimum, maximum, preorder), 35, 36 and 37, films 12, 14 and 27, and `echo $?` now taught in lesson 01, which its film already used. One trivia question added for that. Delegated in parallel, disjoint files: films 03 and 06; 09 and 35; 15 and 18.
- **L13** (2026-12-27, user, image + voice): "Te pasé una imagen que es la nueva configuración que quiero que tenga la visual del curso. Para que sea mucho más práctica para los estudiantes. También quiero que evalúes si hay algo que pueda mejorarse respecto a la experiencia de usuario." and "Quiero que esta mejora de la experiencia de usuario sea común en todos los cursos." The image: lessons on the left, Preguntados and Roadmap stacked in a right column.
- **L14** Course page: `.course-layout` in `global.css`, both course index pages (all courses), sticky sidebar from 1024px, above the lessons on narrow screens; level shown in the page language; `expandí` and missing accents fixed in `es.json`. Checked in the browser: C and Java (en) at 1440, Git at 1024, JavaScript at 375 (no overflow).
- **L15** (2026-12-27, user): "Agrupalas por módulo". Done for every course: `getLessonModules` in `src/utils/roadmap.ts` flattens the course roadmap, both course index pages render one `.lesson-module` section per module, card titles are `h4` under them. Rendered counts (es and en): C 11 modules / 44 lessons, Java 8 / 23, JavaScript 4 / 11, Git 3 / 6.
- **L16** (2026-12-27) Films 03, 06, 09, 12, 14, 15, 18, 27 and 35 corrected or extended to match their lessons; key moments checked in the browser, not full playback. Full suite 2151/2151, `astro check` 0 errors, build 712 pages.
- **L17** (2026-12-27, user): "Cuando termines todo, quiero que subas todos los cambios." Pushed on `feat/course-page-and-c-content`. `.atl/` left out: the repository is public and the regenerated registry adds descriptions of internal skills.
- **L18** (2026-12-27, user): "Empezá con algoritmia". Authorizes T1-T8. Order of deliveries: T1, T3, T5, T2, T4, T6, T7, T8. Publishing still needs its own approval.
- **L19** Lessons are renumbered per delivery, because the curriculum test does not allow gaps. T1: N1 is lesson 3 and N2 is lesson 16; 191 "lesson N" mentions updated by script, 6 by hand. Films of N1 and N2 delegated to two parallel writers (independent, disjoint files); everything else inline.
- **L20** T1 done, local commits on `feat/c-algorithmics`, not published. Lessons 3 and 16 (es, en), 2 quizzes of 15 questions, 2 projects, 8 trivia questions, pseudocode in lessons 9 to 14, 2 films. Film 16 had tracks crossing modules they do not visit; rearranged and pinned by a test. Checks: suite 1573 + 627 pass, lesson programs compile without warnings, `astro check` 0 errors. Every film step seen in Spanish (film 16 steps 1, 2, 3 and 5 before the track fix), one step of each in English.
- **L21** Finding: the 80 animation thumbnails still use the old terracotta and green palette instead of the current site tokens. Out of scope here.
- **L22** (2026-12-27, user): "Realiza estos pasos en orden y después detente: 1. Lecciones de corte de control y de apareo y mezcla 2. Lecciones de archivos: procesamiento secuencial, archivos maestros e indexados 3. Lección de matrices y tablas estadísticas 4. Lección de ordenamiento eficiente y más práctica de recursividad 5. Lecciones de listas circulares y dobles, notación postfija y árboles AVL". Covers T3, T5, T2, T4 and T6; then stop. T7 and T8 are not part of it.
- **L23** All ten remaining lessons were numbered in one pass, so the course went from 46 to 56 lessons once. New test: every "lesson N" mention next to a lesson link carries its current number. Spanish text, quizzes, projects and trivia inline; the English version and the film of each lesson delegated, one writer per lesson, disjoint files. The example output of every project comes from a reference program.
- **L24** T3, T5, T2, T4 and T6 done, local commits on `feat/c-algorithmics`, not published. Course at 56 lessons (es, en), 10 new quizzes (15 or 16 questions), 10 projects, 34 trivia questions, 10 films; `recursividad` gained digit recursion, two exercises and two quiz questions. Every film step seen in Spanish by jumping to its end; two films corrected (sentinel label, tree edges over the numbers); not seen as continuous playback. Checks: 1089 film tests, 1376 other tests, the C compile test and `astro check` pass.
