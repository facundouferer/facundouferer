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
