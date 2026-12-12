import { readFile, writeFile } from "node:fs/promises";
const UA = "BalkansBoysTripApp/1.0 (personal trip companion; contact richard)";
const path = new URL("./photos.json", import.meta.url);
const existing = JSON.parse(await readFile(path, "utf8"));

const PICKS = {
  "gjirokaster-castle": "File:View of Gjirokaster Castle.jpg",
  "f-rex": "File:20240428 Sofrito Restaurant Elia anagoria.jpg",
  "f-sofrito": "File:20240428 Sofrito Restaurant Elia anagoria.jpg",
  "f-tsipouro": "File:Tsipouro-cropped.jpg",
  "f-berat-food": "File:Tavë kosi.jpg",
  "f-raki": "File:Rakia, Sofia ( 1070644).jpg",
  "f-konoba-scala": "File:Crni Rizoto - Pizzeria Desetka (14848569142).jpg",
  "f-black-risotto": "File:Crni Rizoto - Pizzeria Desetka (14848569142).jpg",
  "f-vranac": "File:Vranac Crnogoski (Plantaze, 2011).jpg",
  "f-kajmak": "File:Kajmak and Pršut from Montenegro 01.jpg",
  "f-catovica": "File:Dentex dentex grilled.JPG",
};

async function infoByTitles(titles) {
  const url =
    "https://commons.wikimedia.org/w/api.php?action=query&format=json&origin=*" +
    "&prop=imageinfo&iiprop=url|extmetadata|mime|size&iiurlwidth=800&titles=" +
    encodeURIComponent(titles.join("|"));
  const res = await fetch(url, { headers: { "User-Agent": UA } });
  if (!res.ok) { console.log(`HTTP ${res.status}`); return {}; }
  const j = await res.json();
  const byTitle = {};
  for (const p of Object.values(j?.query?.pages ?? {})) {
    if (p.missing !== undefined) continue;
    byTitle[p.title] = p;
  }
  return byTitle;
}

const titles = [...new Set(Object.values(PICKS))];
const found = await infoByTitles(titles);
let hit = 0, miss = 0;
for (const [id, title] of Object.entries(PICKS)) {
  const p = found[title];
  const info = p?.imageinfo?.[0];
  if (!info || !/^image\/(jpeg|png|webp)$/.test(info.mime ?? "")) {
    console.log(`✗ ${id.padEnd(20)} MISSING (${title})`); miss++; continue;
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
