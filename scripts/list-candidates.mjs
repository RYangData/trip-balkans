// List candidate Commons file titles for the remaining photoIds so we can pick.
const UA = "BalkansBoysTripApp/1.0 (personal trip companion; contact richard)";
const QUERIES = {
  "gjirokaster-castle": "Gjirokaster castle fortress",
  "f-sofrito": "Sofrito Corfu food",
  "f-pastitsada": "Pastitsada",
  "f-tsipouro": "Tsipouro",
  "f-berat-food": "Albanian lamb dish",
  "f-raki": "Rakia glass",
  "f-black-risotto": "Black risotto squid ink",
  "f-vranac": "Vranac wine bottle",
  "f-kajmak": "Kajmak",
  "f-catovica": "Grilled fish Adriatic",
};
async function search(q) {
  const url =
    "https://commons.wikimedia.org/w/api.php?action=query&format=json&origin=*" +
    "&generator=search&gsrnamespace=6&gsrlimit=8&gsrsearch=" +
    encodeURIComponent(q) +
    "&prop=imageinfo&iiprop=url|mime|size&iiurlwidth=800";
  const res = await fetch(url, { headers: { "User-Agent": UA } });
  if (!res.ok) return [];
  const j = await res.json();
  return Object.values(j?.query?.pages ?? {});
}
for (const [id, q] of Object.entries(QUERIES)) {
  const pages = await search(q);
  await new Promise((r) => setTimeout(r, 3000));
  console.log(`\n### ${id}  (q="${q}")`);
  for (const p of pages) {
    const i = p.imageinfo?.[0];
    if (!i) continue;
    console.log(`  ${(i.mime||"").padEnd(11)} ${String(i.width||0).padStart(5)}px  ${p.title}`);
  }
}
