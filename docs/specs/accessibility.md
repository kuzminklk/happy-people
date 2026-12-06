# Accessibility

## Problem

Menu filters, mobile navigation drawers, and photo lightboxes often trap focus or fail keyboard and reduced-motion users.

## Goal / non-goals

- Goal: WCAG 2.2 AA compliance across desktop and mobile viewports.
- Not in scope: Third-party accessibility overlay widgets.

## Behavior

- Skip link (`#main`) appears on keyboard focus.
- One `<h1>` per page with ordered heading levels (`h1` -> `h2` -> `h3`).
- `MobileNav` and `GalleryGrid` lightbox trap/restore focus cleanly on `Escape`.
- All decorative icons carry `aria-hidden="true"`, external links announce `(opens in a new tab)`, and all transitions respect `prefers-reduced-motion: reduce`.

## Design notes

- Contrast pairs are verified against `src/styles/tokens.css` (`#1B221D` and `#525E55` on `#FBF8F1`, `#FBF8F1` and `#E9B47B` on `#1C3A2B`).

## Acceptance criteria

- Keyboard-only traversal reaches navigation, locale switcher, filters, modal close/navigation buttons, and footer links without focus loss.
