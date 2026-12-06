# Gallery and lightbox

## Problem

Guests want to browse real café photography (dishes, UFO burgers, drinks, team, and merch) with full-size inspection and direct links to original Instagram posts.

## Goal / non-goals

- Goal: Filterable photo grid with an accessible modal lightbox supporting keyboard navigation and focus restoration.
- Not in scope: Hotlinking Instagram CDN URLs or external lightbox libraries.

## Behavior

- Category pills filter cards across `all`, `food`, `burgers`, `drinks`, and `atmosphere`.
- Clicking any photo opens a `role="dialog"` (`aria-modal="true"`) lightbox displaying the full photo, localized caption, date, and external Instagram post link.
- `Escape` or clicking the backdrop closes the dialog and returns focus to the triggering card button; `ArrowLeft` and `ArrowRight` cycle photos within the active filter.

## Design notes

- Implemented in `src/components/sections/GalleryGrid/GalleryGrid.tsx` over static data from `src/content/gallery.ts`.
- Body scrolling is locked while the lightbox is open and restored on close/unmount.

## Acceptance criteria

- Zero external `cdninstagram.com` image requests.
- Lightbox supports mouse click, `Escape`, `ArrowLeft`, `ArrowRight`, and restores focus on exit.
