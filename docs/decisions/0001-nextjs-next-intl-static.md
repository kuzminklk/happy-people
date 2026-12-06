# 0001. Static trilingual Next.js and next-intl architecture

## Context

Кафе «Счастливые люди» needs fast page loads across Russian, Belarusian, and English routes, strong local SEO with `hreflang` metadata, and zero backend infrastructure or ongoing maintenance.

## Decision

Use Next.js 16 App Router with `next-intl` 4 (`localePrefix: 'always'`, `localeCookie: false`), statically prerendering all routes for `ru`, `be`, and `en` via `generateStaticParams` and routing root `/` via `src/proxy.ts`.

## Alternatives

- Plain static HTML without a bundler — duplicates markup and SEO boilerplate across 3 locales × 5 routes (15 pages).
- Client-side i18n switching — harms initial SEO indexing and causes flash of default language.

## Consequences

Every route builds to static HTML with clean `hreflang` alternates and zero runtime database dependencies. Adding a fourth locale requires updating `src/i18n/routing.ts` and adding a corresponding `messages/<locale>/` directory.
