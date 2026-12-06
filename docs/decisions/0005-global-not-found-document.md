# 0005. Root global-not-found document

## Context

Because the root layout lives inside `src/app/[locale]/layout.tsx`, Next.js cannot compose a standard route-level `not-found.tsx` for unmatched top-level paths or dotted root paths (`/favicon.ico`, `/contact.html`) that bypass `src/proxy.ts`.

## Decision

Enable `experimental.globalNotFound: true` in `next.config.ts`, set `export const dynamicParams = false` in `src/app/[locale]/layout.tsx`, and render unmatched routes through `src/app/global-not-found.tsx` with trilingual navigation links back to `/ru`, `/be`, and `/en`.

## Alternatives

- Adding a `[...rest]` catch-all page — masks invalid locale prefixes and complicates static route generation.

## Consequences

Unknown paths consistently return HTTP `404` with a styled trilingual recovery document and never trigger a `500`.
