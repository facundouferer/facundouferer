# AGENTS Guide for `facundouferer`

This file is the operating guide for coding agents working in this repository.
Follow it as the default unless a user request explicitly overrides it.

## 1) Project Snapshot

- Stack: Astro 6 + TypeScript (`"type": "module"`, strict TS config).
- Package manager: npm (`package-lock.json` is present).
- Node requirement: `>=22.12.0`.
- Source root: `src/`.
- Primary file types: `.astro`, `.ts` (if added), static assets.
- Design system: **Organic** (`Organic/`), documented in `DESIGN.md`, implemented
  in `src/styles/global.css`. All UI work derives from it — see §6.6.

## 2) Repository Rules Discovery

- Checked for Cursor rules in `.cursor/rules/`: not found.
- Checked for `.cursorrules`: not found.
- Checked for Copilot rules in `.github/copilot-instructions.md`: not found.
- Conclusion: this file is the current canonical agent guidance in-repo.

## 3) Install & Run Commands

Run all commands from repository root.

- Install deps: `npm install`
- Dev server: `npm run dev`
- Build: `npm run build`
- Preview: `npm run preview`
- Astro CLI help: `npm run astro -- --help`

Optional login and quiz progress (Supabase): set `PUBLIC_SUPABASE_URL` and
`PUBLIC_SUPABASE_PUBLISHABLE_KEY` in `.env` (local) and as GitHub Actions
variables (deploy). Without them the site has no login UI and quizzes keep
working. Setup, schema (`supabase/migrations/`) and the keep-alive workflow are
described in `supabase/README.md`; tests: `tests/quiz-progress.test.mjs`,
`tests/quiz-progress-setup.test.mjs`.

## 4) Build / Lint / Test Command Matrix

### Build

- Full production build: `npm run build`

### Lint / Static checks

- No dedicated lint script exists in `package.json`.
- No ESLint/Prettier/Biome configuration was found.
- Use Astro checks directly when validating code quality:
  - `npm run astro -- check`
- If a lint tool is introduced later, add scripts in `package.json` and update this file.

### Tests

- Test runner: Node built-in test runner (`node --test`).
- Run all tests: `npm test`
- Validation baseline for every change: `npm test` + `npm run astro -- check`.

### Running a single test (important)

- File-level test execution: `node --test tests/path/to/file.test.mjs`
- Name-filtered execution: `node --test --test-name-pattern "name" tests/path/to/file.test.mjs`

## 5) Mandatory Agent Workflow

1. Read `package.json` scripts before running commands.
2. Prefer the smallest validating command first (`astro check`, targeted tests when available).
3. Do not invent scripts in instructions; either use existing commands or add scripts explicitly.
4. After changing behavior/UI, run at least one verification command.
5. When adding a new tool (lint/test), update this AGENTS.md immediately.
6. Enforce TDD for all agent work: write/update failing tests first, implement, then make tests pass.
7. Add error-reduction mechanisms in each task: input validation, safe defaults, and explicit failure handling where relevant.

## 6) Code Style Guidelines

### 6.1 Imports and modules

- Use ESM import/export style only.
- Keep imports at the top of frontmatter (`---`) in `.astro` files.
- Order imports by locality:
  1) framework/library imports,
  2) internal modules/components,
  3) static assets.
- Prefer explicit relative paths (current project uses relative imports).
- Do not leave unused imports.

### 6.2 Formatting

- Follow existing formatting in repository files:
  - semicolons in JS/TS statements,
  - single quotes for strings in script sections,
  - tabs used in `.astro` markup/style indentation.
- Preserve line-wrapping conventions already present in touched files.
- Keep files clean and minimal; avoid style-only churn.

### 6.3 TypeScript and types

- TS config extends `astro/tsconfigs/strict`; treat strictness as required.
- Prefer explicit types at module boundaries (function params/returns, public objects).
- Avoid `any`; use unions, generics, `unknown`, or narrowed custom types.
- Narrow nullable/unknown values before use.
- Model props data structures with `type`/`interface` when non-trivial.

### 6.4 Naming conventions

- Astro components/layouts: `PascalCase.astro` (e.g., `Welcome.astro`, `Layout.astro`).
- Route files in `src/pages`: file-system routing names; keep route intent clear.
- Variables/functions: `camelCase`.
- Constants: `UPPER_SNAKE_CASE` only for true constants.
- CSS ids/classes: descriptive, stable names; avoid meaningless abbreviations.

### 6.5 Astro component conventions

- Put JS/TS logic inside frontmatter block at top.
- Keep markup declarative; avoid excessive inline logic in templates.
- Prefer component composition over duplicated markup.
- Keep `<style>` blocks scoped and close to component usage unless global is required.
- For assets, import and reference via `asset.src` pattern as used in existing code.

### 6.6 CSS and UI rules — Organic Design System (MANDATORY)

**`DESIGN.md` is the design contract for this repository. Read it before writing
or modifying any component, page, layout, or style.**

All design decisions — color, typography, spacing, radius, elevation, component
markup, interaction states, iconography — MUST be derived from the **Organic**
design system in `Organic/`. Its runtime implementation for this Astro site is
`src/styles/global.css`, imported once from `src/layouts/BaseLayout.astro`.

Non-negotiable rules:

- Do not invent visual design. Consult `Organic/readme.md` and the matching
  reference page in `Organic/components/*.html` or `Organic/foundations/*.html`
  (plain HTML — view source and copy the markup) before building UI.
- Use only design-system tokens: `var(--color-*)`, `var(--font-*)`,
  `var(--space-*)`, `var(--radius-*)`, `var(--shadow-*)`. Never hard-code a hex,
  a font family, or a px value a token already carries.
- Use the existing system classes (`.btn*`, `.tag*`, `.card*`, `.input`, `.nav*`,
  `.elev-*`, `.washed`, `.container`, `.section`, `.kicker`, `.section-title`,
  `.badge`) instead of parallel one-off classes.
- New shared classes go in `src/styles/global.css`, not into a component
  `<style>` block. New tokens go in the single `:root` block there. Never create
  a second `:root` token block.
- Accent-colored text at body size uses `--color-accent-700` (the base accent is
  ~3:1 against the ground — chrome and large text only).
- Keep themed interaction states: accent-ramp hover/pressed, the 2px
  `:focus-visible` accent ring, accent `::selection`, `0.45` disabled opacity.
- Wrap every content photograph in `.washed`.
- **All graphics come from Organic, not just components.** Icons are Lucide at
  `stroke-width: 2.75`; illustrations, diagrams, inline SVG, OG cards and slide
  visuals use the Organic palette, rounded geometry and the Caprasimo/Figtree
  pairing. Never introduce a second palette, display face or icon set. See
  `DESIGN.md` §6.
- Component-local `<style>` blocks are for layout unique to that component only —
  never to restyle a system class.
- Keep responsive behavior intentional; include mobile breakpoints where needed.

If a needed component is documented in `Organic/` but not yet in
`src/styles/global.css` (`.field`, `.radio`, `.seg`, `.table`, `.dialog`,
`.btn-block`), port it from `Organic/styles.css` rather than reimplementing it.

If the design system genuinely cannot express what the task requires, say so and
propose a token/class addition — do not silently diverge.

### 6.7 Error handling and resilience

- Do not swallow errors silently.
- For server-side logic/endpoints (if added), return meaningful HTTP status codes.
- Include actionable context in thrown errors/logs.
- Fail fast on invalid inputs; validate before processing.
- Handle absent/nullable data explicitly.

### 6.8 Accessibility and semantics

- Use semantic HTML elements first.
- Ensure images have appropriate `alt` text (empty `alt` only for decorative images).
- Keep heading hierarchy meaningful.
- Ensure interactive elements are keyboard accessible.

### 6.9 Content collection conventions (`articles` and `projects`)

These rules are mandatory whenever an agent is asked to create or update portfolio content.
Do not improvise fields, filenames, or locale strategy. Follow the existing content model exactly.

#### Articles (`src/content/articles`)

- Articles are **locale-split files**, not a single shared file:
  - Spanish file: `src/content/articles/<slug>.es.md`
  - English file: `src/content/articles/<slug>.en.md`
- Both files must share the same public `slug`.
- The filename suffix controls the locale convention, and frontmatter must also match it:
  - `.es.md` → `lang: es`
  - `.en.md` → `lang: en`
- Unless the user explicitly requests a single-language publication, always create **both locales**.
- Do **not** add fallback copy like “This article is available in English only” unless the user explicitly asks for it.
- The Spanish route `/articulos/<slug>` must contain real Spanish body content.
- The English route `/en/articles/<slug>` must contain real English body content.
- Do not leave the Spanish article body in English or vice versa.

Required article frontmatter fields:

```md
---
title: 'Spanish title'
slug: 'article-slug'
date: 2026-04-21
author: 'Facundo Uferer'
category: 'AI Strategy'
tags:
  - AI
  - Strategy
excerpt: 'Spanish excerpt'
readingTime: 6
lang: 'es' # or 'en'
published: true
featured: false
---
```

Article authoring rules:

- Keep `slug` identical in both locale files.
- Keep `date`, `category`, `tags`, `readingTime`, `published`, and `featured` aligned across both locales unless the user explicitly requests otherwise.
- `title` and `excerpt` are locale-own fields — each file contains the value in its own language. The `.es.md` file has `title`/`excerpt` in Spanish; the `.en.md` file has them in English. Do NOT use bilingual fields (no `title_en`/`excerpt_en`).
- Start the article body with a Markdown image right after frontmatter.
- Use an article image under `/img/articles/*.png`.
- If there is no specific image, use the default placeholder:
  - Spanish: `![Imagen por defecto del articulo](/img/articles/imagenotfound.png)`
  - English: `![Default article image](/img/articles/imagenotfound.png)`
- Prefer the same image asset for both locale files, with localized alt text.
- Write in Markdown, not raw HTML, unless there is a strong reason.
- Use headings, lists, blockquotes, and links with valid Markdown syntax.
- When adding emphasis with `**bold**`, highlight only core ideas, contrasts, or conclusions. Do not overuse bold.
- Keep references as proper Markdown bullet lists:
  - good: `- [Source name](https://...)`
  - bad: broken links, half-written bullets, malformed list syntax
- Preserve the editorial tone of the repository: concise, idea-driven, technical, and readable.

Article verification checklist:

- Confirm both locale files exist.
- Confirm both files render real localized body copy.
- Confirm both files include a top image reference.
- Confirm the slug is shared and the locale suffix/frontmatter pairing is correct.
- Update tests that hardcode article counts or file lists when adding/removing articles.

Useful article verification commands:

- `npm test -- tests/issue-10-content-schema.test.mjs`
- `npm test -- tests/issue-14-articles-listing.test.mjs`
- `npm test -- tests/issue-15-article-layout.test.mjs`
- `npm test -- tests/issue-18-initial-articles-content.test.mjs`
- `npm test -- tests/issue-28-localized-article-routing.test.mjs`
- `npm run astro -- check`

#### Projects (`src/content/projects`)

- Projects are **single files with bilingual frontmatter**, not locale-split files.
- Create one file per project:
  - `src/content/projects/<slug>.md`
- The filename should match the slug in kebab-case whenever possible.
- Do not create separate `.es.md` / `.en.md` project files unless the schema changes first.

Required project frontmatter fields:

```md
---
slug: 'project-slug'
title: 'Titulo en español'
title_en: 'English title'
category: 'AI Engineering'
description: 'Descripcion corta en español'
description_en: 'Short English description'
challenge: 'Desafio principal en español'
challenge_en: 'Main challenge in English'
aiRole: 'Rol de la IA en español'
aiRole_en: 'AI role in English'
tags:
  - Astro
  - TypeScript
image: '/img/projects/project-image.png'
liveUrl: 'https://example.com/'
featured: false
published: true
archived: false
---
```

Project authoring rules:

- `title` / `description` / `challenge` / `aiRole` are Spanish fields.
- `title_en` / `description_en` / `challenge_en` / `aiRole_en` are English fields.
- All bilingual fields are required. Do not leave English empty.
- `liveUrl` must be a valid absolute URL.
- `image` must point to an existing project asset under `/img/projects/`.
- Add the corresponding image file in `public/img/projects/` if needed.
- Keep tags concise and real; do not stuff keywords just to make the card look busy.
- Use `featured: true` only when the user explicitly wants the project highlighted on the homepage or the project clearly belongs in the featured pair.
- Use `archived: true` only for projects that should remain visible but marked as archived.
- Body copy below frontmatter should be short and factual:
  - one concise summary paragraph is enough
  - add a verification note only if it adds real operational value (for example, redirect or status validation)
- Do not invent extra frontmatter keys without updating `src/content.config.ts` and any affected tests/components.

Project verification checklist:

- Confirm the file matches the schema in `src/content.config.ts`.
- Confirm the image asset exists.
- Confirm `liveUrl` is syntactically valid.
- Confirm bilingual fields are complete.
- Update tests that hardcode project counts or asset lists when adding/removing projects.

Useful project verification commands:

- `npm test -- tests/issue-10-content-schema.test.mjs`
- `npm test -- tests/issue-12-featured-projects.test.mjs`
- `npm test -- tests/issue-13-projects-catalog.test.mjs`
- `npm test -- tests/issue-19-project-assets.test.mjs`
- `npm test -- tests/issue-21-go-to-brazil-link.test.mjs`
- `npm run astro -- check`

#### Courses and Lessons (`src/content/courses/`)

- Course index files are **single files with bilingual frontmatter** (same pattern as projects):
  - `src/content/courses/<slug>/index.md`
- Lesson files are **locale-split** (same pattern as articles):
  - `src/content/courses/<slug>/<kebab-slug>.es.md`
  - `src/content/courses/<slug>/<kebab-slug>.en.md`
- The filename must include the locale suffix (`es` or `en`); the loader glob is `**/*.+(es|en).md`.
- Lessons use kebab-case filenames. Spaces in filenames are not allowed.
- Both locale files must share the same `slug` and `course` fields in frontmatter.
- `title` and `description` are locale-own fields — each file contains the value in its own language.
- `order` controls lesson sequencing within a course.
- The `lang` field must match the file suffix: `lang: es` for `.es.md`, `lang: en` for `.en.md`.

Required lesson frontmatter fields:

```md
---
course: 'git'
slug: '01-el-principio-con-git'
title: 'El principio con Git'
description: 'Primeros pasos con Git'
order: 1
lang: 'es'
published: true
---
```

Required course index frontmatter fields:

```md
---
slug: 'javascript'
title: 'JavaScript desde Cero'
title_en: 'JavaScript from Zero'
description: 'Aprendé JavaScript desde los fundamentos'
description_en: 'Learn JavaScript from the fundamentals'
technology: 'JavaScript'
difficulty: 'Principiante'
image: '/img/courses/javascript/logo.svg'
published: true
featured: true
---
```

- `title` / `description` are Spanish fields; `title_en` / `description_en` are English fields.
- Course images live under `public/img/courses/<slug>/logo.svg`.
- Keep lesson body copy factual and concise; prefer examples over theory.
- When adding a course, create the directory, `index.md`, and at minimum the `.es.md` lessons. English lessons may follow later.
- Update tests that hardcode course/lesson counts when adding or removing courses.

Curriculum sequencing (MANDATORY):

- A lesson may only use concepts taught in that lesson or in earlier lessons of
  the same course. Sequencing is decided by the lesson frontmatter `order`, not by
  the filename prefix or the `slug` prefix (they can differ, e.g.
  `08-constructores-y-encapsulamiento.es.md` has slug
  `07-constructores-y-encapsulamiento` and `order: 9`).
- This applies to everything in the lesson: prose, code examples, exercises,
  inline SVG diagrams and captions. Example code must not use syntax, APIs or
  techniques from later lessons (e.g. no `throw`/`try`/`catch` before the
  exceptions lesson, no `extends` before the inheritance lesson).
- The same rule applies to a lesson's activities (projects and quizzes): content
  must relate directly to that lesson and must not show, require or ask about
  content from future lessons. Prior lessons may be assumed as known.
- Before writing a lesson example or an activity, list the course lessons by
  `order`, read the target lesson, and check the titles of the following lessons
  to know what is still off-limits.
- If a later topic is genuinely needed to explain something, do not use it: pick
  an alternative built from known concepts (e.g. validate with `if` and return a
  `boolean` instead of throwing) and, at most, add a short forward reference with
  a link to the lesson where that topic is taught.

Optional course roadmap (`roadmap` field, mindmap-style learning path):

- A course's `index.md` MAY declare a `roadmap` field: an array of module
  nodes rendered as a collapsible tree (`CourseRoadmap.astro`) at the top of
  the course page, between `.course-header` and `.lessons-section`, in both
  locales. A course with no `roadmap` field renders nothing there — no
  heading, no empty block. The Java and Git courses have one today; other
  courses are unaffected. The Git curriculum (six lessons, order and roadmap) is
  pinned by `tests/courses-git-curriculum.test.mjs`. The C course ("C — De Cero a
  Profesional", 56 lessons in 11 modules) has a roadmap too:
  its order, required topics per lesson and sequencing bans (no pointer declarations
  before lesson 31, no `->` before 32, no `malloc` before 34, no arrays before 21,
  no `struct` before 25) live in `tests/helpers/c-curriculum.mjs` and
  `tests/courses-c-curriculum.test.mjs`. The course uses ISO C23 with
  `gcc -std=c23 -Wall -Wextra -Wpedantic`; every complete program in a C lesson is
  compiled by `scripts/check-c-examples.mjs` (a ```` ```c ```` block with `main`;
  wrong-on-purpose programs go after `<!-- c-check: skip -->`) and the test
  `tests/c-examples-compile.test.mjs` runs it when a C compiler is installed.
- The Python, SQL, TypeScript, C# and C++ courses share one curriculum file,
  `tests/helpers/language-courses-curriculum.mjs` (modules, slugs and order; lesson
  N is `NN-<slug>.<lang>.md`), pinned by `tests/courses-new-languages.test.mjs`.
  `node scripts/check-course-examples.mjs <course> [file.md ...]` runs their code
  examples and compares stdout with the ```` ```text ```` fence that follows a
  `Salida:` / `Output:` line; its header documents the `<!-- check: ... -->` markers
  (`skip`, `compile`, `stdin`). The SQL blocks of a lesson share one SQLite
  database. The test skips C# examples because they are slow: run the script.
- Each node is bilingual: `title` (Spanish) / `title_en` (English), plus
  optional one-sentence `description` / `description_en`.
- Each node declares EITHER `lessons` (a flat list of lesson frontmatter
  `slug`s, not filenames — they can differ, see above) OR `children` (a
  nested list of further module nodes), never both and never neither. The
  schema (`roadmapNodeSchema` in `src/content.config.ts`, recursive via
  `z.lazy`) rejects a node that breaks this rule at build time.
- The flattened, depth-first sequence of every `lessons` slug across the
  whole roadmap MUST exactly equal that course's lessons sorted by `order` —
  the roadmap is required to follow the lesson order, not just reference
  every lesson. `resolveRoadmap` (`src/utils/roadmap.ts`) resolves a course's
  `roadmap` against `getLessonsForCourse`'s result for one locale and throws
  a descriptive `Error` (failing the build) when: a `lessons` slug does not
  match any published lesson, a slug is listed more than once, a published
  lesson is missing from the roadmap, or the flattened order does not match
  the lessons' `order` sequence.
- Author `lessons` slugs as a YAML block list (`- 'slug'`) so they stay easy
  to scan and diff; see `src/content/courses/java/index.md` for the full
  worked example (5 top-level modules, 3 of which nest submodules).
- `CourseRoadmap.astro` renders with native `<details>`/`<summary>`
  (keyboard-accessible, no JS): one outer disclosure for the whole roadmap,
  one per module/submodule folder (Lucide `folder`/`folder-open` icons,
  `stroke-width: 2.75`, swapped via `[open]` state — no JS), and lesson
  leaves as links showing the lesson's `order` badge plus title. Module
  labels show the numbered step path (`1`, `3.2`, ...) computed by
  `resolveRoadmap`. Shared tree classes (`.tree`, `.tree-root`,
  `.tree-folder`, `.tree-item`, ...) live in `src/styles/global.css`, tokens
  only — see DESIGN.md §4/§8 before adding to them.

Courses pages are at `src/pages/cursos/` (Spanish) and `src/pages/en/courses/` (English) mirroring the articles catalog pattern: catalog at `index.astro`, course detail at `[course]/index.astro`, lesson page at `[course]/[lesson].astro`. Components: `CourseCard.astro`, `CourseBreadcrumb.astro`, `LessonsList.astro`, `CourseRoadmap.astro` in `src/components/`. Navigation entries live in `src/config/site.ts` `NAVIGATION` (between Articles and About). All UI strings use `t('courses.*')` keys from `es.json`/`en.json`.

Useful courses/lessons verification commands:

- `npm test -- tests/courses-schema.test.mjs`
- `npm test -- tests/courses-helpers.test.mjs`
- `npm test -- tests/courses-filename-normalization.test.mjs`
- `npm test -- tests/courses-catalog.test.mjs`
- `npm test -- tests/courses-detail-routing.test.mjs`
- `npm test -- tests/site-nav-courses.test.mjs`
- `npm test -- tests/course-roadmap-schema.test.mjs`
- `npm test -- tests/course-roadmap-helper.test.mjs`
- `npm test -- tests/course-roadmap-component.test.mjs`
- `npm test -- tests/course-roadmap-pages.test.mjs`
- `npm test -- tests/course-roadmap-i18n.test.mjs`
- `npm test -- tests/courses-java-roadmap.test.mjs`
- `npm run astro -- check`

#### Activities (`src/content/activities`)

Practice activities are a **content collection** (not a static catalog), locale-split
per activity, mirroring the lesson filename convention:

- `src/content/activities/<course>/<lesson-slug>/<activity-slug>.<lang>.md`
- `lesson-slug` must match a lesson's frontmatter `slug` (not the lesson filename).
- Activity content follows the **curriculum sequencing** rule in "Courses and
  Lessons": only the lesson's own topics plus earlier lessons, never future ones.

The `activities` collection schema (`src/content.config.ts`) is
`z.discriminatedUnion('kind', [projectActivity, quizActivity])`, so `project` and
`quiz` activities each carry only their own fields:

- Shared base fields: `course`, `lesson`, `slug`, `title`, `description`, `order`,
  `lang` (`'es' | 'en'`), `published` (default `true`), `estimatedMinutes` (optional).
- `kind: 'project'` adds: `objectives: string[]`, `requirements: string[]`,
  `exampleOutput?: string`, `extensionChallenges?: string[]`, `deliveryTips?: string[]`.
  The markdown body is the project statement, rendered via `render(entry)`.
- `kind: 'quiz'` adds: `questions: QuizQuestion[]`, where `QuizQuestion` is itself a
  discriminated union on `kind` (`'single-choice' | 'true-false'`), so a new question
  kind (e.g. `multiple-select`) can be added later without touching existing
  questions. `single-choice` has `options: {id, text}[]` and `correctOptionId`;
  `true-false` has `correctAnswer: boolean`; both have `explanation`. Both also share
  an optional `code?: string` (a real multi-line snippet, YAML `|-` block scalar) and
  `codeLanguage` (defaults to `'java'`) — set `code` when a question is actually about
  a piece of code (renders as a real, syntax-highlighted code block below the
  question); keep short in-sentence mentions (`` `this` ``, `` `new` ``) as backticks
  in `prompt`/option `text`/`explanation` instead, never crammed `;`-joined
  statements in the prompt itself.

Helpers exported from `src/utils/activities.ts` (they operate on
`CollectionEntry<'activities'>[]` since this is a real collection, not a static
catalog):

- `getActivitiesForLesson(entries, course, lesson, locale)` — published activities
  for one lesson, sorted by `order`. Returns `[]` when none exist.
- `getActivityCountsForCourse(entries, course, locale)` — a `Record<lessonSlug,
  count>` map. Lessons without activities are absent from the map.
- `resolveActivityEntry(entries, course, lesson, slug, locale)` — one published
  activity by slug, or `undefined` (no throw).

Quiz grading is a **pure, framework-agnostic module**: `src/data/activities/grading.ts`
exports `isAnswerCorrect`, `gradeQuiz` (per-question `{questionId, answered,
correct}` results, `correctCount`/`totalCount`, and `scoreOutOfTen` normalized to 10
and rounded to one decimal), `formatScore` (Spanish decimal comma, e.g. `7,5 / 10`),
and `getCorrectAnswerLabel`. It has no Astro/DOM dependency, is unit-tested directly
(`tests/activities-grading.test.mjs`), and is imported both from the quiz detail
page's client `<script>` (for interactive grading) and from its Astro frontmatter
(to pre-render each question's correct-answer text server-side).

Where this renders:

- `LessonActivitiesAccess.astro` renders an "Actividades (N)" access next to the
  lesson title (`src/pages/cursos/[course]/[lesson].astro`), in the
  `.lesson-rail` next to the animations menu. It renders nothing when the lesson has no activities.
- `LessonsList.astro` (course page `src/pages/cursos/[course]/index.astro` and the
  lesson sidebar in `src/pages/cursos/[course]/[lesson].astro`, plus their English
  counterparts under `src/pages/en/courses/`) renders an activity-count `.badge`
  next to the animation-count badge, using the same Lucide
  `list-checks` icon as `LessonActivitiesAccess.astro` and the same
  `courses.activities.badge.one`/`.other` i18n keys for its accessible label. Fed
  by `getActivityCountsForCourse`; renders nothing when a lesson has no
  activities. English pages count only the English activities (today those of
  the Python, SQL, TypeScript, C# and C++ courses; C, Git and Java are Spanish-only).
- `src/pages/cursos/[course]/[lesson]/actividades/index.astro` and
  `src/pages/en/courses/[course]/[lesson]/activities/index.astro` — thin routes over
  `src/components/activities/ActivityListPage.astro`, the activity list
  for one lesson: lesson context, back link, and a card per activity (kind tag,
  title, description, estimated time). Only generated for lessons that have at
  least one published activity. Uses the same `.container.article-shell` width as
  article pages (`ArticleLayout.astro`) — see `src/styles/article-body.css`.
- `src/pages/cursos/[course]/[lesson]/actividades/[activity].astro` and
  `src/pages/en/courses/[course]/[lesson]/activities/[activity].astro` — thin routes over
  `src/components/activities/ActivityDetailPage.astro`, the activity
  detail page, also at the same `.container.article-shell` article width (no
  page-specific max-width override). `project` kind renders the markdown statement plus objectives/
  requirements/example-output/extension-challenges/delivery-tips. `quiz` kind
  renders each question as an accessible `<fieldset>`/`<legend>` radio group
  (`.radio`, ported from `Organic/styles.css` — see §6.6), stacked vertically via
  `.quiz-options { display: grid; }` (a `.radio` is `inline-flex`, so its container
  must lay out its children as a block/grid stack, matching the `.stack` pattern in
  `Organic/components/forms.html`'s radiogroup reference). When a question has
  `code`, it renders below the prompt via Astro's `<Code>` (`astro:components`),
  wrapped in an `.article-body` div so it reuses the same Shiki `pre`/`code` styling
  as lesson/article content — not a one-off style. Prompt, option text, the correct-
  answer label, and the explanation are all passed through
  `src/utils/renderInlineCode.ts` (escapes HTML, then turns `` `x` `` into
  `<code>x</code>`) via `set:html`, so short inline code mentions render properly
  too. The learner answers, presses "Calificar", and a client script (importing
  `grading.ts`) marks each question correct/incorrect/unanswered via `data-result`
  attributes (all label text is pre-rendered server-side and toggled with CSS,
  never written by the script, per the i18n rule below) and shows the score via
  `formatScore` (decimal point in English). "Reintentar" resets all state.
- Paths come from `src/utils/activityRoutes.ts` (`activityHref`, `activityListHref`);
  the language switch links the other locale only when the translation is published.

Quizzes in two locales (Python, SQL, TypeScript, C# and C++): one
`autoevaluacion-<lesson-slug>.{es,en}.md` per lesson, 10 or more questions. Saved
progress has one key per quiz, shared by both locales, so both files must have the
same question ids, order, option ids and answers.

**Question code is executed.** In those five courses every quiz or trivia question
with `code` has a check comment right after its `id` (`check: output "..."`,
`error "..."`, `run`, `compile`, `skip "reason"`, plus `check-setup:`); the header of
`scripts/check-question-code.mjs` defines them. Run
`node scripts/check-question-code.mjs <course> [text in the file path]` after
editing; the test suite runs it too when the toolchain is installed.

**Project examples are real runs.** Those five courses also have one `project` per
lesson in both locales, solvable with what the course has taught up to that lesson.
Its `exampleOutput` is the transcript of a reference solution kept in
`tests/fixtures/projects/<course>/<lesson-slug>.<lang>.<ext>` (or a folder with the
same name for several files), never published. After editing a project or its
solution run `node scripts/check-projects.mjs <course>`, which runs the solution and
compares the output.

Verification: `node --test tests/activities-grading.test.mjs
tests/activities-content-model.test.mjs tests/activities-routes.test.mjs
tests/activities-pilot-content.test.mjs tests/activities-new-languages.test.mjs
tests/activities-new-languages-projects.test.mjs`.

#### Animations (`src/data/animations.ts`)

Step-by-step explanatory animations are the third kind of lesson material, next to
activities. They are a **flat catalog**
(`src/data/animations.ts`), not a content collection; every `Animation` record is
bound to exactly one lesson through `lesson: { course, slug }` (frontmatter `slug`,
not filename). Helpers: `getAnimationsForLesson`,
`getAnimationCountsForCourse`, `getLessonForAnimation`.

An animation is made of three parts:

- **Script** — `src/data/animations/<slug>.ts` exports `script: AnimationScript`
  (types in `src/data/animations/types.ts`): `chapters` (one per lesson section) and
  `steps`. Every step names the `scene` it shows, the `show` list of `data-el` ids it
  reveals (`'*'` for all), the optional `focus` list it emphasizes, a bilingual
  `title`, its narration as `subtitles` (one to three short captions, one idea each,
  written with the `say(es, en)` helper; the long-form explanation stays in the
  lesson), and optionally a `code` panel (file name, language, localized source,
  `focusLines`) and/or a `shell` panel (`cmd`/`out`/`err`/`cmt` lines). Captions
  without `at` follow each other by reading time per locale (`resolveSubtitles`);
  code string literals are localized the same way the lesson does. `src/utils/animations.ts` resolves a script for one locale
  (`resolveScript`), estimates autoplay dwell times and validates references.
- **Motion steps** — a step with `motion: { cues }` instead of `show`/`focus` plays
  like a short film: its scene is one SVG canvas (`[data-scene][data-motion]`
  holding `svg.mg-canvas` and a `[data-camera]` group) that keeps its state across
  consecutive motion steps, its captions pin `at` to stay in sync, and `cues` choreograph
  the canvas in ms from the step start: `camera` (pan/zoom to frame ids, or `'all'`),
  `enter`/`exit`, `draw` (`.mg-stroke` paths with `pathLength="1"`, then `.mg-head`),
  `type` (left-to-right reveal, one character per step), `move` (soft arc to another
  `data-el`/`data-anchor`), `flow` (marching dashes), `pulse` and `spin`
  (`.mg-spin`). Elements start hidden unless `data-base="shown"` and travel from
  `data-x`/`data-y`. `validateScript` rejects captions that leave the screen before
  they can be read (`subtitleReadingTime`) and motion steps that also use slide
  fields; `MOTION_CUE_DEFAULT_MS` is shared by the dwell-time estimate and the
  player. Canvas primitives (`.mg-card`, `.mg-chip`, `.mg-mono`, `.mg-arrow`, …) live
  in `src/styles/animation-scene.css`. The Java 01 compilation chapter
  (`pipeline-*` steps) is the reference motion chapter.
- **Scenes** — `src/components/animaciones/<slug>.astro` draws the diagrams as plain
  HTML (`[data-scene="<id>"]` blocks with `[data-el="<id>"]` elements) using the
  primitives in `src/styles/animation-scene.css` (`.dg-box`, `.dg-chip`, `.dg-nest`,
  `.dg-board`/`.dg-token`, `.dg-array`, …), imported from the component `<style>`. It
  passes the resolved script and the scenes (`slot="scene"`) to the player.
- **Player** — `src/components/animations/AnimationPlayer.astro` is the shared engine:
  scene stage, a caption band with the step's timed captions, terminal-styled code/shell panels with
  syntax colors from `src/utils/highlightCode.ts` (a dependency-free Java/bash
  tokenizer whose `tok-*` classes map to Organic ramps on the ink ground), and the
  controls (previous/next, play/pause autoplay, restart, ← → and space keys, live step
  counter, and a "back to the lesson" link resolved from the catalog). The visible
  chrome is limited to the animation: no header, breadcrumb, chapter nav or keyboard
  hint, only a visually hidden `<h1>` for assistive tech. The detail pages are
  immersive: they pass `glassHeader` to `BaseLayout` (a pure-CSS `data-glass="true"`
  header variant, separate from the home `overlayHeader`), and `.animation-page` climbs
  under the header with a negative `--site-header-height` margin and fills `100dvh`.
  The `.anim-player` owns the ground and paints it across the whole page and in
  fullscreen: films via `.anim-player[data-slug='X'] { background: var(--xj-ink) }`,
  classic animations with `--color-bg`. New films must paint their ground on
  `.anim-player[data-slug='X']`, never on `.anim-stage`, which is a transparent drawing
  area with no card frame. The controls (`.anim-controls.glass`) float over the bottom
  of the viewport on wide screens and are a sticky glass bar on mobile. `.glass` and the
  `--glass-*` tokens live in `global.css` (blur, saturation, tint, 1px edge, static noise
  texture); over films (`:has(.xj-canvas)`) the header, controls and captions use the
  shared `.on-dark` role remap and the dark tint. Every string is server-rendered through `t()`; the client script only toggles
  classes, writes inline styles and runs Web Animations. Each step runs on a pausable
  clock (`root.animate(null, …)`): pause freezes the clock, the progress bar and every
  running cue and caption; play resumes them. There is no narration card: on wide
  screens the stage spans the board and the captions sit in its reserved bottom
  band, and steps with code/shell panels (`data-panels="true"`) move the panels to a
  column beside the stage, where long lines wrap with a hanging indent and the
  column scrolls on its own; on narrow screens captions and panels follow the stage; the title and the joined captions stay in a
  visually hidden `.anim-narration` for assistive tech. Motion steps also set
  `data-mode="motion"` on the player. `prefers-reduced-motion` disables reveal, typing and
  progress animations and turns motion cues into instant state changes at their
  scheduled time.

##### Films as data (`src/data/films`)

Every lesson of the Python, SQL, TypeScript, C# and C++ courses has a film written as
data. One file per film, `src/data/films/<course>/<lesson>.ts`, exports `film: Film`
(types in `src/data/films/types.ts`); `src/components/films/LessonFilm.astro` draws all of
them, `src/data/films/index.ts` lists them, and the catalog and both detail pages read
that list. Only the thumbnail `public/img/animations/<lesson>-<course>.svg` is a separate
file. Reference film: `src/data/films/python/bucles.ts`.

- **World.** Scene coordinates are canvas units. At zoom 1 the viewport shows x 318 to 962
  and y 20 to 700; a shot at zoom `z` shows 644/z by 680/z around its point. Give the camera
  a reason to move: put each part of the system in its own zone, frame it at zoom 1.2 to 1.6
  and pull back with `wide` at the end. Items are drawn in order, so tracks go first.
- **Items.** `box` (module, variable or value holder; `front` shows its editor line, words go
  in `label`, and
  `values` are contents that replace each other with `swap`), `track`, `table` (rows and
  marks are separate elements), `chip` (floating note), `text`, `gate`, `orb`, `icon`
  (Lucide path data), `shape` (free path) and `group` (several items that act as one). Set
  `travels: true` on whatever receives `move` cues. Tones carry meaning: `flow` the normal
  course, `magenta` the problem, `violet` what resolves it, `steel` machinery, `ghost`
  something absent.
- **Cues.** Written with the helpers of `src/data/films/kit.ts` inside `step({ captions, cues })`,
  relative to `at(i)`, the start of caption `i`. `run(at, line, item)` slides the editor bar and
  takes the flow particle to the module that owns the line. Elements start hidden, except
  the first program (`ed`, `file`); the bar is `hl` and the particle `fx`.
- **Code.** `programs` are contiguous excerpts of the lesson, verbatim in each language, up to 22
  lines of 65 columns, with the same line numbers in both languages. SQL may wrap a long line, so
  show whole statements instead of fragments that start halfway.
- **Check it.** `FILM=<course>/<lesson> node --test tests/films.test.mjs` lists everything wrong:
  length (90 to 120 s), captions, code that is not in the lesson, texts that do not fit, items
  off screen, ids that do not exist, elements that leave while hidden, thumbnail colors.
- **Look at it.** `node scripts/review-film.mjs <lesson>-<course> --out <dir>` needs a dev server
  (`--base http://localhost:4322`). It freezes every step twice, writes contact sheets and lists
  texts that overlap, are covered or are cut. Read the sheets: the script cannot tell
  whether the picture explains the lesson. `--overview` writes one sheet per film, handy to
  look at many.
- **Light and names.** `a-<id>` stops the light above a box, or at its left corner when the box
  has a `name`. If a chip rests above a box without a name, leave about 30 units between them.

Where this renders:

- `src/pages/animaciones/[slug].astro` and `src/pages/[lang]/animaciones/[slug].astro`
  (component map keyed by slug). There is no "Part of" kicker:
  the player's controls link back to the lesson.
- `LessonAnimationsMenu.astro` (title-row access, in the `.lesson-rail`) and
  `LessonAnimations.astro` (card section after the lesson body) on both lesson
  pages; `LessonsList.astro` shows an `animationCount` badge (Lucide `clapperboard`).
- Card thumbnails live in `public/img/animations/<slug>.svg` with Organic hex literals
  (standalone asset, see DESIGN.md §6.2).
- i18n keys: `courses.lessonAnimations.*` and `animations.*`.

Existing animations: `conceptos-basicos-java` (lesson 01), `variables-tipos-datos-java`
(02), `control-flujo-bucles-java` (03), `arrays-strings-java` (04),
`herencia-polimorfismo-java`, `abstractas-interfaces-java`, `excepciones-java`,
`collections-genericos-java` and `iteradores-ordenamiento-java`; each mixes slide
chapters with motion canvases for its most visual concepts. A catalog `lesson.slug` is the
lesson's frontmatter `slug`, which can differ from its file name.

A lesson can carry a second animation of a different kind, a **film**:
`viaje-excepcion-java` (lesson `10-excepciones-y-manejo-de-errores`) is a two-minute
short on a single 16:9 motion canvas, with the code drawn inside the scene and its own
dark palette (`--xj-*` tokens, the approved exception in DESIGN.md §8, listed in
`paletteExceptions` of `tests/animations-lessons.test.mjs`). `CLAUDE.md` §Lesson films
is the recipe for new ones. Films built from it: `viaje-llamada-polimorfica-java` (lesson 08),
`viaje-contrato-interfaz-java` (09), `viaje-clave-hashmap-java` (13) and
`viaje-comparacion-ordenamiento-java` (14). Lessons that had no animation got a film
as their only animation: `metodos-funciones-java`, `algoritmia-complejidad-java`,
`introduccion-pilares-poo-java`, `clases-objetos-java`,
`constructores-encapsulamiento-java`, `arrays-objetos-java`, `tad-listas-java`,
`tad-pilas-colas-java`, `arboles-binarios-java`, `arboles-n-arios-java`, `grafos-java`,
`archivos-jar-java`, `concurrencia-hilos-java` and `jdbc-java`.

The Git course has one film per lesson and no step-by-step animation (catalog tag
`Git`, `AnimationTag` in `src/data/animations.ts`): `tres-estados-git`
(`el-principio-con-git`), `deshacer-cambios-git` (`deshacer-cambios`),
`ramas-conflictos-git` (`conflictos`), `sincronizacion-remota-git`
(`bajar-y-subir-cambios`), `pull-requests-git` (`ramas-y-pull-requests`) and
`rebase-git` (`rebase-y-buenas-practicas`). Their editor shows the terminal session
(bash) instead of Java code.

The C course has one film per lesson (catalog tag `C`, 56 films, slugs ending in `-c`,
e.g. `compilacion-enlazado-c`, `punteros-direcciones-c`, `memoria-dinamica-c`,
`errores-memoria-c`, `listas-enlazadas-c`, `hilos-atomics-c`, `tabla-operaciones-c`);
the catalog entry names the lesson (`lesson: { course: 'c', slug }`). Their editor
shows C highlighted with `highlightCode(source, 'c')` and the console types the real
output of the program compiled with `cc -std=c23 -Wall -Wextra -Wpedantic`.

Adding an animation: register it in the catalog, write its script and scenes, import
and map the component in both detail pages, add the thumbnail, and cover it with a
test like `tests/animation-conceptos-basicos-java.test.mjs` (which also checks that
every `scene`/`show`/`focus` reference and every cue target exists in the component).

Verification: `node --test tests/animations-lessons.test.mjs
tests/animation-conceptos-basicos-java.test.mjs tests/animation-motion.test.mjs
tests/highlight-code.test.mjs`, plus `npx astro check` (the build does not type-check
the client script).

### 6.10 i18n Runtime (`src/i18n/`)

UI strings are centralized in `src/i18n/es.json` + `src/i18n/en.json` (Astro 6 native i18n config — `defaultLocale: 'es'`, `prefixDefaultLocale: false`). The deprecated `src/i18n/translations.ts`, `src/i18n/paths.ts`, and `src/seo/meta.ts` modules have been removed; do not reintroduce them.

Canonical runtime API:

```astro
---
import { getLangFromUrl, useTranslations } from '../i18n/utils';

const lang = getLangFromUrl(Astro.url);
const t = useTranslations(lang);
---

<p>{t('nav.projects')}</p>
```

`getLangFromUrl(url: URL): 'es' | 'en'` derives the locale from the URL pathname (`/en/...` → `'en'`; everything else → `'es'`). `useTranslations(locale)(key: string): string` resolves a hierarchical dot-path key (`'nav.courses'`, `'seo.articles.title'`) against the matching JSON dictionary; missing keys throw with the locale + path context (fail loudly during build rather than render `undefined`).

i18n conventions:

- Every UI string MUST live in `src/i18n/es.json` + `src/i18n/en.json` as a hierarchical dot-path key. Do NOT inline `locale === 'es' ? '...' : '...'` ternaries in component templates for labels.
- URL/href conditionals (`locale === 'es' ? '/proyectos' : '/en/projects'`) are permitted: they are decoration paths, not labels.
- Data-field conditionals on collection entries are permitted for **bilingual single-file collections** (e.g. projects: `locale === 'es' ? project.title : project.title_en`). For **locale-split collections** (articles, lessons), the `title`/`excerpt` fields are already in the correct language — no conditional needed.
- Add a new UI string by adding the same key to both `es.json` and `en.json`; `t()` will throw at build time if either is missing.
- `BaseLayout.astro` derives `locale = Astro.props.locale ?? getLangFromUrl(Astro.url)` so pages may pass `locale` explicitly for edge cases but children/components rely on URL-derived locale.
- Pages call `useTranslations(getLangFromUrl(Astro.url))` to read SEO strings: `t('seo.home.title')`, `t('seo.articles.description')`, etc.
- `nav.courses` (`Cursos` / `Courses`) and `seo.courses.*` keys are seeded for upcoming slice work; do not remove them.

i18n verification commands:

- `npm test -- tests/i18n-runtime.test.mjs`
- `npm run astro -- check`

### 6.11 Trivia ("Preguntados")

- Content lives in the repo, never in the database: `src/data/trivia/<course>.ts` (categories + merged questions) with one fragment per category in `src/data/trivia/<course>/<category>.ts`. Types: `src/data/trivia/types.ts`; registry: `src/data/trivia/index.ts` (`getTriviaBank`). Question ids are stable (`<course>-<category>-NNN`) and never reused.
- To add questions: append to the category fragment (single-choice with 3-4 options or true-false, both locales, an explanation, `difficulty` 1-3, `lesson` = frontmatter slug), then run `node --test tests/trivia-banks.test.mjs` (validation, at least 100 questions per course). Keep new banks at 120 questions or fewer: `record_trivia_game` rejects a game with more answers.
- To add a course: bank and registry, `COURSES` in `tests/trivia-banks.test.mjs`, and a new migration that extends the course list in `trivia_stats` and `record_trivia_game` (model: `supabase/migrations/20261227000000_trivia_new_courses.sql`; `tests/trivia-stats-setup.test.mjs` compares it with the registry).
- Engine: `src/data/trivia/game.ts` is pure (no DOM, injected RNG). Rules: 3 lives; timer 20/25/35 s by difficulty, timeout = wrong; points = (100 x difficulty multiplier 1/1.5/2 + up to 50 time bonus) x (1 + 0.1 x min(streak, 10)); 3 correct in a row fill the crown, the next turn lets the player pick a category without a medal (+250 and the medal on a correct answer); game ends at 0 lives or with no unseen questions, and is won with every category medalled. Tests: `node --test tests/trivia-game.test.mjs`.
- Pages: `/cursos/<course>/preguntados` and `/en/courses/<course>/trivia` (only courses whose bank has questions); UI in `src/components/trivia/`. At game end the page dispatches `document` event `trivia:game-end` with `{ course, answered, correct, points, bestStreak, medals, won }`; persistence listens to it. Strings live under `trivia.*` in `src/i18n/*.json`.

### 6.12 Trivia persistence and ranking

- Questions never go to the database. Only per-learner, per-course counters live in `public.trivia_stats` (migration `supabase/migrations/20261219000000_trivia_stats.sql`); the browser cannot write them directly, only call `record_trivia_game` through `src/utils/triviaSync.ts`.
- `src/components/trivia/TriviaSync.astro` listens for `trivia:game-end` on the game pages: signed in saves the game, signed out shows a GitHub sign-in nudge, no Supabase renders nothing.
- Scoring lives in `src/data/trivia/score.ts` (pure, explicit `.ts` imports): `rankingScore = round(1000 x (correct / max(answered, 50) + quiz average / 10) / 2)`. The SQL in `get_trivia_ranking` must keep the same constants (`tests/trivia-score.test.mjs` checks it).
- Mi progreso shows the "Preguntados" section (per-course stats and the player score); the page is "empty" only with no quizzes and no trivia.
- `src/components/trivia/TriviaRanking.astro` is the public ranking on the courses pages: GitHub username and avatar only. Render user-provided text with `textContent`, accept avatars only from `https://avatars.githubusercontent.com/`, link to `https://github.com/<username>` with `rel="noopener nofollow ugc"`. Hide the section when Supabase is not configured.
- Any change to the migration is a security change (RLS, `security definer`): keep `set search_path = ''`, never return `user_id` or email, and extend `tests/trivia-stats-setup.test.mjs`.

## 7) Editing Guardrails for Agents

- Make focused changes; avoid unrelated refactors.
- Respect existing project structure unless task requires change.
- Do not add new dependencies without clear justification.
- If adding dependencies, document why and how to verify.
- Prefer incremental commits with clear intent (when user asks for commits).

## 8) Definition of Done (for agent tasks)

- Requested behavior/content is implemented.
- A relevant verification command has been run (or limitation explicitly stated).
- No obvious type/import/runtime issues remain in touched files.
- UI work uses only Organic tokens and classes (`DESIGN.md` §7); no raw hex,
  font family, or hard-coded px where a token exists.
- AGENTS.md is updated if tooling/conventions changed.
- DESIGN.md is updated if a token or shared class was added or changed.

## 10) Spec Lifecycle (`specs/`)

- When implementing content that fulfills a spec from `specs/open/`, **move that spec file to `specs/closed/`** upon completion.
- This applies whenever an article, project, or any deliverable directly satisfies a spec's requirements.
- Verificar antes de mover que el deliverable realmente cumple lo especificado.
- No mover specs que no se hayan completado.

## 9) Quick Reference

- Dev server: `npm run dev`
- Build: `npm run build`
- Preview build: `npm run preview`
- Astro CLI: `npm run astro -- <command>`
- Static/type checks: `npm run astro -- check`
- Single test: not available until a test runner is introduced
