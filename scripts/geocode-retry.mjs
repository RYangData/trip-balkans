// Retry the ids that came back null, with alternative queries / looser bounds.
// Merges into geocoded.json. Same 1.3s cadence + descriptive UA.
import { readFile, writeFile } from "node:fs/promises";

const UA = "BalkansBoysTripApp/1.0 (personal trip companion; contact richard)";
const path = new URL("./geocoded.json", import.meta.url);
const existing = JSON.parse(await readFile(path, "utf8"));

// id -> list of {q, cc} to try in order
const RETRIES = {
  "mount-pantokrator": [
    { q: "Pantokrator", cc: "gr" },
    { q: "Mount Pantokrator Corfu", cc: "gr" },
  ],
  "agni-bay": [
    { q: "Agni, Kerkyra", cc: "gr" },
    { q: "Agni Corfu", cc: "gr" },
  ],
  gjipe: [
    { q: "Gjipe", cc: "al" },
    { q: "Gjipe Canyon", cc: "al" },
  ],
  "kotor-fortress": [
    { q: "Tvrđava Svetog Ivana Kotor", cc: "me" },
    { q: "San Giovanni Castle Kotor", cc: "me" },
  ],
  "border-sukobin": [
    { q: "Sukobin", cc: "me" },
    { q: "Muriqan", cc: "al" },
  ],
  "f-limani-saranda": [
    { q: "Limani Saranda", cc: "al" },
    { q: "Sarandë waterfront", cc: "al" },
  ],
  "f-catovica": [
    { q: "Catovica Mlini", cc: "me" },
    { q: "Morinj", cc: "me" },
  ],
};

async function geocode(q, cc) {
  const url =
    "https://nominatim.openstreetmap.org/search?format=jsonv2&limit=1&addressdetails=1" +
    `&countrycodes=${cc}&q=${encodeURIComponent(q)}`;
  const res = await fetch(url, { headers: { "User-Agent": UA } });
  if (!res.ok) {
    console.log(`   (HTTP ${res.status} on "${q}")`);
    return null;
  }
  const j = await res.json();
  return j?.[0] ?? null;
}

let hit = 0;
for (const [id, tries] of Object.entries(RETRIES)) {
  if (existing[id]?.lat) continue;
  let found = null;
  let usedCc = null;
  for (const t of tries) {
    const r = await geocode(t.q, t.cc);
    await new Promise((res) => setTimeout(res, 1300));
    if (r) {
      found = r;
      usedCc = t.cc;
      break;
    }
  }
  if (found) {
    existing[id] = {
      lat: Number(found.lat),
      lng: Number(found.lon),
      display: found.display_name,
      type: found.type,
      cc: usedCc,
    };
    hit++;
    console.log(`✓ ${id.padEnd(20)} ${Number(found.lat).toFixed(4)},${Number(found.lon).toFixed(4)}  ${found.display_name}`);
  } else {
    console.log(`✗ ${id.padEnd(20)} still nothing`);
  }
}

await writeFile(path, JSON.stringify(existing, null, 2) + "\n");
console.log(`\n+${hit} this pass; ${Object.values(existing).filter((v) => v?.lat).length}/${Object.keys(existing).length} total.`);
