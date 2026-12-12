import type { Spot, Category, Country } from "./types";
import { food, gmaps } from "./food";
import { beaches } from "./beaches";

export const countryLabels: Record<Country, string> = {
  gr: "🇬🇷 Corfu (GR)",
  al: "🇦🇱 Albania",
  me: "🇲🇪 Montenegro",
};

export const categoryLabels: Record<Category, string> = {
  sight: "🏛 Sights",
  beach: "🏖 Beaches",
  food: "🍽 Food",
  drink: "🍷 Drink",
  viewpoint: "🌄 Viewpoints",
  stay: "🛏 Stay areas",
  transport: "✈️ Airports & ports",
  border: "🛂 Borders",
};

export const categoryEmoji: Record<Category, string> = {
  sight: "🏛",
  beach: "🏖",
  food: "🍽",
  drink: "🍷",
  viewpoint: "🌄",
  stay: "🛏",
  transport: "✈️",
  border: "🛂",
};

/** Sights, transport, stay areas, viewpoints, borders — hand-placed from geocoded coords. */
const base: Spot[] = [
  // ── Transport: airports & ferry ports ──
  {
    id: "cfu-airport",
    name: "Corfu Airport (CFU)",
    category: "transport",
    country: "gr",
    area: "Kerkyra · Ioannis Kapodistrias",
    lat: 39.6019,
    lng: 19.914,
    blurb:
      "Ionian Islands' main airport, ~3 km from Corfu Town. Direct from LGW/LTN in season — the natural way IN to the trip.",
    maps: gmaps("Corfu International Airport", "gr"),
  },
  {
    id: "corfu-port",
    name: "Corfu New Port",
    category: "transport",
    country: "gr",
    area: "Kerkyra ferry terminal",
    lat: 39.6273,
    lng: 19.9168,
    blurb:
      "Where the Sarandë ferry leaves from. Passport control here — this is a Schengen exit point. Buy/collect ferry tickets at the port kiosks.",
    maps: gmaps("New Port of Corfu", "gr"),
  },
  {
    id: "saranda-port",
    name: "Sarandë Port",
    category: "transport",
    country: "al",
    area: "Sarandë ferry terminal",
    lat: 39.8713,
    lng: 20.0031,
    blurb:
      "Albanian end of the Corfu ferry. Passport control on arrival — first non-Schengen stamp. Town is walkable from here.",
    maps: gmaps("Port of Sarandë", "al"),
  },
  {
    id: "tivat-airport",
    name: "Tivat Airport (TIV)",
    category: "transport",
    country: "me",
    area: "Bay of Kotor",
    lat: 42.4037,
    lng: 18.7248,
    blurb:
      "Tiny airport right on the Bay of Kotor, ~8 km from Kotor. The neat OUT for an open-jaw — closest to the finish.",
    maps: gmaps("Tivat Airport", "me"),
  },
  {
    id: "podgorica-airport",
    name: "Podgorica Airport (TGD)",
    category: "transport",
    country: "me",
    area: "Podgorica",
    lat: 42.3592,
    lng: 19.2499,
    blurb:
      "Montenegro's main airport, ~1h30 from Kotor. More routes than Tivat but further out — the fallback OUT airport.",
    maps: gmaps("Podgorica Airport", "me"),
  },

  // ── Borders ──
  {
    id: "border-qafebote",
    name: "Qafë Botë (GR → AL land border)",
    category: "border",
    country: "al",
    area: "Konispol · Kakavijë alt.",
    lat: 39.6595,
    lng: 20.183,
    blurb:
      "The land crossing south of Sarandë if you drive rather than ferry. Schengen exit / Albania entry — passport stamps both sides. (Kakavijë is the other main GR-AL road crossing, inland.)",
    maps: gmaps("Konispol", "al"),
  },
  {
    id: "border-sukobin",
    name: "Sukobin–Muriqan (AL → ME border)",
    category: "border",
    country: "me",
    area: "Ulcinj / Shkodër road",
    lat: 42.0164,
    lng: 19.3705,
    blurb:
      "The coastal Albania→Montenegro crossing near Ulcinj. Non-Schengen to non-Schengen; passports again. Board the whole car for a hire-car border check.",
    maps: gmaps("Sukobin border crossing", "me"),
  },

  // ── Corfu sights & viewpoints ──
  {
    id: "corfu-town",
    name: "Corfu Old Town",
    category: "sight",
    country: "gr",
    area: "Kerkyra · UNESCO",
    lat: 39.6227,
    lng: 19.9249,
    blurb:
      "Venetian-Ionian UNESCO old town — the Liston arcade, narrow kantounia, two fortresses. The base for the Corfu leg.",
    maps: gmaps("Corfu Old Town, Kerkyra", "gr"),
    photoId: "corfu-town",
  },
  {
    id: "old-fortress",
    name: "Old Fortress of Corfu",
    category: "sight",
    country: "gr",
    area: "Corfu Old Town",
    lat: 39.6234,
    lng: 19.9295,
    blurb:
      "The Venetian sea-fort on the promontory east of the Liston. Climb to the lighthouse for the town-and-sea view.",
    maps: gmaps("Old Fortress of Corfu", "gr"),
    photoId: "old-fortress",
  },
  {
    id: "achilleion",
    name: "Achilleion Palace",
    category: "sight",
    country: "gr",
    area: "Gastouri · 15 min S",
    lat: 39.5628,
    lng: 19.9042,
    blurb:
      "Empress Sisi's neoclassical palace above the coast, gardens full of Achilles statues. Easy half-hour from town.",
    maps: gmaps("Achilleion Palace, Gastouri", "gr"),
    photoId: "achilleion",
  },
  {
    id: "mount-pantokrator",
    name: "Mount Pantokrator",
    category: "viewpoint",
    country: "gr",
    area: "Corfu's highest point (906 m)",
    lat: 39.7481,
    lng: 19.8721,
    blurb:
      "Drive to the summit monastery for the whole island, the Albanian coast and — on a clear day — Italy. Best light late afternoon.",
    maps: gmaps("Mount Pantokrator, Corfu", "gr"),
  },
  {
    id: "kassiopi",
    name: "Kassiopi",
    category: "sight",
    country: "gr",
    area: "NE coast",
    lat: 39.7891,
    lng: 19.9221,
    blurb:
      "Pretty NE fishing harbour under a ruined castle, looking straight across at Albania. Good taverna lunch stop on a north-coast loop.",
    maps: gmaps("Kassiopi, Corfu", "gr"),
  },

  // ── Albania sights & viewpoints ──
  {
    id: "saranda",
    name: "Sarandë",
    category: "stay",
    country: "al",
    area: "Riviera gateway",
    lat: 39.8752,
    lng: 20.0065,
    blurb:
      "The Albanian Riviera's main town and the ferry landing. Seafront promenade of fish restaurants; the base for Butrint, Ksamil and the Blue Eye.",
    maps: gmaps("Sarandë", "al"),
  },
  {
    id: "butrint",
    name: "Butrint National Park",
    category: "sight",
    country: "al",
    area: "S of Sarandë · 25 min",
    lat: 39.7573,
    lng: 20.0323,
    blurb:
      "Greek-Roman-Venetian ruins on a wooded peninsula — UNESCO, and one of the Mediterranean's great archaeological sites. Allow half a day.",
    maps: gmaps("Butrint National Park", "al"),
    photoId: "butrint",
  },
  {
    id: "blue-eye",
    name: "Blue Eye (Syri i Kaltër)",
    category: "viewpoint",
    country: "al",
    area: "Muzinë · inland from Sarandë",
    lat: 39.9238,
    lng: 20.1925,
    blurb:
      "A vivid blue karst spring bubbling up from an unknown depth, ringed by forest. Short walk from the car park; brace for cold if you swim.",
    maps: gmaps("Syri i Kaltër Blue Eye, Muzinë", "al"),
    photoId: "blue-eye",
  },
  {
    id: "llogara",
    name: "Llogara Pass",
    category: "viewpoint",
    country: "al",
    area: "SH8 · 1,000 m+",
    lat: 40.1982,
    lng: 19.5924,
    blurb:
      "The coast road climbs into a pine national park then drops in hairpins to the Riviera — the great Albanian drive. Paragliders launch here.",
    maps: gmaps("Llogara Pass", "al"),
  },
  {
    id: "gjirokaster",
    name: "Gjirokastër",
    category: "sight",
    country: "al",
    area: "Inland · UNESCO stone town",
    lat: 40.0771,
    lng: 20.1393,
    blurb:
      "Ottoman 'stone city' of slate-roofed tower houses climbing to a huge castle. UNESCO, birthplace of Hoxha and Kadare. ~1h from Sarandë.",
    maps: gmaps("Gjirokastër", "al"),
    photoId: "gjirokaster",
  },
  {
    id: "gjirokaster-castle",
    name: "Gjirokastër Castle",
    category: "sight",
    country: "al",
    area: "Above the old town",
    lat: 40.0732,
    lng: 20.14,
    blurb:
      "One of the Balkans' largest castles — ramparts, a WWII US spy plane, wide valley views. Dominates the stone town below.",
    maps: gmaps("Gjirokastër Castle", "al"),
  },
  {
    id: "berat",
    name: "Berat",
    category: "sight",
    country: "al",
    area: "Inland · UNESCO (detour)",
    lat: 40.7019,
    lng: 19.9581,
    blurb:
      "The 'town of a thousand windows' — tiered Ottoman houses and a living castle quarter, in wine country. A worthwhile detour if you go inland, ~2h N of Gjirokastër.",
    maps: gmaps("Berat, Albania", "al"),
    photoId: "berat",
  },

  // ── Montenegro sights & viewpoints ──
  {
    id: "kotor",
    name: "Kotor Old Town",
    category: "stay",
    country: "me",
    area: "Bay of Kotor · UNESCO",
    lat: 42.4238,
    lng: 18.7595,
    blurb:
      "Walled medieval town at the head of the bay, mountains straight up behind it. The Montenegro base — and the finish line of the trip.",
    maps: gmaps("Kotor Old Town", "me"),
    photoId: "kotor",
  },
  {
    id: "kotor-fortress",
    name: "Fortress of San Giovanni",
    category: "viewpoint",
    country: "me",
    area: "Above Kotor · 1,350 steps",
    lat: 42.426,
    lng: 18.772,
    blurb:
      "The switchback walls climbing the mountain above the old town — ~1,350 steps to the fort for the classic bay view. Go early or late; take water. (Pin approximate.)",
    maps: gmaps("Fortress of San Giovanni Kotor", "me"),
  },
  {
    id: "perast",
    name: "Perast",
    category: "sight",
    country: "me",
    area: "Bay of Kotor · 15 min from Kotor",
    lat: 42.4863,
    lng: 18.6989,
    blurb:
      "Baroque stone town of captains' palaces on the water, with two islets offshore. Boats out to Our Lady of the Rocks. The prettiest bay stop.",
    maps: gmaps("Perast", "me"),
    photoId: "perast",
  },
  {
    id: "our-lady-rocks",
    name: "Our Lady of the Rocks",
    category: "sight",
    country: "me",
    area: "Islet off Perast",
    lat: 42.4869,
    lng: 18.6886,
    blurb:
      "A man-made island built on sunken ships, with a blue-domed church and votive museum. Short boat hop from Perast.",
    maps: gmaps("Our Lady of the Rocks, Perast", "me"),
  },
  {
    id: "lovcen",
    name: "Lovćen National Park",
    category: "viewpoint",
    country: "me",
    area: "Above Kotor / Cetinje",
    lat: 42.3714,
    lng: 18.8557,
    blurb:
      "The black mountain over the bay — Njegoš's mausoleum on the summit, and the vertiginous old Kotor–Njeguši serpentine road up to it.",
    maps: gmaps("Lovćen National Park", "me"),
  },
  {
    id: "cetinje",
    name: "Cetinje",
    category: "sight",
    country: "me",
    area: "Old royal capital",
    lat: 42.3896,
    lng: 18.9246,
    blurb:
      "Montenegro's historic capital in the mountains behind Lovćen — low-key royal palaces, monasteries and museums. Easy pairing with Lovćen.",
    maps: gmaps("Cetinje", "me"),
  },
];

const foodSpots: Spot[] = food.map((f) => ({
  id: `f-${f.id}`,
  name: f.name,
  category: f.kind === "drink" ? "drink" : "food",
  country: f.country,
  area: f.area,
  lat: f.lat,
  lng: f.lng,
  blurb: `${f.eat} — ${f.blurb}`,
  maps: f.maps,
  // Wikimedia dish/producer image keyed by the food id (photo() returns null if absent).
  photoId: `f-${f.id}`,
}));

const beachSpots: Spot[] = beaches.map((b) => ({
  id: `b-${b.id}`,
  name: b.name,
  category: "beach",
  country: b.country,
  area: b.distance,
  lat: b.lat,
  lng: b.lng,
  blurb: `${b.vibe} — ${b.blurb}`,
  maps: b.maps,
  photoId: b.photoId,
}));

/** Everything, on one map. */
export const spots: Spot[] = [
  // Base pins: default the photo key to the pin's own id, so airports, ports,
  // borders, viewpoints and towns pick up their Wikimedia image without each
  // needing an explicit photoId. photo() returns null for any id we never found.
  ...base.map((s) => ({ ...s, photoId: s.photoId ?? s.id })),
  ...foodSpots,
  ...beachSpots,
];
