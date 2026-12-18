# Quiz progress with login (Supabase)

Objective: let visitors sign in with GitHub and keep their quiz progress in a database.
Branch: `feat/quiz-progress-supabase` · Delivery: ask-on-risk · Runner: `npm test` (`node --test`) + `npx astro check`.

## Specs

- **S1** — "quiero que uno pueda logearse en mi sitio". Sign in and sign out with GitHub (Supabase Auth OAuth), reachable from the site header in ES and EN.
- **S2** — "para poder guardar su avance en la resolución de examenes en mi sitio y quiero que ese avance quede guardado en la base de datos". For a signed-in user, quiz answers are saved to Supabase as they are chosen, the score is saved when they press Calificar, and both are restored when the quiz page is reopened. Retry clears the saved progress.
- **S3** — "quiero que todo sea gratuito". Supabase Free plan, site stays on GitHub Pages; no paid service.
- **S4** — "vamos a resolver las pausas semanales con algun recurso de github". A scheduled GitHub Actions workflow pings the Supabase project so the free project is not paused for inactivity.
- **S5** — Security (derived from S2): each user can only read and write their own rows (RLS on `auth.uid()`); the browser only holds the publishable key.
- **S6** — *Assumption:* when the Supabase variables are not configured (local dev, forks), the site builds and quizzes work exactly as before, with no login UI.
- **S8** — "quiero que haya un página del usuario que muestre su avance." A page for the signed-in learner listing their saved quiz progress (started and graded quizzes, score, link to each quiz), reachable from the header; signed-out visitors get a sign-in prompt. *Assumption:* grouped by course, ES with EN counterpart, not indexed by search engines.
- **S7** — Setup guide for the owner: Supabase project, SQL migration, GitHub OAuth app, redirect URLs, repository variables.

## Tasks

| ID | Specs | Route | Status | Commit |
|----|-------|-------|--------|--------|
| T1 | S2, S6 | inline | done (RED→GREEN, 10 tests) | 7af9a39 |
| T2 | S1, S2, S5, S6 | inline | done (astro check 0 errors) | ace9c11, 24b5828 |
| T3 | S3, S4, S5, S7 | inline | done; migration 1 applied to hosted | 3a89193 |
| T5 | S8 | inline | done (RED→GREEN 9 + 7 page tests; astro check 0; dev server 200 + noindex; browser check by user) | next commit |
| T4 | S1, S2, S5, S7 | inline | done: both migrations + auth config on hosted, verified by user in browser | 54d11b0 |

- T1 — Pure progress module (`src/data/activities/progress.ts`): activity key, row mapping, sanitizing stored answers; tests.
- T2 — Supabase client, header auth control, quiz page save/restore, i18n ES/EN.
- T3 — SQL migration with RLS, keep-alive workflow, deploy env vars, setup docs, AGENTS.md.

Route evidence: no writer trigger (units are sequential and depend on each other). Risk: item 2 (auth, RLS) and item 5 (CI workflows, new dependency) → independent verifier at the feature end.

## Log

- **L1** (2026-12-17) — User request verbatim: "quiero que uno pueda logearse en mi sitio para poder guardar su avance en la resolución de examenes en mi sitio y quiero que ese avance quede guardado en la base de datos. que debo hacer para configurar todo eso."
- **L2** (2026-12-17) — "quiero que todo sea gratuito"
- **L3** (2026-12-18) — Neon evaluated and rejected: Neon Auth keeps the session in third-party cookies on `*.neon.tech`, which Safari ITP blocks on a static site. Cloudflare evaluated: needs moving DNS.
- **L4** (2026-12-18) — "Entonces vamos por Supabase y vamos a resolver las pausas semanales con algun recurso de github"
- **L5** (2026-12-18) — User pasted Supabase onboarding instructions (project ref `nygohxuqczoegsbzazld`; plan first, OK before anything reaches the hosted project) and chose "directamtne sobre el proeycto hosteado".
- **L6** (2026-12-18) — Full suite: 8 failures, all pre-existing on main (verified in a temp worktree of 7681697). Supabase CLI 3.7.0 needed `npm install --include=optional` for its darwin-arm64 binary; `supabase init` wrote `config.jsonc` (auth: site_url, redirect globs, GitHub provider via env()). Creating `.env` files is permission-denied for the agent: the user creates them.
- **L7** (2026-12-18) — User OK: migration 20261218000000 applied to hosted; verified keepalive 200, anon 401 on select/insert, advisors clean. Independent review (3 lenses + refuters) confirmed 2 minor defects: grade lost while progress loads; unbounded rows per user. Fixed in one batch (grade disabled until load, no overwrite of in-load answers; migration 20261218034926 with key format, 4 KB answers, 500-row trigger; email provider off). Recheck: both fixed; residual minors accepted (no load timeout, soft 500 cap under concurrency).
- **L8** (2026-12-18) — Auth config pushed with real GitHub credentials (earlier attempts had empty `supabase/.env.local` values). User verified in the browser: "funciona, guarda los datos." GitHub Actions variables `PUBLIC_SUPABASE_URL` and `PUBLIC_SUPABASE_PUBLISHABLE_KEY` set on the repository. Remaining: push and PR (user decision).
- **L9** (2026-12-18) — "antes de eso quiero que haya un página del usuario que muestre su avance." (before push/PR)
- **L10** (2026-12-18) — Progress page: /mi-progreso and /en/my-progress (noindex via new optional BaseLayout prop, not in sitemap), course cards with graded/total and average, quiz items with status tags, states loading/signed-out/unavailable/empty/error/ready; header link created by JS only when signed in (static nav HTML unchanged for the i18n snapshot). Chrome extension not connected: in-browser check left to the user.
