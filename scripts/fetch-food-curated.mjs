// Curated exact-title lookups for food/drink + a castle fix.
// One batched imageinfo call per group of titles (reliable, few requests).
import { readFile, writeFile } from "node:fs/promises";

const UA = "BalkansBoysTripApp/1.0 (personal trip companion; contact richard)";
const path = new URL("./photos.json", import.meta.url);
const existing = JSON.parse(await readFile(path, "utf8"));

// photoId -> exact Commons File: title (hand-picked, representative)
const PICKS = {
  "gjirokaster-castle": "File:Gjirokastra Castle 03.jpg",
  "f-rex": "File:Sofrito (Corfu dish).jpg",
  "f-sofrito": "File:Sofrito (Corfu dish).jpg",
  "f-pastitsada": "File:Pastitsada.jpg",
  "f-kumquat": "File:Kumquats.jpg",
  "f-tsipouro": "File:Tsipouro of Tirnavos (Greece).jpg",
  "f-limani-saranda": "File:Saranda Albania 2.jpg",
  "f-byrek": "File:Byrek me spinaq.jpg",
  "f-tavekosi": "File:Elbasan tava.jpg",
  "f-fergese": "File:Fërgesë dhe Tavë me oriz.jpg",
  "f-gjirokaster-food": "File:Qifqi gjirokastrite.jpg",
  "f-berat-food": "File:Berat, Albania – 2019 – 12.jpg",
  "f-mrizi": "File:Mrizi i Zanave restaurant.jpg",
  "f-raki": "File:Rakia in Serbia.jpg",
  "f-konoba-scala": "File:Crni rižoto.jpg",
  "f-catovica": "File:Grilled fish in Montenegro.jpg",
  "f-njegusi-prosciutto": "File:Njeguški pršut.jpg",
  "f-black-risotto": "File:Crni rižoto.jpg",
  "f-vranac": "File:Vranac wine.jpg",
  "f-kajmak": "File:Kajmak.jpg",
};

async function infoByTitles(titles) {
  const url =
    "https://commons.wikimedia.org/w/api.php?action=query&format=json&origin=*" +
    "&prop=imageinfo&iiprop=url|extmetadata|mime|size&iiurlwidth=800&titles=" +
    encodeURIComponent(titles.join("|"));
  const res = await fetch(url, { headers: { "User-Agent": UA } });
  if (!res.ok) {
    console.log(`   (HTTP ${res.status})`);
    return {};
  }
  const j = await res.json();
  const byTitle = {};
  for (const p of Object.values(j?.query?.pages ?? {})) {
    if (p.missing !== undefined) continue;
    byTitle[p.title] = p;
  }
  return byTitle;
}

const titles = [...new Set(Object.values(PICKS))];
// batch in groups of 20
const groups = [];
for (let i = 0; i < titles.length; i += 20) groups.push(titles.slice(i, i + 20));

const found = {};
for (const g of groups) {
  Object.assign(found, await infoByTitles(g));
  await new Promise((r) => setTimeout(r, 3000));
}

let hit = 0,
  miss = 0;
for (const [id, title] of Object.entries(PICKS)) {
  const p = found[title];
  const info = p?.imageinfo?.[0];
  if (!info || !/^image\/(jpeg|png|webp)$/.test(info.mime ?? "")) {
    console.log(`✗ ${id.padEnd(20)} MISSING  (${title})`);
    miss++;
    continue;
  }
  const meta = info.extmetadata ?? {};
  const artist = (meta.Artist?.value ?? "").replace(/<[^>]*>/g, "").trim().slice(0, 80);
  existing[id] = {
    photo: info.thumburl ?? info.url,
    credit: artist || "Wikimedia Commons",
    licence: (meta.LicenseShortName?.value ?? "").trim() || null,
    source: info.descriptionurl ?? null,
    via: "curated",
    title: p.title,
  };
  hit++;
  console.log(`✓ ${id.padEnd(20)} ${p.title}  [${existing[id].licence ?? "?"}]`);
}

await writeFile(path, JSON.stringify(existing, null, 2) + "\n");
const total = Object.values(existing).filter((v) => v?.photo).length;
console.log(`\n+${hit} matched, ${miss} missing; ${total}/${Object.keys(existing).length} total with photos.`);
