# Course trivia ("Preguntados"), progress and ranking

Objective: a playful per-course trivia game with ≥100 random questions per course, stats in Mi progreso, and a public ranking on the courses section.
Branch: `feat/course-trivia` (stacked on `feat/immersive-animations`) · Delivery: ask-on-risk · Tests: `npm test`, `npx astro check`, `npx astro build`.

## Specs

- **S1** Game: "quiero que en cada curso haya un juego estilo preguntados que sea muy lúdico y tenga preguntas al azar que te va tirando las preguntas y vas colocando la respuesta con opciones, verdadero o falso, etc." One game per course (`/cursos/<course>/preguntados`, `/en/courses/<course>/trivia`): category wheel, random unseen questions, single-choice / true-false / code-output questions, timer, 3 lives, streak multiplier, crown → category medal, win by collecting all medals, explanation after each answer, reduced-motion and keyboard support. Organic design.
- **S2** Content: "Es necesario que por cada curso haya por lo menos 100 preguntas" — bilingual es/en banks in `src/data/trivia/<course>/<category>.ts`, grounded in the course lessons, validated by `tests/trivia-banks.test.mjs`.
- **S3** Progress: "que el avance del preguntados se va en Mi Progreso como las estadísticas de preguntas por curso y el puntaje total del jugador." Per-course trivia stats (games, answered, correct, accuracy, points, best streak) and the player's total score in Mi progreso / My progress.
- **S4** Ranking: "en la sección cursos haya un ranking de las personas que más puntos tienen y son usuarios del sitio y que esa puntuación se saca de sacar un promedio de lo sacado en el preguntados y lo sacado en los cuestioanrios de las lecciones." Public ranking on `/cursos` and `/en/courses` showing GitHub @username + avatar (owner decision). Score = round(1000 × (triviaPct + quizPct) / 2), triviaPct = correct / max(answered, 50), quizPct = average graded lesson-quiz score / 10; a missing component counts as 0. *Assumption:* global ranking (not per course); the 50-question floor is an assumption against flukes.
- **S5** Storage: "El contenido de todo se debe guardar en el proyecto para no ocupar espacio de la base de datos con el conteido de cursos o preguntas." Supabase stores only per-user/course counters (`trivia_stats`), written through a validated RPC; the ranking is a SECURITY DEFINER function returning only username, avatar and scores. Without Supabase configured the game is fully playable and the ranking/stats are hidden.

## Tasks

- [x] T1 (S2) Question banks: 22 category fragments, write → adversarial verify → fix — delegated (parallel units)
- [x] T2 (S1) Game engine (pure, tested) + page + UI + entry on course page — delegated writer
- [x] T3 (S3-S5) Migration, sync, Mi progreso, ranking, docs — delegated writer (after T2: shares i18n/global.css)
- [x] T4 Verification: suite, astro check, build, visual, independent security review of the migration (Risk item 2)
- [ ] T5 Apply the migration to the hosted Supabase project — needs owner OK

## Log

- **L1** (2026-12-18, user, verbatim): "antes de eso vamos a agregar una funcionalidad más. quiero que en cada curso haya un juego estilo preguntados que sea muy lúdico y tenga preguntas al azar que te va tirando las preguntas y vas colocando la respuesta con opciones, verdadero o falso, etc. Es necesario que por cada curso haya por lo menos 100 preguntas y que el avance del preguntados se va en Mi Progreso como las estadísticas de preguntas por curso y el puntaje total del jugador. También quiero que en la sección cursos haya un ranking de las personas que más puntos tienen y son usuarios del sitio y que esa puntuación se saca de sacar un promedio de lo sacado en el preguntados y lo sacado en los cuestioanrios de las lecciones. El contenido de todo se debe guardar en el proyecto para no ocupar espacio de la base de datos con el conteido de cursos o preguntas."
- **L2** (2026-12-18) Owner decision: ranking identifies people by "Usuario de GitHub (Recommended)" — @username and avatar, everyone with a score appears.
- **L3** Route: content as 22 parallel units (disjoint files); app as two sequential writers (shared i18n and global.css). Risk: item 2 (SECURITY DEFINER, RLS, public data exposure) → independent verifier. Types, bank stubs, category map and `tests/trivia-banks.test.mjs` (RED) written by the parent.
- **L4** Content: 470 questions (c 120, git 115, java 120, javascript 115); every fragment fact-checked adversarially, 24 findings fixed. Note: lesson java `07-constructores-y-encapsulamiento` still states `super()`/`this()` must be the first statement, outdated since Java 25 (JEP 513); the trivia question is scoped "hasta Java 24".
- **L5** Security review (Risk item 2): BLOCKER fixed — ranking identity read from `auth.identities` (GitHub provider) instead of client-editable `raw_user_meta_data`; deleted/banned users excluded. Accepted risks: scores are client-reported (M1, needs server sessions); the ranking query is uncached (M2).
- **L6** Play-test (headless Chrome CDP, desktop + mobile + reduced motion): full games played, crown/medal, game over, `trivia:game-end`, no console errors. Fixed: empty pill in Mi progreso (template nesting), HUD points label, touch sticky hover, mobile code wrap.
- **L7** Checks: npm test 2138 pass / 8 fail (the same 8 pre-existing; i18n snapshot diff identical on base b01aaa4); astro check 0 errors; build 712 pages. The migration is NOT applied to the hosted project: until it is, the ranking shows its error state and games are not saved.
