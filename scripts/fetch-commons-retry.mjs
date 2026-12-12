// Retry only the empty (or explicitly reset) photoIds, slower cadence (2.5s)
// to dodge the 429s the first pass hit. Merges into photos.json.
import { readFile, writeFile } from "node:fs/promises";

const UA = "BalkansBoysTripApp/1.0 (personal trip companion; contact richard)";
const path = new URL("./photos.json", import.meta.url);
const existing = JSON.parse(await readFile(path, "utf8"));

const QUERIES = {
  "porto-timoni": ["Porto Timoni Corfu", "Afionas beach", "Cape Arilas Corfu"],
  "agni-bay": ["Kalami Corfu", "Kouloura Corfu", "Corfu northeast coast bay"],
  berat: ["Berat", "Berat Mangalem quarter", "Berat castle Albania"],
  ksamil: ["Ksamil", "Ksamil beach", "Ksamil islands Albania"],
  gjipe: ["Gjipe beach", "Gjipe Albania", "Dhermi coast"],
  dhermi: ["Dhermi", "Drymades beach Albania", "Dhermi Albania"],
  himare: ["Himara", "Himare Albania", "Himara castle"],
  "porto-palermo": ["Porto Palermo", "Porto Palermo Castle Albania", "Panormos castle Albania"],
  kotor: ["Kotor", "Kotor Montenegro", "Kotor bay old town"],
  perast: ["Perast", "Perast Montenegro"],
  "bay-of-kotor": ["Boka Kotorska", "Bay of Kotor Montenegro", "Kotor fjord"],
  "sveti-stefan": ["Sveti Stefan", "Sveti Stefan island Montenegro"],
};

const BAD =
  /(map|mapa|logo|coat of arms|escudo|grb|flag|zastava|bandera|location|locator|svg|diagram|book|storia|1873|1872|villa|pool|hotel room|interior|\.svg)/i;

async function commonsSearch(q) {
  const url =
    "https://commons.wikimedia.org/w/api.php?action=query&format=json&origin=*" +
    "&generator=search&gsrnamespace=6&gsrlimit=16&gsrsearch=" +
    encodeURIComponent(q) +
    "&prop=imageinfo&iiprop=url|extmetadata|mime|size&iiurlwidth=800";
  const res = await fetch(url, { headers: { "User-Agent": UA } });
  if (!res.ok) {
    console.log(`   (HTTP ${res.status} on "${q}")`);
    return [];
  }
  const j = await res.json();
  return Object.values(j?.query?.pages ?? {});
}

let hit = 0;
for (const [id, queries] of Object.entries(QUERIES)) {
  if (existing[id]?.photo) continue;
  let found = null;
  for (const q of queries) {
    const pages = await commonsSearch(q);
    await new Promise((r) => setTimeout(r, 2500));
    for (const p of pages) {
      const info = p.imageinfo?.[0];
      if (!info) continue;
      if (!/^image\/(jpeg|png|webp)$/.test(info.mime ?? "")) continue;
      if (BAD.test(p.title)) continue;
      if ((info.width ?? 0) < 700) continue;
      const meta = info.extmetadata ?? {};
      const artist = (meta.Artist?.value ?? "")
        .replace(/<[^>]*>/g, "")
        .trim()
        .slice(0, 80);
      found = {
        photo: info.thumburl ?? info.url,
        credit: artist || "Wikimedia Commons",
        licence: (meta.LicenseShortName?.value ?? "").trim() || null,
        source: info.descriptionurl ?? null,
        via: q,
        title: p.title,
      };
      break;
    }
    if (found) break;
  }
  if (found) {
    existing[id] = found;
    hit++;
    console.log(`✓ ${id.padEnd(16)} ${found.title}  [${found.licence ?? "?"}]  via "${found.via}"`);
  } else {
    existing[id] = null;
    console.log(`✗ ${id.padEnd(16)} still nothing`);
  }
}

await writeFile(path, JSON.stringify(existing, null, 2) + "\n");
const total = Object.values(existing).filter((v) => v?.photo).length;
console.log(`\n+${hit} this pass; ${total}/${Object.keys(existing).length} total with photos.`);
