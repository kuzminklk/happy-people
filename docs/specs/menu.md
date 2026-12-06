# Menu explorer

## Problem

Visitors want to scan signature dishes quickly by category (lunch combo, crepes, UFO burgers, kitchen/draniki, coffee/drinks, desserts) without reloading pages.

## Goal / non-goals

- Goal: Category pill filtering on `/{locale}/menu`, honouring `?category=<id>` deep links from the home page, while keeping the page statically prerendered.
- Not in scope: Shopping cart, modifiers, or unverified prices.

## Behavior

- Default view displays all six categories in editorial order, starting with the daily `13 BYN` Lunch Combo (`11:00–16:00`).
- Selecting a category pill updates `aria-pressed` and narrows visible sections.
- Visiting `/menu?category=lunch-combo` opens pre-filtered to that category.

## Design notes

- `MenuExplorer` (`src/components/sections/MenuExplorer/MenuExplorer.tsx`) is wrapped in `<Suspense>` on `src/app/[locale]/menu/page.tsx` so `useSearchParams()` preserves static prerendering.
- Only verified prices (`13 BYN` on the lunch combo) are printed; a clear server-confirmed note accompanies desserts and full pricing.

## Acceptance criteria

- All category pills are keyboard operable and toggle `aria-pressed`.
- Every dish photo has explicit `width`, `height`, and localized `alt` text.
