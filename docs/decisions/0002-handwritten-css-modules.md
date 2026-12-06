# 0002. Hand-written CSS Modules and design tokens

## Context

A café website benefits from bespoke warm editorial proportions, custom forest-green callout bands, and zero CSS framework overhead.

## Decision

Style all components using CSS Modules paired with semantic custom properties in `src/styles/tokens.css` and shared layout primitives in `src/styles/base.css`. Do not install Tailwind CSS or third-party UI kits.

## Alternatives

- Tailwind CSS — adds build configuration and utility churn across component files without improving control over custom editorial spacing and surface bands.
- UI component libraries — impose generic defaults and unnecessary client JavaScript.

## Consequences

Styles stay scoped per component, bundle size stays minimal, and every colour, font scale, radius, and transition flows from `tokens.css`.
