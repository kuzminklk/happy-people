# Visual language

## Concept — Sunlit Cream & Evening Bistro

The visual identity translates the real interior and signage of Кафе «Счастливые люди» in Volkovysk — warm timber cladding, dark emerald velvet seating, sunlit cream walls, and the circular `S` emblem — into two paired palettes:

- **Sunlit Cream (light theme)** — warm paper linen (`#FBF8F1`), oat parchment (`#F3EDE0`), deep botanical forest green (`#1C3A2B`), and terracotta accents.
- **Evening Bistro (dark theme)** — deep botanical evergreen surfaces (`#111C16`, `#18271F`, `#0B1510`), warm ivory ink (`#F5F1E6`), muted sage secondary ink (`#B7C4BA`), and honey-amber highlights (`#F0B77D`).

## Palette (`src/styles/tokens.css`)

| Role             | Light (`:root`) | Dark (`[data-theme='dark']`) | Usage                                   |
| ---------------- | --------------- | ---------------------------- | --------------------------------------- |
| Primary canvas   | `#FBF8F1`       | `#111C16`                    | Page background                         |
| Elevated surface | `#F3EDE0`       | `#18271F`                    | Cards, controls and space bands         |
| Card surface     | `#FFFFFF`       | `#1E3026`                    | Menu and space cards                    |
| Forest anchor    | `#1C3A2B`       | `#0B1510`                    | Lunch combo band, visit callout, footer |
| Forest elevated  | `#264B38`       | `#15251D`                    | Cards inside forest bands               |
| Primary ink      | `#1B221D`       | `#F5F1E6`                    | Headings and body text                  |
| Muted ink        | `#525E55`       | `#B7C4BA`                    | Supporting copy and metadata            |
| Accent text      | `#9B471F`       | `#F0B77D`                    | Section kickers and active accents      |
| Accent soft      | `#E9B47B`       | `#F0B77D`                    | Kickers and highlights on forest bands  |

## Typography (`src/lib/fonts.ts`)

- **Display**: `Lora` (weights `400`, `500`, `600`, normal + italic, Latin + Cyrillic) for editorial headlines and dish titles.
- **UI & Body**: `Manrope` (weights `400`, `500`, `600`, `700`, Latin + Cyrillic) with tabular numerals (`tabular-nums`) for hours (`10:00–22:00`) and prices (`13 BYN`).

## Theme Switching

`ThemeScript` (`src/components/theme/ThemeScript.tsx`) sets `data-theme` and `color-scheme` synchronously in `<head>` from `localStorage` (`s4l-theme`) or `prefers-color-scheme: dark` before first paint. `ThemeSwitcher` (`src/components/theme/ThemeSwitcher.tsx`) lets visitors toggle between Sunlit Cream and Evening Bistro from the header and 404 document without cookies.

## Brand Mark & Social Cards

- `src/components/ui/BrandMark.tsx` and `src/app/icon.svg` echo the café's circular `S` monogram flanked by two four-point stars.
- `scripts/generate-brand-assets.py` renders typography-only Open Graph cards (`public/og/og-{ru,be,en}.jpg`) in the same forest-green and sunlit-cream split.
