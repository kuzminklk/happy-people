# AGENTS.md

## Goal

Кафе «Счастливые люди» (`S4L`) is the website of a family café on Lenin Square in Volkovysk, Belarus (`ул. Ленина, 9а`). The site presents the daily lunch combo, signature crepes, UFO burgers, draniki, soups, breakfasts, coffee bar, veranda and rooftop terrace, and makes booking a table by phone effortless. It is statically prerendered: no backend, no database, no analytics, no cookies, and no stored personal data.

The design system uses a Warm Botanical Café aesthetic in two themes — **Sunlit Cream** (light) and **Evening Bistro** (dark) — with `Lora` serif headings, `Manrope` sans UI/body text, and real photography from `@s4l_cafe_volkovysk`.

## Stack

- Next.js 16 App Router, React 19, TypeScript strict, Turbopack.
- `next-intl` 4 for locale routing, metadata, and message catalogues. Locales are `ru` (default), `be`, and `en` with `localePrefix: 'always'` and `localeCookie: false`.
- Hand-written CSS Modules and CSS custom properties (`src/styles/tokens.css`, `src/styles/base.css`). No Tailwind CSS, no UI kits, no animation libraries.
- `Lora` and `Manrope` loaded through `next/font/google` at build time with Latin + Cyrillic subsets.
- `next/image` over curated local photography in `public/images/`; `sharp` is available for asset generation.
- Vitest for content integrity, formatting, SEO, and theme resolution tests.
- Deployment: Vercel, static prerender per locale.

## Commands

```bash
pnpm dev              # local development (/ redirects to /ru)
pnpm build            # production build for all locales
pnpm start            # serve production build
pnpm typecheck        # tsc --noEmit
pnpm lint             # eslint .
pnpm check:i18n       # verify ru/be/en message parity & non-empty keys
pnpm test             # vitest run
pnpm check            # typecheck + lint + check:i18n + test
pnpm format           # prettier --write .
pnpm format:check     # prettier --check .
```

## Conventions

**Language policy.** User-facing copy is Russian, Belarusian, and English. Code, comments, commits, `README.md`, `AGENTS.md`, and `docs/` are English. Russian (`messages/ru/` and `ru` seeds in `src/content/`) is the primary source; every key must have natural, idiomatic `be` and `en` counterparts. Never ship a partially translated locale.

**Message catalogues are split per namespace.** Each JSON file in `messages/<locale>/` holds one top-level namespace (e.g. `messages/ru/menu.json` -> `{ "menu": { ... } }`). `src/lib/messages.ts` merges them and rejects duplicate namespaces.

**Facts are not invented.** Publish only facts traceable to `src/content/` and `docs/content/sources.md`: address (`г. Волковыск, ул. Ленина, 9а`), coordinates (`53.162415, 24.462430`), phone (`+375 29 582-34-85`), opening hours (`10:00–22:00`), lunch combo (`11:00–16:00`, soup + crepe, `13 BYN`), opened date (September 2025), and verified menu items/spaces/merch. Never invent UNP numbers, email addresses, unverified prices, or reviews.

**Photography policy.** Use only visually inspected, locally committed derivatives under `public/images/` documented in `docs/content/image-credits.md`. Never hotlink Instagram CDN URLs (`cdninstagram.com`, `fbcdn.net`); `tests/content.test.ts` enforces this.

**Design & themes.** Reference all colours, fonts, spacing, radii, and shadows from `src/styles/tokens.css` (`:root` and `[data-theme='dark']`). Never hardcode colours that break either Sunlit Cream or Evening Bistro. `ThemeScript` sets `data-theme` in `<head>` before paint; `ThemeSwitcher` uses `useSyncExternalStore` without `setState` inside `useEffect`.

**Server/client split.** Keep pages and sections as Server Components by default. Use `'use client'` only for interactive islands (`LocaleSwitcher`, `MobileNav`, `ThemeSwitcher`, `MenuExplorer`, `GalleryGrid`).

**404 and unknown routes.** Keep `experimental.globalNotFound: true` in `next.config.ts`, `export const dynamicParams = false` in `src/app/[locale]/layout.tsx`, and `src/app/global-not-found.tsx`. Never add a `[...rest]` catch-all page.

**Accessibility.** Semantic landmarks, one `<h1>` per page, ordered headings, skip link (`#main`), keyboard-operable filters/drawers/lightbox (`Escape`, arrow keys, focus restoration), `alt` text on meaningful images, `aria-hidden="true"` on decorative icons, and `prefers-reduced-motion` support. Target WCAG 2.2 AA.

**Git.** Small, descriptive English commits, one change per commit, ending with trailers:
`Agent: Antigravity`
`Model: Gemini 4 Neon (High)`
Never put agent or model names into website copy, message catalogues, or application code.

## Documentation map

- `docs/specs` — feature behaviour and acceptance criteria.
- `docs/decisions` — architecture decision records.
- `docs/design` — visual language, light/dark palettes, typography.
- `docs/content` — verified content sources, image provenance, open client questions.
- `docs/ops` — Vercel project configuration and deployment runbook.
