# 0003. Split message namespaces

## Context

Monolithic single-file translation catalogues become noisy to maintain across three languages and multiple pages.

## Decision

Split each locale's UI strings into one JSON file per namespace (`messages/{ru,be,en}/{common,nav,footer,home,menu,gallery,about,contacts,seo,a11y}.json`), merged at build/request time by `src/lib/messages.ts` and validated by `scripts/check-i18n.mjs`.

## Alternatives

- Single `messages/{locale}.json` per language — harder to review per-page changes cleanly.

## Consequences

Each page owns a compact namespace file, duplicate namespace definitions fail loudly, and `pnpm check:i18n` guarantees 100% key parity and non-empty strings across all three locales.
