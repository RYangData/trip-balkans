# Corfu, Albania and Montenegro trip planner

A one-page planner for a week-long trip with friends across Corfu, southern Albania and Montenegro, written before anything was booked. Its focus is the hard part of that route: ferries, land borders, Schengen rules and car hire, plus a clear list of what is still to book.

Live: https://balkans-boys.vercel.app

## Features

- One Leaflet map with every stop, beach and food spot, geocoded from OpenStreetMap
- Seven-day itinerary switcher
- Logistics and essentials: the Corfu–Sarandë ferry, border crossings, Schengen 90/180 rule, driving permits
- "Still to book" checklist instead of invented bookings
- Food guide and beaches with a credited Wikimedia Commons photo on every card
- Choices remembered in localStorage

## Stack

Next.js 16, React 19, TypeScript, Tailwind CSS v4, Leaflet / react-leaflet, motion. Deployed on Vercel.

## Run it

Needs Node.js 20 or later. No environment variables or API keys are required.

```bash
npm ci
npm run dev      # http://localhost:3000
npm run build    # production build
```

## How it works

- **Content is data.** Places, days, food and logistics live as typed arrays in `lib/*.ts`; the pages map over them, so adding a place is a data edit, not a layout change.
- **Maps are client-only.** Leaflet is loaded through a `"use client"` dynamic import with `ssr: false`, so the static pages build without a browser. Tiles come from free, keyless providers (OpenStreetMap); there are no API keys anywhere in the app.
- **Personal details stay out of the source.** Nothing was booked, so there are no references to hide; travellers appear by first name only.
- **Photos carry their credit.** `scripts/fetch-commons-photos.mjs` and its retries looked up each place on Wikimedia Commons and stored URL, author, licence and source in `scripts/photos.json`; every card and popup prints that credit.

## How it was built

Built by a coding agent (the Hermes agent, launched by `run-hermes.sh`) from `BRIEF.md`, which told it to reuse the architecture of my Valencia trip app, research the route, and not invent bookings. `DESIGN.md` is the design spec for the current look.

- `BRIEF.md`: the build brief given to the agent
- `DESIGN.md`: the design spec
- `run-hermes.sh`: the launch script with the agent's task prompt

## Known limits

- No automated tests. `npm run build` passes; `npm run lint` currently crashes inside the ESLint config loader ("Converting circular structure to JSON" from the `eslint-config-next` compat setup), so lint is not part of the check yet.
- Dates are an assumption (first week of October 2026) and nothing is booked; the page says so.

## Credits and licence

Code: MIT, see `LICENSE`. Photographs, fonts and map data belong to their authors; see `CREDITS.md`.
