---
name: Three Stamps
idea: A week that crosses two borders, set like a ferry timetable. Stone paper, Adriatic ink, one terracotta stamp colour, frosted paper over a photograph of Sveti Stefan.
fonts:
  display: Zilla Slab (600, 700). SIL OFL 1.1, Google Fonts via next/font (self-hosted at build).
  text: Work Sans (variable, 400-600 used). SIL OFL 1.1, Google Fonts via next/font.
  note: font-synthesis is off. Zilla Slab is loaded at 600 and 700 only and no italic is used, so nothing is faked. Both include latin-ext for ë, ć, š.
  why: A slab reads like a ticket or a timetable, which is what this page is; Work Sans stays legible in the dense logistics tables. Replaces Anton + Inter. Not shared with Richard's other apps (Fraunces + Instrument Sans, Young Serif + Atkinson Hyperlegible).
colours:
  stone: "#f6f1e7  page background"
  stone-deep: "#ece2cf  tags, the selected map row, image placeholders"
  card: "#fffdf8  the one card surface"
  line: "#ddd5c3  hairlines and card borders"
  adriatic-deep: "#072634  headings (14.0:1 on stone, 15.5:1 on card)"
  adriatic: "#0d3b52  controls: active nav, pressed chips, buttons (10.6:1 on stone; white on it 11.9:1)"
  ink: "#1b2a30  body text (13.1:1 on stone)"
  ink-soft: "#3d4d54  secondary text (about 8:1 on stone)"
  terracotta-deep: "#96421f  accent text, labels, the primary button (6.0:1 on stone, 6.7:1 on card; white on it 6.8:1)"
  terracotta: "#c8613b  strokes and saved map pins only, never text"
  cypress: "#3f7a4f / #2b5637  kept as tokens and in the favicon; not used for text"
type:
  display: Zilla Slab 700, clamp(2.5rem, 8.2vw, 6rem), line-height 0.96, tracking -0.025em
  h1: Zilla Slab 600, clamp(2rem, 4.4vw, 3rem), line-height 1.05 (section titles)
  h2: Zilla Slab 600, 1.5rem, line-height 1.2 (group titles, day title, wordmark)
  h3: Zilla Slab 600, 1.125rem, line-height 1.25 (card titles)
  body: Work Sans 400, 1rem, line-height 1.6
  caption: Work Sans 400-600, 0.875rem, line-height 1.5 (card text, buttons, chips, tags)
  label: Work Sans 600, 0.75rem, uppercase, tracking 0.12em
shape:
  radius: 16px for the card, the hero panel, map popups; 999px for buttons, chips and tags; 12px for the day tabs
  card: "#fffdf8, 1px line border, no shadow"
  glass: stone at 84%, blur 18px, saturate 1.3, 1px inner highlight, two-layer shadow
motion:
  ease: cubic-bezier(0.22, 1, 0.36, 1)
  ui: 180-200 ms
  scroll: blocks below the fold fade and rise once; the hero rises on load with CSS only
---

# Three Stamps

The trip guide for Corfu → Albania → Montenegro, 3–10 October 2026. Same data and features as before (one map with filters and saved pins, eight day tabs with a route map, food, beaches, logistics, flights, the to-book checklist). The Anton capitals, blurred colour blobs, three-colour gradient rules, coloured shadows and five different card treatments are gone.

Variation used from Richard's method: **landing page** (a single scrolling page). So there is no ⌘K palette; the hero button carries the hover-win and the navigation is always on screen.

## What makes it this page

1. Sveti Stefan across the full first screen, with the title on a frosted stone panel.
2. Zilla Slab headings in Adriatic ink, with "Montenegro" in terracotta.
3. One terracotta button. Its hover says what the click gets you: "8 days · 30 stops", counted from `lib/itinerary.ts`.
4. Navigation in three labelled groups that follow the order of the trip work: Explore, Eat & swim, Sort out.

## Rules

- Seven text styles (`.t-display` to `.t-label` in `app/globals.css`). No Tailwind `text-*` size utilities in components.
- One card (`.card`). Emphasis comes from a label or a tag, never a different border, ring or shadow.
- One button shape (`.btn`), one filter chip (`.chip`, state via `aria-pressed`), one tag (`.tag`).
- Glass only over the hero photograph and as the sticky nav. Text on glass stays above 7:1; if a new photo lowers it, raise the glass opacity.
- Country flags and the category emoji on map pins and filter chips are content (they are the map legend). No emoji in headings.
- Reduced motion: entrance, reveal and the arrow loop are off; everything is visible.
- The page is readable without JavaScript: nothing is hidden in the server HTML.

## Never

- Gradients, glows, blurred colour blobs, coloured shadows, a second card style.
- Terracotta `#c8613b` as text or behind white text (3.6:1).
- Hotlinked photographs. The hero lives in `public/img`, card photos in `public/photos`.
- Invented bookings, prices paid, references or addresses. Nothing is booked and the page says so.

## Navigation

Seven links in three groups. Desktop (1024px and up) shows the groups inline with their labels; below that a Menu button opens a sheet with the same groups, and the bar shows the section in view. Esc closes the sheet.

## Photographs

| File | Subject | Author | Licence and source |
|---|---|---|---|
| `public/img/hero-*.jpg` | Sveti Stefan, Montenegro | Diego Delso | CC BY-SA 3.0, commons.wikimedia.org/wiki/File:Sveti_Stefan,_Montenegro,_2014-04-18,_DD_01.JPG (resized, recompressed) |
| `public/photos/<id>.jpg` | 55 card and map photos | per image | Wikimedia Commons; author, licence and source for each are in `scripts/photos.json` and shown on each card and map popup (resized to 800px) |

The hero credit is in the footer. Map tiles: © OpenStreetMap contributors (tile.openstreetmap.org); the previous CARTO basemap now returns "API key required" tiles.
