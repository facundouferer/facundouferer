# Immersive animations, presentations removed

Objective: remove the presentations feature, maximize the animation area, paint the animation ground across the whole page, glass header and controls.
Branch: `feat/immersive-animations` · Delivery: ask-on-risk · Tests: `npm test` (node --test), `npx astro check`.

## Specs

- **S1** Remove presentations entirely: "De ahora en adelante ya no habrá más presentacioens, por lo que quiero que las saques." Routes `/presentaciones/*` and `/[lang]/presentaciones/*`, `src/data/presentations.ts` (after moving `LessonReference` to `src/data/animations.ts`), `src/data/presentation-practice/`, `src/components/presentaciones/`, `PresentationPractice`, `PresentationLessonLink`, `LessonPresentations`, `LessonPresentationsMenu`, `public/img/presentations/`, presentation-only tests, i18n keys (`nav.presentations`, `courses.lessonPresentations`, `presentations`, `presentationPractice`), presentation badges in `LessonsList`, links in `lo-que-la-ia-no-puede-hacer-por-nosotros.{es,en}.md`, presentation docs in AGENTS.md/DESIGN.md/CLAUDE.md/README.md. Keep `FullscreenToggle` and `fullscreen.*`. `specs/closed`, `odd/tasks` and `Organic/` stay as history.
- **S2** Maximize the animation area: "Actualmente las animaciones pierden mucho espacio, quiero que veas la forma de maximizar el espacio en el que aparecen las animaciones." The player fills the viewport (no card frame, no page/stage padding, no reserved caption band); header and controls overlay it.
- **S3** "Es necesario que el fondo de las animaciones cubra todo el fondo del sitio" — the animation ground (film `--xj-ink`, or the light ground for classic animations) paints the full page, including under the header and in fullscreen.
- **S4** "en esa parte el control de la animación y el header aparezcan transparente para que uno pueda ver el fondo de la animación y la transparencia del header debe ser efecto glass, como un vidrio con textura." Shared `.glass` surface (blur, saturation, static noise texture) used by the header variant on animation pages and by the controls; legible text on dark and light grounds; mobile menu still legible.

## Tasks

- [x] T1 (S1) Remove presentations — delegated writer (parallel unit A) — 7616fe4
- [x] T2 (S2-S4) Immersive player + glass header/controls — delegated writer (parallel unit B), compact controls + mobile header height inline — 2077515
- [x] T3 (S1-S4) Verification: two independent visual verifiers (headless Chrome CDP) + parent re-shoot

## Log

- **L1** (2026-12-18, user, verbatim): "Vamos a hacer cambios importantes:
- Actualmente las animaciones pierden mucho espacio, quiero que veas la forma de maximizar el espacio en el que aparecen las animaciones.
- De ahora en adelante ya no habrá más presentacioens, por lo que quiero que las saques. 
- Es necesario que el fondo de las animaciones cubra todo el fondo del sitio y en esa parte el control de la animación y el header aparezcan transparente para que uno pueda ver el fondo de la animación y la transparencia del header debe ser efecto glass, como un vidrio con textura."
- **L2** Route: two parallel writers (Writer trigger a: independent units, disjoint surfaces, several minutes each). Uncommitted floating-rail work from the previous request is carried on this branch.
- **L3** Verifier 1: header glass overridden by the scoped opaque background (fixed with a scoped `[data-glass='true']` rule); controls wrapped to two rows and covered the canvas (fixed by a compact one-row bar, `--anim-controls-h: 4rem`). Canvas at 1440x900 went from ~580px to ~700px tall.
- **L4** Verifier 2: on mobile the header wraps to 114px while `--site-header-height` is 63px, so paper showed under the glass and the page scrolled 51px. Fixed inline: the glass header publishes its measured height with a ResizeObserver (ignored while the menu is open). Classic stages got an inline gutter; caption reserve 4rem.
- **L5** Checks: `npm test` 2089 pass / 8 fail — the same 8 failures on the base commit a23aeb0 (CourseBreadcrumb x2, testimonials x2, Java activities x2, i18n home snapshot, language-strategy doc). `astro check` 0 errors. Build 704 pages, `/presentaciones/*` 404.
- **L6** Open nits: mobile leaves an empty band between caption and controls (16:9 canvas is width-bound); the "Ingresar" accent link has lower contrast on the dark glass header; `html` overscroll on films uses neutral-900, not the exact film ink; home hero on mobile probably has the same fixed-height offset (out of scope).
