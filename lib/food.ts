import type { FoodPlace, FoodKind, Country } from "./types";

const COUNTRY_NAME: Record<Country, string> = {
  gr: "Greece",
  al: "Albania",
  me: "Montenegro",
};

/**
 * Google Maps search link, anchored to the place's OWN country so a same-named
 * street elsewhere never wins. Never appends a single hardcoded region to
 * everything — the country comes from the spot itself.
 */
export const gmaps = (q: string, country: Country) => {
  const name = COUNTRY_NAME[country];
  const query = new RegExp(name, "i").test(q) ? q : `${q}, ${name}`;
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    query
  )}`;
};

export const kindLabels: Record<FoodKind, string> = {
  corfiot: "🇬🇷 Corfiot",
  albanian: "🇦🇱 Albanian",
  montenegrin: "🇲🇪 Montenegrin",
  sweet: "🍯 Sweet",
  drink: "🍷 Drink",
};

/**
 * Food & drink across the three countries. Every entry is a real, verifiable
 * place OR a well-known dish/producer; restaurant coordinates are geocoded and
 * sanity-checked, dish "spots" are pinned to the town they belong to.
 */
export const food: FoodPlace[] = [
  // ── Corfu / Corfiot ──
  {
    id: "rex",
    name: "Rex Restaurant",
    kind: "corfiot",
    country: "gr",
    eat: "Sofrito · pastitsada",
    area: "Corfu Old Town",
    blurb:
      "Running since 1932 just off the Liston. The classic sit-down for Corfiot home cooking — sofrito (veal in garlic & white-wine sauce) and pastitsada.",
    lat: 39.6244,
    lng: 19.9236,
    maps: gmaps("Rex Restaurant, Corfu Town", "gr"),
  },
  {
    id: "sofrito",
    name: "Sofrito",
    kind: "corfiot",
    country: "gr",
    eat: "Veal in garlic-wine sauce",
    area: "Corfu — the signature dish",
    blurb:
      "Thin veal slices slow-cooked in garlic, white wine, vinegar and parsley — the Venetian-Corfiot dish. Ask for it anywhere in the Old Town.",
    lat: 39.6227,
    lng: 19.9249,
    maps: gmaps("Corfu Old Town", "gr"),
  },
  {
    id: "pastitsada",
    name: "Pastitsada",
    kind: "corfiot",
    country: "gr",
    eat: "Spiced rooster & pasta",
    area: "Corfu — the Sunday dish",
    blurb:
      "Rooster (or beef) braised in a spiced tomato sauce with cinnamon & cloves, over thick bucatini. The other pillar of Corfiot cooking.",
    lat: 39.6234,
    lng: 19.9269,
    maps: gmaps("Corfu Old Town", "gr"),
  },
  {
    id: "kumquat",
    name: "Kumquat liqueur",
    kind: "drink",
    country: "gr",
    eat: "Corfu's own citrus liqueur",
    area: "Corfu",
    blurb:
      "Corfu grows the kumquat and turns it into a bright-orange sweet liqueur. Sold everywhere; a bottle is the standard Corfu souvenir.",
    lat: 39.6238,
    lng: 19.9241,
    maps: gmaps("Corfu Old Town", "gr"),
  },
  {
    id: "tsipouro",
    name: "Tsipouro",
    kind: "drink",
    country: "gr",
    eat: "Greek pomace spirit",
    area: "Corfu / mainland",
    blurb:
      "The Greek grappa — a fiery pomace spirit drunk as an aperitif with meze. The Ionian answer to raki, one island over.",
    lat: 39.6231,
    lng: 19.9233,
    maps: gmaps("Corfu Old Town", "gr"),
  },

  // ── Albania / Albanian ──
  {
    id: "limani-saranda",
    name: "Limani (Sarandë waterfront)",
    kind: "albanian",
    country: "al",
    eat: "Grilled fish · seafood",
    area: "Sarandë promenade",
    blurb:
      "The Sarandë seafront is lined with fish tavernas looking across at Corfu. Fresh Ionian fish, cheap by Greek standards. (Pin is the waterfront — pick your table.)",
    lat: 39.8732,
    lng: 20.0075,
    maps: gmaps("Limani, Sarandë", "al"),
  },
  {
    id: "byrek",
    name: "Byrek",
    kind: "albanian",
    country: "al",
    eat: "Filo pie (spinach / cheese / meat)",
    area: "Albania — everywhere",
    blurb:
      "Flaky filo pie, sold hot from bakeries everywhere for coins. Spinach, cheese, or minced meat. The Albanian breakfast and road snack.",
    lat: 39.8752,
    lng: 20.0065,
    maps: gmaps("Sarandë", "al"),
  },
  {
    id: "tavekosi",
    name: "Tavë kosi",
    kind: "albanian",
    country: "al",
    eat: "Baked lamb & yoghurt",
    area: "Albania — the national dish",
    blurb:
      "Lamb baked under a set custard of yoghurt and eggs — tangy, rich, comforting. The national dish, at its best inland around Elbasan/Berat.",
    lat: 40.0771,
    lng: 20.1393,
    maps: gmaps("Gjirokastër", "al"),
  },
  {
    id: "fergese",
    name: "Fërgesë",
    kind: "albanian",
    country: "al",
    eat: "Peppers, tomato & cottage cheese",
    area: "Albania — Tirana/central",
    blurb:
      "A hot skillet of peppers, tomato and Albanian cottage cheese (sometimes with liver). Scoop it up with bread — the classic starter.",
    lat: 40.0732,
    lng: 20.14,
    maps: gmaps("Gjirokastër Old Town", "al"),
  },
  {
    id: "gjirokaster-food",
    name: "Gjirokastër Ottoman table",
    kind: "albanian",
    country: "al",
    eat: "Qifqi · oshaf · pasha qofte",
    area: "Gjirokastër Old Town",
    blurb:
      "The UNESCO stone town has its own Ottoman-era dishes: qifqi (rice-and-egg balls), oshaf (fig & sheep-milk pudding), pasha qofte soup. Eat in the bazaar.",
    lat: 40.0771,
    lng: 20.1393,
    maps: gmaps("Gjirokastër Old Bazaar", "al"),
  },
  {
    id: "berat-food",
    name: "Berat wine & table",
    kind: "albanian",
    country: "al",
    eat: "Local wine · slow-cooked lamb",
    area: "Berat Old Town",
    blurb:
      "The 'town of a thousand windows' sits in one of Albania's oldest wine regions. Konabas in the Mangalem quarter do local wine and slow-cooked lamb.",
    lat: 40.7019,
    lng: 19.9581,
    maps: gmaps("Berat Old Town Mangalem", "al"),
  },
  {
    id: "mrizi",
    name: "Mrizi i Zanave",
    kind: "albanian",
    country: "al",
    eat: "Farm-to-table slow food",
    area: "Fishtë (N Albania — detour)",
    blurb:
      "Albania's famous slow-food agriturismo north of Lezhë. Everything from the farm; long tasting menus. Well off the coast route — a destination, not a stop.",
    lat: 41.8991,
    lng: 19.6731,
    maps: gmaps("Mrizi i Zanave, Fishtë", "al"),
    site: "https://mrizizanave.al/",
  },
  {
    id: "raki",
    name: "Raki",
    kind: "drink",
    country: "al",
    eat: "Albanian grape / fruit spirit",
    area: "Albania — everywhere",
    blurb:
      "Home-distilled grape or plum spirit, poured generously and often for free. The welcome, the aperitif and the digestif. Pace yourself.",
    lat: 40.102,
    lng: 19.7473,
    maps: gmaps("Himarë", "al"),
  },

  // ── Montenegro / Montenegrin ──
  {
    id: "konoba-scala",
    name: "Konoba Scala Santa",
    kind: "montenegrin",
    country: "me",
    eat: "Black risotto · Adriatic fish",
    area: "Kotor Old Town",
    blurb:
      "Stone konoba in a courtyard inside Kotor's walls. Cuttlefish-ink black risotto, grilled fish, local Vranac by the carafe.",
    lat: 42.4236,
    lng: 18.7715,
    maps: gmaps("Konoba Scala Santa, Kotor", "me"),
  },
  {
    id: "catovica",
    name: "Ćatovića Mlini",
    kind: "montenegrin",
    country: "me",
    eat: "Fish · trout · Bay of Kotor produce",
    area: "Morinj, Bay of Kotor",
    blurb:
      "A former mill turned garden restaurant on streams running into the bay. One of Montenegro's best-known tables — fresh fish, trout from the millrace.",
    lat: 42.4861,
    lng: 18.6498,
    maps: gmaps("Ćatovića Mlini, Morinj", "me"),
  },
  {
    id: "njegusi-prosciutto",
    name: "Njeguški pršut & cheese",
    kind: "montenegrin",
    country: "me",
    eat: "Smoked prosciutto · kajmak",
    area: "Njeguši village (Lovćen)",
    blurb:
      "The mountain village above Kotor cures Montenegro's famous smoked prosciutto (njeguški pršut) and makes kajmak (clotted cream cheese). Stop on the Lovćen road.",
    lat: 42.4313,
    lng: 18.8248,
    maps: gmaps("Njeguši", "me"),
  },
  {
    id: "black-risotto",
    name: "Crni rižoto (black risotto)",
    kind: "montenegrin",
    country: "me",
    eat: "Squid-ink risotto",
    area: "Coast — Kotor/Budva",
    blurb:
      "Adriatic squid-ink risotto, jet black and rich with cuttlefish. On every coastal konoba menu — order it with a glass of white Krstač.",
    lat: 42.2807,
    lng: 18.8387,
    maps: gmaps("Budva Old Town", "me"),
  },
  {
    id: "vranac",
    name: "Vranac wine",
    kind: "drink",
    country: "me",
    eat: "Montenegro's red grape",
    area: "Montenegro",
    blurb:
      "The dark, robust indigenous red of Montenegro (and the wider region). House carafe everywhere; Plantaže is the big producer. Krstač is the white to try.",
    lat: 42.4238,
    lng: 18.7712,
    maps: gmaps("Kotor Old Town", "me"),
  },
  {
    id: "kajmak",
    name: "Kajmak",
    kind: "sweet",
    country: "me",
    eat: "Clotted milk spread",
    area: "Montenegro — Njeguši/inland",
    blurb:
      "Rich, salty clotted-milk spread eaten with warm bread, pršut or grilled meat. The mountain staple — best from Njeguši.",
    lat: 42.4313,
    lng: 18.8248,
    maps: gmaps("Njeguši", "me"),
  },
];

export const foodByKind = (k: FoodKind | "all") =>
  k === "all" ? food : food.filter((f) => f.kind === k);

/** Short, factual notes for the food section header. */
export const foodNotes: { t: string; d: string }[] = [
  {
    t: "Three cuisines, one week",
    d: "Venetian-Corfiot on the island, Ottoman-Albanian on the Riviera and inland, Adriatic-Montenegrin round the bay. They rhyme but they're not the same.",
  },
  {
    t: "Corfu = sofrito & pastitsada",
    d: "The two dishes Venice left behind: veal in garlic-wine sauce, and spiced rooster over pasta. Wash down with kumquat liqueur.",
  },
  {
    t: "Albania is cheap & good",
    d: "Byrek from a bakery for coins, grilled Ionian fish on the Sarandë front for a third of Corfu's price, free raki at the end. Tavë kosi inland.",
  },
  {
    t: "Montenegro = pršut & black risotto",
    d: "Njeguši smoked ham and kajmak from the mountains; squid-ink risotto and grilled fish on the coast; Vranac red in the carafe.",
  },
];
