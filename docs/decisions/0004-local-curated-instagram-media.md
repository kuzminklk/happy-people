# 0004. Curated local Instagram photography

## Context

Instagram CDN image URLs carry signed expiry tokens (`oe=...`) and cannot be hotlinked reliably on a production website. Many Instagram posts also contain overlaid Reels text or stickers.

## Decision

Curate photographs from `@s4l_cafe_volkovysk`, visually inspect every candidate to exclude overlaid captions, resize progressive JPEGs with `sharp`, and commit them locally under `public/images/` for `next/image`. Enforce absence of `cdninstagram.com` / `fbcdn.net` URLs via Vitest.

## Alternatives

- Hotlinking Instagram CDN URLs — breaks as soon as signed query parameters expire.
- Stock café photography — misrepresents the real café, dishes, interior, and team.

## Consequences

Every photograph on the site is authentic to «Счастливые люди», loads reliably from the Vercel edge cache as AVIF/WebP via `next/image`, and is documented in `docs/content/image-credits.md`.
