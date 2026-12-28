# Login and quiz progress (Supabase)

Signed-in visitors (GitHub login) get their quiz answers and score saved in
the Supabase table `quiz_progress`. The site stays static on GitHub Pages: the
browser talks to Supabase directly with the publishable key, and row-level
security limits every learner to their own rows.

Without the two `PUBLIC_SUPABASE_*` variables the site builds and quizzes work
as before, with no login UI.

## One-time setup

The project is `nygohxuqczoegsbzazld` (Free plan). The Supabase CLI is a dev
dependency (`npx supabase ...`); `config.jsonc` holds the auth settings (site
URL, redirect URLs, GitHub provider) and `migrations/` the schema.

1. **Log in and link.** `npx supabase login`, then
   `npx supabase link --project-ref nygohxuqczoegsbzazld`.
2. **Create a GitHub OAuth app.** GitHub → *Settings → Developer settings →
   OAuth Apps → New OAuth App*:
   - Homepage URL: `https://facundouferer.ar`
   - Authorization callback URL: `https://nygohxuqczoegsbzazld.supabase.co/auth/v1/callback`
   Generate a client secret, then put both values in `supabase/.env.local`
   (git-ignored): `SUPABASE_AUTH_EXTERNAL_GITHUB_CLIENT_ID=` and
   `SUPABASE_AUTH_EXTERNAL_GITHUB_SECRET=`.
3. **Push the schema.** `npx supabase db push --remote --dry-run`, review, then
   `npx supabase db push --yes --remote`.
4. **Push the auth settings.** The CLI does not read `supabase/.env.local` for
   hosted pushes, so load it into the shell for that command:
   `set -a && . supabase/.env.local && set +a && npx supabase config push --yes`.
   The other auth settings in `config.jsonc` mirror the hosted project's
   current values, so the push only changes the site URL, redirect URLs and
   the GitHub provider.
5. **Local development.** A root `.env` (git-ignored) with
   `PUBLIC_SUPABASE_URL=https://nygohxuqczoegsbzazld.supabase.co` and
   `PUBLIC_SUPABASE_PUBLISHABLE_KEY=<publishable key>`, then `npm run dev`.
   Never use the secret or `service_role` key in the site.
6. **Give them to the build.** GitHub repository → *Settings → Secrets and
   variables → Actions → Variables* (variables, not secrets: both values are
   public by design):
   - `PUBLIC_SUPABASE_URL`
   - `PUBLIC_SUPABASE_PUBLISHABLE_KEY`
7. **Start the keep-alive.** Actions → *Supabase keep-alive* → *Run workflow*
   once to check it answers `1`.

## Keep-alive

Supabase pauses Free projects after a week without activity.
`.github/workflows/supabase-keepalive.yml` calls the `public.keepalive()`
database function every three days. GitHub disables scheduled workflows in a
public repository after 60 days without commits; if that happens, re-enable it
from the Actions tab.

## Trivia stats and ranking

Course trivia ("Preguntados") lives entirely in the repository
(`src/data/trivia/`): the database never stores questions or course content.
Migration `migrations/20261219000000_trivia_stats.sql` adds only counters:

- **`public.trivia_stats`**: one row per learner and course (games, answered,
  correct, points, best streak, best game, medals). Row-level security lets a
  learner read their own rows; nobody has insert, update or delete grants.
- **`public.record_trivia_game(...)`**: the only write path (`security
  definer`, signed-in users only). It rejects impossible numbers (answered
  1..120, correct <= answered, points <= answered x 600 + medals x 250, streak
  <= correct, medals 0..6) and any second game recorded within 10 seconds.
- **`public.get_trivia_ranking(p_limit)`**: public ranking (`anon` and
  `authenticated` may call it, limit clamped to 1..100). It returns only
  position, GitHub username, avatar, scores and an `is_me` flag, never user
  ids or emails, and skips users without a GitHub username.

The score is `round(1000 x (trivia accuracy + quiz average) / 2)` with trivia
accuracy `correct / max(answered, 50)` and quiz average = average graded
lesson-quiz score / 10. `src/data/trivia/score.ts` holds the same formula for
Mi progreso; `tests/trivia-score.test.mjs` checks the SQL uses the same
constants.

`migrations/20261227000000_trivia_new_courses.sql` extends the accepted courses to
Python, SQL, TypeScript, C# and C++. Until it is applied, those games can be played
but `record_trivia_game` rejects them, so they are not saved.

Applying migrations is the owner's step: review it with
`npx supabase db push --remote --dry-run`, then `npx supabase db push --yes --remote`.
Until the first one is applied the game still works; saving, Mi progreso stats and the
ranking show their error or empty states.
