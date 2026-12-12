// Slow, careful retry for the remaining LOCATION pins (not food dishes).
// 3s cadence to dodge 429s. Merges into photos.json, never nulls a good entry.
import { readFile, writeFile } from "node:fs/promises";

const UA = "BalkansBoysTripApp/1.0 (personal trip companion; contact richard)";
const path = new URL("./photos.json", import.meta.url);
const existing = JSON.parse(await readFile(path, "utf8"));

const QUERIES = {
  llogara: ["Llogara Pass", "Llogara National Park", "Llogara Albania"],
  "gjirokaster-castle": ["Gjirokastra Castle", "Gjirokaster fortress", "Kalaja e Gjirokastres"],
  "corfu-port": ["Port of Corfu", "Corfu harbour", "Corfu new port"],
  "saranda-port": ["Saranda Albania", "Sarande harbour", "Port of Saranda"],
  "tivat-airport": ["Tivat Airport", "Aerodrom Tivat", "Tivat aerodrom"],
  "podgorica-airport": ["Podgorica Airport", "Aerodrom Podgorica", "Podgorica aerodrom"],
  "border-qafebote": ["Konispol", "Konispol Albania", "Butrint lake"],
  "border-sukobin": ["Ulcinj", "Bojana river", "Ada Bojana"],
};

const BAD =
  /(map|mapa|logo|coat of arms|escudo|grb|flag|zastava|bandera|location|locator|svg|diagram|plan de|situación|\.svg)/i;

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
    await new Promise((r) => setTimeout(r, 3000));
    for (const p of pages) {
      const info = p.imageinfo?.[0];
      if (!info) continue;
      if (!/^image\/(jpeg|png|webp)$/.test(info.mime ?? "")) continue;
      if (BAD.test(p.title)) continue;
      if ((info.width ?? 0) < 700) continue;
      const meta = info.extmetadata ?? {};
      const artist = (meta.Artist?.value ?? "").replace(/<[^>]*>/g, "").trim().slice(0, 80);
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
    console.log(`✓ ${id.padEnd(20)} ${found.title}  [${found.licence ?? "?"}]  via "${found.via}"`);
  } else {
    console.log(`✗ ${id.padEnd(20)} still nothing`);
  }
}

await writeFile(path, JSON.stringify(existing, null, 2) + "\n");
const total = Object.values(existing).filter((v) => v?.photo).length;
console.log(`\n+${hit} this pass; ${total}/${Object.keys(existing).length} total with photos.`);
