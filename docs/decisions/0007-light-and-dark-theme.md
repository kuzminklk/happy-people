# 0007. Light and dark theme

## Context

The café serves both morning coffee commuters and evening diners, and visitors expect websites to honour `prefers-color-scheme` and offer a manual theme switch without flashing on reload.

## Decision

Implement a semantic token override under `[data-theme='dark']` ("Evening Bistro" palette) paired with a tiny synchronous `<head>` inline script (`ThemeScript`) and a cookie-free `localStorage` toggle (`ThemeSwitcher`) using `useSyncExternalStore`.

## Alternatives

- `prefers-color-scheme` CSS media query alone — prevents users from overriding their OS theme on the site.
- `next-themes` library — adds a runtime dependency for logic covered cleanly in ~50 lines of TypeScript.

## Consequences

Both Sunlit Cream and Evening Bistro themes render without flash on first paint, work across all locale routes and the 404 page, and require zero cookies or third-party theme packages.
