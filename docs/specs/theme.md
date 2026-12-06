# Light and dark theme

## Problem

Guests browse the site both in daylight and in the evening; a single bright canvas can feel harsh in low light, while a purely dark site loses the sunlit café morning mood.

## Goal / non-goals

- Goal: Provide both a warm Sunlit Cream light theme and an Evening Bistro dark theme with zero flash on load, OS preference respect, and manual header toggling.
- Not in scope: Theme cookies or per-page theme overrides.

## Behavior

- On initial load, `ThemeScript` reads `localStorage` key `s4l-theme`. If `'light'` or `'dark'` is stored, it applies that choice; otherwise it checks `window.matchMedia('(prefers-color-scheme: dark)')`.
- `ThemeScript` sets `document.documentElement.dataset.theme` and `document.documentElement.style.colorScheme` synchronously inside `<head>` before first paint.
- `ThemeSwitcher` toggles between `'light'` and `'dark'`, persists the choice in `localStorage`, and updates `aria-pressed` and `aria-label` across all three locales.

## Design notes

- Palette tokens live in `src/styles/tokens.css` under `:root` and `[data-theme='dark']`.
- `ThemeSwitcher` uses `useSyncExternalStore` with a `'light'` server snapshot to avoid React 19 hydration mismatches and synchronous `setState`-in-effect warnings.

## Acceptance criteria

- Switching themes updates every surface, border, button, pill, and card without unreadable contrast.
- Reloading preserves the selected theme with no light-to-dark flash.
- Both `[locale]` pages and `global-not-found.tsx` include `ThemeScript` and `ThemeSwitcher`.
