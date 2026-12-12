# BRIEF — Corfu · Albania · Montenegro boys trip app

Build a trip-companion web app for a one-week boys trip across **Corfu (Greece) → Albania → Montenegro**, in the **first week of October 2026**.

It is a **clone of the pattern** established by the Valencia app at `../valencia-app` — read that repo (READ-ONLY, do not modify it) and reuse its architecture, component patterns and code style. Then re-theme and re-research for the Balkans.

## The crew (6)

Richard, Sahil, Andy, Wrijoy, Ben, Matt.

## Dates

**Assume Sat 3 → Sat 10 October 2026 (7 nights).** The user said "one week in the first week of October" without exact dates — put this assumption somewhere visible on the page (a small note is fine) so it can be corrected. Oct 1 2026 is a Thursday.

Nothing is booked yet: **no flights, no hotels, no cars**. Do NOT invent booking references, prices paid, confirmation numbers or addresses of places we've "booked". Where the Valencia app had confirmed booking facts, this app should instead have a clearly-labelled **"Still to book"** section listing what needs sorting (flights, ferries, accommodation in each country, car hire / transfers).

## What to reuse from the Valencia app

Read these files first — they define the pattern:

- `app/page.tsx`, `app/layout.tsx`, `app/globals.css` — section composition, fonts, palette via CSS vars + `@theme inline`
- `components/Nav.tsx`, `Section.tsx`, `Reveal.tsx`, `Hero.tsx`
- `components/Itinerary.tsx` + `lib/itinerary.ts` — day switcher with per-day mini-map
- `components/map/*` — `MapExplorer` (filter chips + synced list + hover-image tooltips + popups), `LeafletMap`, `RouteMap`/`RouteMapInner`
- `lib/spots.ts`, `lib/types.ts`, `lib/photos.ts`, `lib/useLocalStorage.ts`
- `components/FoodGuide.tsx` + `lib/food.ts`, `components/Beaches.tsx` + `lib/beaches.ts`
- `scripts/fetch-commons-photos.mjs` + `scripts/fetch-commons-retry.mjs` — Wikimedia Commons image fetcher writing a JSON manifest

Stack: Next.js (latest, App Router) + TypeScript + Tailwind v4 + `leaflet` / `react-leaflet` + `motion`. Same `npm` setup.

## Required features (match Valencia's bar)

1. **ONE map with everything on it** — sights, accommodation areas, airports/ferry ports, food, drink, beaches, viewpoints, border crossings. Category filter chips, click-a-pin ↔ click-a-card sync, ★ save to localStorage, **image on hover** (Leaflet `Tooltip`) and **image + Google Maps link in the click popup**.
   - IMPORTANT: this trip spans ~300 km and three countries. Valencia hit a real bug here — framing the map on ALL pins made the city an unreadable cluster. Solve the multi-country zoom deliberately (per-country fit, or a `farAway`-style flag as Valencia used in `components/map/LeafletMap.tsx` → `FitToFilter`). Verify both the "everything" view and a single-country filter look right.
2. **Day-by-day itinerary**, 7 days, tab switcher + numbered per-day mini-map with a dashed route line.
3. **Food & drink section**, researched per country — Corfiot (sofrito, pastitsada, kumquat, tsipouro), Albanian (byrek, tavë kosi, fërgesë, raki, Ottoman-era Berat/Gjirokastër food), Montenegrin (njeguši prosciutto, kajmak, black risotto, Vranac wine). On the map too.
4. **Beaches & swimming** section — Corfu (Paleokastritsa, Porto Timoni, Canal d'Amour), Albanian Riviera (Ksamil, Gjipe, Dhërmi, Himarë), Montenegro (Bay of Kotor, Sveti Stefan, Budva). October sea temps are still swimmable (~22 °C) — say so.
5. **Logistics / Essentials** — this is the hard part of this trip and matters more than for Valencia:
   - **Corfu → Saranda ferry** (Ionian Seaways / Finikas Lines), ~30–90 min, passport control both ends, seasonal timetable that thins out in October — flag that it must be checked/booked.
   - **THREE currencies**: Greece EUR, Albania **LEK** (not euro), Montenegro **EUR** (unilaterally, not in the EU).
   - **Schengen**: Greece in, Albania and Montenegro OUT. So it's Schengen → non-Schengen → non-Schengen. Passport stamps, and the 90/180 rule.
   - **Hire car across borders**: most Greek/Albanian rentals **forbid or surcharge** cross-border travel and need a Green Card insurance extension. This is a genuine trap — call it out clearly, don't gloss it.
   - Albanian road conditions, SH8 coast road, driving at night.
   - October weather: warm days (low-mid 20s), rain starting, shoulder season — some Riviera places shut.
6. **Still to book** section (replaces Valencia's proof-of-booking): flights (LGW/LTN → CFU, out of TGD/Tivat or Podgorica is the neat open-jaw), the ferry, 3 lots of accommodation, transfers.

## Design

Do NOT reuse Valencia's blue/orange/sand palette. Build a new bold one for the Ionian/Adriatic: think **deep Adriatic blue + cypress green + terracotta/stone**, on an off-white. Keep the Valencia app's *structural* boldness — big uppercase display type, flat cards, minimal non-itinerary prose — but make it visually its own thing. Pick a different display font from Archivo.

Minimal waffle. Facts, times, distances, prices in local currency, and links.

## Research rules

- Use real, verifiable places. **Geocode coordinates** — don't guess them. Valencia's script used OpenStreetMap Nominatim, rate-limited to ~1 req/1.3 s with a `User-Agent`; and note Nominatim happily matches a same-named street in the *wrong town* (it put a Jávea cove 40 km away and a Valencia coworking in Alfafar). Bound queries by viewbox/country and sanity-check every result.
- Images: Wikimedia Commons via the API, hotlinked, with credit + licence stored alongside. Reuse the Valencia scripts. Watch for wrong matches — Valencia's fetcher once returned a photo of the **Venice** lagoon for the Albufera.
- Google Maps links: build them as `search/?api=1&query=` links so they always resolve. Anchor each query to its own country — do NOT append a single hardcoded region to everything (Valencia's original helper appended "Valencia, Spain" to Alicante coves and pointed them at the wrong province).
- If something can't be verified, either leave it out or label it as unverified. Do not fabricate.

## Ship it

1. `npm run build` must pass clean (no type errors).
2. Deploy to a **BRAND-NEW Vercel project** named `balkans-boys` via `npx vercel deploy --prod --yes --name balkans-boys`. Do NOT touch, redeploy or otherwise disturb the existing `valencia-boys`, `paris-boo` or london Vercel projects.
3. Verify the live URL returns **200**.
4. Screenshot-verify that the map renders with pins and the itinerary day-switcher works. (Playwright MCP may not be available in your session — if not, verify by fetching the HTML and checking for expected strings, and say plainly that you could not do a visual check.)
5. Print the final live URL clearly on its own line as:
   `DEPLOYED_URL=<url>`

## Hard constraints

- Work in `../balkans-app` ONLY.
- `../valencia-app`, `paris-app` and any london app are **READ-ONLY references**. Do not modify, build or deploy them.
- Work autonomously to completion. Don't stop to ask permission for ordinary steps.
- Report honestly: if a step failed or you skipped something, say so explicitly rather than implying success.
