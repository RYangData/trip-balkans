#!/usr/bin/env bash
# Launch the Hermes agent on the Corfu/Albania/Montenegro build.
# Kept as a file so the long prompt doesn't have to be typed into a pane.
set -uo pipefail

cd ../balkans-app

PROMPT='Read ../balkans-app/BRIEF.md in full and execute it end to end.

Work in ../balkans-app ONLY. ../valencia-app (and paris-app) are READ-ONLY references for patterns and code — never modify, build or deploy them.

Deliverables:
1. The full Next.js app per the brief (one map with everything, 7-day itinerary switcher, food & drink, beaches, logistics/essentials, still-to-book).
2. npm run build passes clean.
3. Deployed to a BRAND-NEW Vercel project named balkans-boys.
4. Live URL verified 200.
5. Print DEPLOYED_URL=<url> on its own line at the end.

Work autonomously to completion. Do not stop to ask permission for ordinary steps. Report honestly what you did and did not verify.'

exec hermes --yolo -z "$PROMPT" chat
