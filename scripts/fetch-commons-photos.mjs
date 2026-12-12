// Balkans trip photos straight from Wikimedia Commons image search.
// Picks the first real photo match per query (Commons file namespace).
// Writes scripts/photos.json — a { photoId: {photo,credit,licence,source} } manifest.
import { writeFile } from "node:fs/promises";

const UA = "BalkansBoysTripApp/1.0 (personal trip companion; contact richard)";

// photoId -> Commons search queries, best first
const QUERIES = {
  // ── Corfu sights & viewpoints ──
  "corfu-town": ["Corfu Old Town", "Kerkyra Liston", "Corfu town Spianada"],
  "old-fortress": ["Old Fortress Corfu", "Palaio Frourio Corfu"],
  achilleion: ["Achilleion Corfu", "Achilleion palace Gastouri"],
  "mount-pantokrator": ["Pantokrator Corfu", "Mount Pantokrator Corfu", "Pantokrator monastery Corfu"],
  kassiopi: ["Kassiopi Corfu", "Kassiopi harbour", "Kassiopi castle Corfu"],
  // ── Corfu beaches ──
  paleokastritsa: ["Paleokastritsa", "Paleokastritsa Corfu beach"],
  "porto-timoni": ["Porto Timoni", "Porto Timoni Afionas", "Afionas Corfu"],
  "canal-damour": ["Canal d'Amour Sidari", "Sidari Corfu"],
  "agni-bay": ["Agni Corfu", "Kalami Corfu", "Corfu northeast coast"],
  // ── Albania sights & viewpoints ──
  saranda: ["Saranda Albania", "Sarande waterfront", "Sarande town Albania"],
  butrint: ["Butrint", "Butrint archaeological", "Butrint theatre"],
  "blue-eye": ["Syri i Kalter", "Blue Eye Albania", "Syri i Kalter Muzine"],
  llogara: ["Llogara Pass", "Llogara national park", "Llogara Albania"],
  gjirokaster: ["Gjirokaster", "Gjirokaster old town", "Gjirokaster castle"],
  "gjirokaster-castle": ["Gjirokaster castle", "Gjirokaster fortress", "Kalaja e Gjirokastres"],
  berat: ["Berat Albania", "Berat Mangalem", "Berat castle"],
  // ── Albania beaches ──
  ksamil: ["Ksamil", "Ksamil islands", "Ksamil beach"],
  gjipe: ["Gjipe beach", "Gjipe canyon", "Gjipe Albania"],
  dhermi: ["Dhermi", "Dhermi beach", "Dhermi Albania"],
  himare: ["Himare", "Himara Albania", "Himara beach"],
  "porto-palermo": ["Porto Palermo castle", "Porto Palermo Albania", "Ali Pasha castle Porto Palermo"],
  // ── Montenegro sights & viewpoints ──
  kotor: ["Kotor", "Kotor old town", "Kotor bay"],
  "kotor-fortress": ["San Giovanni fortress Kotor", "Kotor fortifications", "Kotor city walls"],
  perast: ["Perast", "Perast Montenegro", "Perast bay"],
  "our-lady-rocks": ["Our Lady of the Rocks", "Gospa od Skrpjela", "Our Lady of the Rocks Perast"],
  lovcen: ["Lovcen", "Lovcen national park", "Njegos mausoleum Lovcen"],
  cetinje: ["Cetinje", "Cetinje Montenegro", "Cetinje monastery"],
  // ── Montenegro beaches ──
  "bay-of-kotor": ["Bay of Kotor", "Boka Kotorska", "Kotor bay panorama"],
  "sveti-stefan": ["Sveti Stefan", "Sveti Stefan Montenegro"],
  budva: ["Budva", "Budva old town", "Budva Montenegro"],
  // ── Airports & ferry ports ──
  "cfu-airport": ["Corfu International Airport", "Corfu airport Kapodistrias", "Corfu airport terminal"],
  "corfu-port": ["Port of Corfu", "Corfu new port", "Corfu harbour ferry"],
  "saranda-port": ["Port of Saranda", "Saranda harbour Albania", "Sarande port"],
  "tivat-airport": ["Tivat Airport", "Tivat airport Montenegro", "Aerodrom Tivat"],
  "podgorica-airport": ["Podgorica Airport", "Podgorica airport Montenegro", "Aerodrom Podgorica"],
  // ── Land borders (best-effort — fall back to the nearby town) ──
  "border-qafebote": ["Konispol Albania", "Qafe Bote border", "Konispol"],
  "border-sukobin": ["Sukobin border crossing", "Ulcinj Montenegro", "Bojana river Ulcinj"],
  // ── Food & drink (dishes / producers / towns) ──
  "f-rex": ["Sofrito Corfu", "Corfiot cuisine", "Corfu food taverna"],
  "f-sofrito": ["Sofrito Corfu", "Sofrito dish", "Corfiot veal"],
  "f-pastitsada": ["Pastitsada", "Pastitsada Corfu", "Corfu pastitsada dish"],
  "f-kumquat": ["Kumquat liqueur Corfu", "Kumquat Corfu", "Kumquat fruit"],
  "f-tsipouro": ["Tsipouro", "Tsipouro glass", "Greek tsipouro"],
  "f-limani-saranda": ["Sarande waterfront restaurant", "grilled fish Albania", "seafood Albania"],
  "f-byrek": ["Byrek", "Byrek Albania", "Albanian burek"],
  "f-tavekosi": ["Tave kosi", "Tave kosi Albania", "Elbasan tave kosi"],
  "f-fergese": ["Fergese", "Fergese Albania", "Albanian fergese"],
  "f-gjirokaster-food": ["Qifqi Gjirokaster", "Gjirokaster food", "Qifqi"],
  "f-berat-food": ["Albanian wine", "Berat wine", "Albanian red wine"],
  "f-mrizi": ["Mrizi i Zanave", "Albanian slow food", "Albanian farm food"],
  "f-raki": ["Raki Albania", "Rakia glass", "Albanian raki"],
  "f-konoba-scala": ["Black risotto", "Crni rizot", "Montenegro seafood"],
  "f-catovica": ["Catovica Mlini", "Montenegro trout", "grilled fish Montenegro"],
  "f-njegusi-prosciutto": ["Njegusi prosciutto", "Njeguski prsut", "Njegusi Montenegro"],
  "f-black-risotto": ["Black risotto", "Crni rizot", "squid ink risotto"],
  "f-vranac": ["Vranac wine", "Vranac", "Montenegro red wine"],
  "f-kajmak": ["Kajmak", "Kajmak cheese", "Balkan kajmak"],
};

const BAD =
  /(map|mapa|logo|coat of arms|escudo|grb|flag|zastava|bandera|location|locator|svg|diagram|plan de|situación|\.svg)/i;

async function commonsSearch(q) {
  const url =
    "https://commons.wikimedia.org/w/api.php?action=query&format=json&origin=*" +
    "&generator=search&gsrnamespace=6&gsrlimit=14&gsrsearch=" +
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

const out = {};
let hit = 0,
  miss = 0;

for (const [id, queries] of Object.entries(QUERIES)) {
  let found = null;
  for (const q of queries) {
    const pages = await commonsSearch(q);
    await new Promise((r) => setTimeout(r, 1000));
    // prefer the highest-ranked valid photo
    for (const p of pages) {
      const info = p.imageinfo?.[0];
      if (!info) continue;
      if (!/^image\/(jpeg|png|webp)$/.test(info.mime ?? "")) continue;
      if (BAD.test(p.title)) continue;
      if ((info.width ?? 0) < 600) continue;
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
    out[id] = found;
    hit++;
    console.log(`✓ ${id.padEnd(20)} ${found.title}  [${found.licence ?? "?"}]  via "${found.via}"`);
  } else {
    out[id] = null;
    miss++;
    console.log(`✗ ${id.padEnd(20)} NO IMAGE`);
  }
}

await writeFile(
  new URL("./photos.json", import.meta.url),
  JSON.stringify(out, null, 2) + "\n"
);
console.log(`\n${hit} with photos, ${miss} without.`);
