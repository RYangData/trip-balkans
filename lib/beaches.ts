import type { Beach } from "./types";
import { gmaps } from "./food";

/** Corfu → Albanian Riviera → Montenegro, roughly north-to-south within each. */
export const beaches: Beach[] = [
  // ── Corfu ──
  {
    id: "paleokastritsa",
    name: "Paleokastritsa",
    country: "gr",
    group: "corfu",
    distance: "NW coast · ~40 min from Corfu Town",
    vibe: "Coves & monastery",
    blurb:
      "A cluster of green-cliff coves round a headland monastery on Corfu's west coast. Boat trips to the sea caves; the postcard bay of the island.",
    lat: 39.6744,
    lng: 19.7214,
    maps: gmaps("Paleokastritsa, Corfu", "gr"),
    photoId: "paleokastritsa",
  },
  {
    id: "porto-timoni",
    name: "Porto Timoni",
    country: "gr",
    group: "corfu",
    distance: "Afionas · 25-min hike down",
    vibe: "Double bay",
    blurb:
      "Twin beaches back-to-back on a headland below Afionas village — sea on both sides. No road: a 20–25 min walk down (and back up). Worth every step.",
    lat: 39.7151,
    lng: 19.6578,
    maps: gmaps("Porto Timoni beach, Afionas", "gr"),
    photoId: "porto-timoni",
  },
  {
    id: "canal-damour",
    name: "Canal d'Amour",
    country: "gr",
    group: "corfu",
    distance: "Sidari · far N coast",
    vibe: "Sandstone channels",
    blurb:
      "Carved golden-sandstone inlets and swim-through channels at Sidari. Small strips of sand between the rock fingers; touristy but genuinely pretty.",
    lat: 39.7964,
    lng: 19.6998,
    maps: gmaps("Canal d'Amour, Sidari", "gr"),
    photoId: "canal-damour",
  },
  {
    id: "agni-bay",
    name: "Agni Bay",
    country: "gr",
    group: "corfu",
    distance: "NE coast, near Kalami",
    vibe: "Taverna cove",
    blurb:
      "A tiny pebble cove on the quiet NE coast with three good tavernas on the water. Calm, clear, boat-in-for-lunch kind of place. (Pin approximate — the bay by Kalami.)",
    lat: 39.7447,
    lng: 19.9338,
    maps: gmaps("Agni, Corfu", "gr"),
    photoId: "agni-bay",
  },

  // ── Albanian Riviera ──
  {
    id: "ksamil",
    name: "Ksamil",
    country: "al",
    group: "riviera",
    distance: "S of Sarandë · 20 min",
    vibe: "White sand, small islands",
    blurb:
      "White-sand bays and swim-out islets facing Corfu — the 'Albanian Maldives'. Rammed in high summer; in early October it's calmer and still swimmable.",
    lat: 39.7701,
    lng: 20.0038,
    maps: gmaps("Ksamil", "al"),
    photoId: "ksamil",
  },
  {
    id: "gjipe",
    name: "Gjipe Beach",
    country: "al",
    group: "riviera",
    distance: "Below Dhërmi · canyon walk",
    vibe: "Canyon-mouth cove",
    blurb:
      "A pebble cove where a dramatic canyon meets the sea, between Dhërmi and Himarë. 4x4 track then a 20-min walk down the gorge. Wild, low-key, brilliant.",
    lat: 40.133,
    lng: 19.6748,
    maps: gmaps("Gjipe Beach", "al"),
    photoId: "gjipe",
  },
  {
    id: "dhermi",
    name: "Dhërmi",
    country: "al",
    group: "riviera",
    distance: "Riviera coast · below Llogara",
    vibe: "Long pebble beach",
    blurb:
      "The Riviera's flagship — a long white-pebble beach under the mountains, with beach bars and clear deep water. Some of the party places wind down by October.",
    lat: 40.1512,
    lng: 19.6414,
    maps: gmaps("Dhërmi", "al"),
    photoId: "dhermi",
  },
  {
    id: "himare",
    name: "Himarë",
    country: "al",
    group: "riviera",
    distance: "Riviera coast · S of Dhërmi",
    vibe: "Town + coves",
    blurb:
      "A small coastal town with its own beach plus a string of coves (Livadhi, Llamani) just north. Stays open a bit later in the season than Dhërmi.",
    lat: 40.1022,
    lng: 19.7473,
    maps: gmaps("Himarë", "al"),
    photoId: "himare",
  },
  {
    id: "porto-palermo",
    name: "Porto Palermo",
    country: "al",
    group: "riviera",
    distance: "S of Himarë",
    vibe: "Castle on a bay",
    blurb:
      "A near-enclosed bay with Ali Pasha's stone castle on a spit. Calm swimming and a bit of history — an easy stop on the coast road south.",
    lat: 40.0622,
    lng: 19.7907,
    maps: gmaps("Porto Palermo Castle, Himarë", "al"),
    photoId: "porto-palermo",
  },

  // ── Montenegro ──
  {
    id: "bay-of-kotor",
    name: "Bay of Kotor",
    country: "me",
    group: "montenegro",
    distance: "The fjord-like bay",
    vibe: "Sheltered swimming",
    blurb:
      "Not a beach town but a whole sheltered bay ringed by mountains and stone villages (Perast, Prčanj, Dobrota). Calm, cool water; swim off the promenades and jetties.",
    lat: 42.4542,
    lng: 18.672,
    maps: gmaps("Bay of Kotor", "me"),
    photoId: "bay-of-kotor",
  },
  {
    id: "sveti-stefan",
    name: "Sveti Stefan",
    country: "me",
    group: "montenegro",
    distance: "S of Budva · 15 min",
    vibe: "Iconic islet",
    blurb:
      "The fortified islet-hotel joined to shore by a causeway — Montenegro's signature view. The islet is a private resort; the pink-sand beaches either side are public.",
    lat: 42.2557,
    lng: 18.897,
    maps: gmaps("Sveti Stefan", "me"),
    photoId: "sveti-stefan",
    warning:
      "The islet itself is a closed resort — you swim from the public beaches beside it, not on it.",
  },
  {
    id: "budva",
    name: "Budva beaches",
    country: "me",
    group: "montenegro",
    distance: "Budva Riviera",
    vibe: "Resort strip",
    blurb:
      "Walled old town with a run of beaches (Mogren, Slovenska plaža) and the region's busiest nightlife. Mogren, round the headland, is the nicer swim.",
    lat: 42.278,
    lng: 18.8378,
    maps: gmaps("Mogren Beach, Budva", "me"),
    photoId: "budva",
  },
];

/** October sea-temp reassurance for the section header. */
export const beachNote =
  "Early-October Ionian & Adriatic sea temperatures sit around 22–23 °C — warmer than the UK in August and comfortably swimmable. Air is low-mid 20s by day; it's the tail of the season, so some Riviera beach bars will already be shutting.";
