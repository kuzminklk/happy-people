## About

### Description

«Счастливые люди» («Happy People» / `S4L`) — the website of a family café on Lenin Square in Volkovysk, Belarus (`ул. Ленина, 9а`). The café serves morning breakfasts, daily lunch combos (`11:00–16:00`, soup + crepe for `13 BYN`), over ten signature crepes, five UFO burgers, golden Belarusian draniki, cream soups, salads, an espresso bar, seasonal drinks, desserts, and branded merchandise across an indoor dining room, takeaway, veranda, and rooftop terrace.

The site is statically prerendered in three languages — Russian (`ru`, default), Belarusian (`be`), and English (`en`) — with a Warm Botanical Café design system featuring both a **Sunlit Cream** light theme and an **Evening Bistro** dark theme, real photography curated from `@s4l_cafe_volkovysk`, a filterable menu explorer, and an accessible photo lightbox.

### Technologies

Development: Visual Studio Code, Artificial intelligence assistance  
Stack: Next.js 16 (App Router), React 19, TypeScript (strict), next-intl 4  
Styling: CSS Modules, CSS custom properties (`data-theme="light|dark"`), no UI kit, no Tailwind  
Typography: Lora, Manrope (Latin & Cyrillic subsets, self-hosted by `next/font`)  
Media: `next/image`, AVIF/WebP, curated photography from the café's public Instagram  
Testing: Vitest, custom i18n parity check (`scripts/check-i18n.mjs`)  
Deployment: Vercel, static prerender per locale  
Version Control: Git, GitHub

### Live

- Russian — https://happy-people-khaki.vercel.app/ru
- Belarusian — https://happy-people-khaki.vercel.app/be
- English — https://happy-people-khaki.vercel.app/en

### Documentation

- [AGENTS.md](AGENTS.md) — project guide for artificial-intelligence agents
- [docs/specs](docs/specs) — feature specifications and acceptance criteria
- [docs/decisions](docs/decisions) — architecture decision records
- [docs/design](docs/design) — visual language, light/dark palettes, typography
- [docs/content](docs/content) — verified content provenance and image credits
- [docs/ops](docs/ops) — Vercel deployment runbook

### Agent and model

- Agent: Antigravity
- Model: Gemini 4 Neon (High)

The website was built with this agent/model pair. Every commit in this repository records the same information as `Agent:` and `Model:` git trailers; agent and model attribution is kept strictly out of the website copy, message catalogues, and application code.

## State

### Path

1. Captured verified café details and 72 newest posts from `@s4l_cafe_volkovysk` (via Composio MCP) and the linked Yandex Maps listing; inspected and resized 25 clean JPEG photographs into `public/images/`
2. Scaffolded the Next.js 16 + `next-intl` 4 + strict TypeScript workspace configured for pnpm 11 builds on Vercel
3. Built the trilingual content model (`ru`, `be`, `en`), split message namespaces, `CafeOrCoffeeShop` JSON-LD, `sitemap.xml`, `robots.txt`, web manifest, SVG/ICO/PNG icons, and per-locale Open Graph cards
4. Implemented the Warm Botanical Café design system with both Sunlit Cream (light) and Evening Bistro (dark) themes, sticky header, mobile drawer, `ThemeSwitcher`, and deep-forest footer with Digital Belarus studio credits
5. Built all five localized routes (`Home`, `Menu`, `Gallery` with keyboard lightbox, `About`, `Contacts`) plus the trilingual `global-not-found` page
6. Documented specifications, architecture decisions, content sources, image credits, and deployment runbook
7. Published to GitHub and deployed to Vercel

### To-dos

- Confirm the full main-menu and seasonal price list with the café owners
- Confirm legal entity details / UNP and any direct messenger links (Telegram / Viber) for the contacts page
- Add automated visual regression checks (Playwright) for light/dark themes and the gallery lightbox

## Usage

### Clone

```bash
git clone https://github.com/kuzminklk/happy-people
cd happy-people
```

### Run

```bash
pnpm install
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000); `/` redirects to `/ru`.

### Build

```bash
pnpm build
pnpm start
```

### Verify

```bash
pnpm check          # typecheck + lint + i18n parity + vitest
pnpm format:check   # prettier
```

### Deploy

Deployed on Vercel from this repository; see [docs/ops/vercel-deployment.md](docs/ops/vercel-deployment.md).

## Licence

Code is MIT (see [LICENSE](LICENSE)). The café's photography, copy, and «Счастливые люди» (`S4L`) brand remain the café's property and are not covered by the MIT licence.
