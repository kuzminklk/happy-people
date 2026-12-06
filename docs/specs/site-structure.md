# Site structure

## Problem

Guests in Volkovysk need one clear, fast place to check opening hours, the daily lunch combo, the full menu, real dish photography, and table-booking contacts.

## Goal / non-goals

- Goal: Five statically prerendered routes under `/{locale}` (`/`, `/menu`, `/gallery`, `/about`, `/contacts`) across `ru`, `be`, and `en`.
- Not in scope: Online ordering carts, user accounts, database-backed forms, or unverified pricing.

## Behavior

- `/` redirects to `/ru` via `next-intl` proxy (`src/proxy.ts`).
- Unknown routes and dotted root paths (`/favicon.ico`, `/contact.html`) resolve to the trilingual `src/app/global-not-found.tsx` (status `404`), never a `500`.
- Every page shares the sticky `SiteHeader` and deep-forest `SiteFooter`.

## Design notes

- `src/app/[locale]/layout.tsx` sets `export const dynamicParams = false` and `generateStaticParams` for `['ru', 'be', 'en']`.
- `src/app/sitemap.ts` and `src/app/robots.ts` derive canonical host URLs from `src/lib/site.ts`.

## Acceptance criteria

- All 15 locale routes prerender statically at build time (`●` / `○`).
- Unknown paths return HTTP `404` with links back to `/ru`, `/be`, and `/en`.
