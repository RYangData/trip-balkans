// Geocode Balkans trip places via OpenStreetMap Nominatim.
// Rate-limited to ~1 req / 1.3s with a descriptive User-Agent.
// Each query is BOUNDED by country code (Nominatim happily matches a
// same-named street in the wrong town otherwise), and we print the
// returned display_name so every result can be sanity-checked by eye.
import { writeFile } from "node:fs/promises";

const UA = "BalkansBoysTripApp/1.0 (personal trip companion; contact richard)";

// id -> { q, cc, note }  cc = ISO country code to bound the search
const PLACES = [
  // ── Corfu, Greece (gr) ──
  { id: "cfu-airport", q: "Corfu International Airport Ioannis Kapodistrias", cc: "gr" },
  { id: "corfu-town", q: "Corfu Old Town, Kerkyra", cc: "gr" },
  { id: "corfu-port", q: "New Port of Corfu, Kerkyra", cc: "gr" },
  { id: "old-fortress", q: "Old Fortress of Corfu", cc: "gr" },
  { id: "achilleion", q: "Achilleion Palace, Gastouri", cc: "gr" },
  { id: "paleokastritsa", q: "Paleokastritsa, Corfu", cc: "gr" },
  { id: "porto-timoni", q: "Porto Timoni beach, Afionas", cc: "gr" },
  { id: "canal-damour", q: "Canal d'Amour, Sidari", cc: "gr" },
  { id: "mount-pantokrator", q: "Mount Pantokrator, Corfu", cc: "gr" },
  { id: "kassiopi", q: "Kassiopi, Corfu", cc: "gr" },
  { id: "agni-bay", q: "Agni Bay, Corfu", cc: "gr" },

  // ── Saranda / Butrint / Albanian Riviera (al) ──
  { id: "saranda", q: "Sarandë, Albania", cc: "al" },
  { id: "saranda-port", q: "Port of Saranda", cc: "al" },
  { id: "butrint", q: "Butrint National Park", cc: "al" },
  { id: "ksamil", q: "Ksamil, Albania", cc: "al" },
  { id: "blue-eye", q: "Syri i Kaltër Blue Eye, Muzinë", cc: "al" },
  { id: "gjipe", q: "Gjipe Beach, Albania", cc: "al" },
  { id: "dhermi", q: "Dhërmi, Albania", cc: "al" },
  { id: "himare", q: "Himarë, Albania", cc: "al" },
  { id: "llogara", q: "Llogara Pass, Albania", cc: "al" },
  { id: "porto-palermo", q: "Porto Palermo Castle, Himarë", cc: "al" },
  { id: "gjirokaster", q: "Gjirokastër, Albania", cc: "al" },
  { id: "gjirokaster-castle", q: "Gjirokastër Castle", cc: "al" },
  { id: "berat", q: "Berat, Albania", cc: "al" },
  { id: "vlore", q: "Vlorë, Albania", cc: "al" },

  // ── Montenegro (me) ──
  { id: "kotor", q: "Kotor Old Town, Montenegro", cc: "me" },
  { id: "kotor-fortress", q: "Fortress of San Giovanni Kotor", cc: "me" },
  { id: "perast", q: "Perast, Montenegro", cc: "me" },
  { id: "our-lady-rocks", q: "Our Lady of the Rocks, Perast", cc: "me" },
  { id: "budva", q: "Budva Old Town, Montenegro", cc: "me" },
  { id: "sveti-stefan", q: "Sveti Stefan, Montenegro", cc: "me" },
  { id: "lovcen", q: "Lovćen National Park, Montenegro", cc: "me" },
  { id: "njegusi", q: "Njeguši, Montenegro", cc: "me" },
  { id: "tivat", q: "Tivat, Montenegro", cc: "me" },
  { id: "tivat-airport", q: "Tivat Airport", cc: "me" },
  { id: "podgorica-airport", q: "Podgorica Airport", cc: "me" },
  { id: "bay-of-kotor", q: "Bay of Kotor, Montenegro", cc: "me" },
  { id: "cetinje", q: "Cetinje, Montenegro", cc: "me" },
  { id: "mojkovac", q: "Herceg Novi, Montenegro", cc: "me" },

  // ── Border crossings ──
  { id: "border-qafebote", q: "Konispol, Albania", cc: "al", note: "GR-AL land border near here" },
  { id: "border-sukobin", q: "Sukobin border crossing, Ulcinj", cc: "me", note: "AL-ME border" },

  // ── Food & drink venues (verified-name restaurants; may fall back to town) ──
  { id: "f-rex", q: "Rex Restaurant, Corfu Town", cc: "gr" },
  { id: "f-limani-saranda", q: "Lëmana, Sarandë", cc: "al" },
  { id: "f-mrizi", q: "Mrizi i Zanave, Fishtë", cc: "al" },
  { id: "f-catovica", q: "Catovica Mlini, Njeguši", cc: "me" },
  { id: "f-konoba-scala", q: "Konoba Scala Santa, Kotor", cc: "me" },
];

async function geocode(q, cc) {
  const url =
    "https://nominatim.openstreetmap.org/search?format=jsonv2&limit=1&addressdetails=1" +
    `&countrycodes=${cc}&q=${encodeURIComponent(q)}`;
  const res = await fetch(url, { headers: { "User-Agent": UA } });
  if (!res.ok) return null;
  const j = await res.json();
  return j?.[0] ?? null;
}

const out = {};
for (const p of PLACES) {
  const r = await geocode(p.q, p.cc);
  await new Promise((res) => setTimeout(res, 1300));
  if (r) {
    out[p.id] = {
      lat: Number(r.lat),
      lng: Number(r.lon),
      display: r.display_name,
      type: r.type,
      cc: p.cc,
    };
    console.log(`✓ ${p.id.padEnd(20)} ${Number(r.lat).toFixed(4)},${Number(r.lon).toFixed(4)}  ${r.display_name}`);
  } else {
    out[p.id] = null;
    console.log(`✗ ${p.id.padEnd(20)} NO RESULT for "${p.q}"`);
  }
}

await writeFile(new URL("./geocoded.json", import.meta.url), JSON.stringify(out, null, 2) + "\n");
console.log(`\nDone. ${Object.values(out).filter(Boolean).length}/${PLACES.length} geocoded.`);
