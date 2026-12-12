import type { DayPlan } from "./types";
import { gmaps } from "./food";

export const itinerary: DayPlan[] = [
  {
    id: "sat",
    date: "Sat 3 Oct",
    label: "Land · Corfu",
    title: "Fly to Corfu, into the Old Town",
    summary:
      "Land at CFU, drop bags in Kerkyra, first evening on the Liston. Settle the Corfu base for two nights.",
    items: [
      {
        time: "Midday",
        title: "Fly LGW/LTN → Corfu (CFU)",
        detail:
          "Direct in season, ~3h. NOTHING BOOKED YET — flights, seats and bags all still to sort (see Still to book). CFU is 3 km from town.",
        lat: 39.6019,
        lng: 19.914,
        maps: gmaps("Corfu International Airport", "gr"),
      },
      {
        time: "15:00",
        title: "Into Corfu Old Town",
        detail:
          "Taxi/bus into Kerkyra, drop bags at the (still-to-book) Corfu base. Venetian old town — the Liston arcade, the kantounia, two fortresses.",
        lat: 39.6227,
        lng: 19.9249,
        maps: gmaps("Corfu Old Town, Kerkyra", "gr"),
      },
      {
        time: "17:30",
        title: "Old Fortress at golden hour",
        detail:
          "Walk out to the Venetian sea-fort, climb to the lighthouse for the town-and-sea view before dinner.",
        lat: 39.6234,
        lng: 19.9295,
        maps: gmaps("Old Fortress of Corfu", "gr"),
      },
      {
        time: "20:30",
        title: "Dinner — Corfiot at Rex",
        detail:
          "Sofrito and pastitsada just off the Liston (est. 1932). Finish with a kumquat liqueur — Corfu's own.",
        lat: 39.6244,
        lng: 19.9236,
        maps: gmaps("Rex Restaurant, Corfu Town", "gr"),
      },
    ],
  },
  {
    id: "sun",
    date: "Sun 4 Oct",
    label: "Corfu island",
    title: "Corfu day — coves, palace, viewpoint",
    summary:
      "A full island day: NW coves at Paleokastritsa, Sisi's Achilleion, and the Pantokrator summit view. Hire car or day driver.",
    items: [
      {
        time: "09:30",
        title: "Paleokastritsa",
        detail:
          "Green-cliff coves round a headland monastery on the west coast, ~40 min from town. Boat trip to the sea caves if the weather's kind.",
        lat: 39.6744,
        lng: 19.7214,
        maps: gmaps("Paleokastritsa, Corfu", "gr"),
      },
      {
        time: "12:30",
        title: "Porto Timoni (optional hike)",
        detail:
          "Double bay below Afionas — sea both sides, 20–25 min walk down. Skip if the group wants an easier day.",
        lat: 39.7151,
        lng: 19.6578,
        maps: gmaps("Porto Timoni beach, Afionas", "gr"),
      },
      {
        time: "15:30",
        title: "Achilleion Palace",
        detail:
          "Empress Sisi's neoclassical palace and Achilles gardens above the east coast, 15 min south of town.",
        lat: 39.5628,
        lng: 19.9042,
        maps: gmaps("Achilleion Palace, Gastouri", "gr"),
      },
      {
        time: "18:00",
        title: "Mount Pantokrator sunset",
        detail:
          "Drive to Corfu's 906 m summit monastery for the whole island, the Albanian coast, sometimes Italy. Then back for dinner in town.",
        lat: 39.7481,
        lng: 19.8721,
        maps: gmaps("Mount Pantokrator, Corfu", "gr"),
      },
    ],
  },
  {
    id: "mon",
    date: "Mon 5 Oct",
    label: "Ferry · Albania",
    title: "Corfu → Sarandë ferry, Butrint",
    summary:
      "Cross to Albania by ferry (passport control both ends — Schengen OUT). Base in Sarandë; afternoon at Butrint. THREE currencies start here — Albania uses LEK.",
    items: [
      {
        time: "08:30",
        title: "Corfu New Port — ferry check-in",
        detail:
          "Ionian Seaways / Finikas Lines to Sarandë, ~30 min (fast) to ~90 min (slow). MUST be pre-booked — October timetable thins right out. Passport control = Schengen exit.",
        lat: 39.6273,
        lng: 19.9168,
        maps: gmaps("New Port of Corfu", "gr"),
      },
      {
        time: "10:00",
        title: "Arrive Sarandë",
        detail:
          "Passport control on arrival — first non-Schengen stamp. Get LEK from an ATM (euros taken grudgingly at bad rates). Drop bags at the Sarandë base.",
        lat: 39.8713,
        lng: 20.0031,
        maps: gmaps("Port of Sarandë", "al"),
      },
      {
        time: "12:30",
        title: "Lunch on the Sarandë front",
        detail:
          "Ionian fish on the promenade for a fraction of Corfu's prices, looking back across at the island.",
        lat: 39.8732,
        lng: 20.0075,
        maps: gmaps("Limani, Sarandë", "al"),
      },
      {
        time: "14:30",
        title: "Butrint National Park",
        detail:
          "Greek-Roman-Venetian ruins on a wooded peninsula, 25 min south. UNESCO; allow a good few hours. Ksamil's white-sand bays are right next door for a swim after.",
        lat: 39.7573,
        lng: 20.0323,
        maps: gmaps("Butrint National Park", "al"),
      },
    ],
  },
  {
    id: "tue",
    date: "Tue 6 Oct",
    label: "Albania inland",
    title: "Blue Eye & Gjirokastër",
    summary:
      "Head inland: the Blue Eye spring, then the UNESCO stone city of Gjirokastër and its castle. Back to the coast for the night.",
    items: [
      {
        time: "09:30",
        title: "Blue Eye (Syri i Kaltër)",
        detail:
          "Vivid blue karst spring in forest near Muzinë, ~40 min from Sarandë. Short walk in; bracingly cold if anyone swims.",
        lat: 39.9238,
        lng: 20.1925,
        maps: gmaps("Syri i Kaltër Blue Eye, Muzinë", "al"),
      },
      {
        time: "12:00",
        title: "Gjirokastër Old Town",
        detail:
          "Ottoman stone town of slate-roofed tower houses, ~1h on. Lunch in the bazaar — qifqi, pasha qofte, local dishes.",
        lat: 40.0771,
        lng: 20.1393,
        maps: gmaps("Gjirokastër", "al"),
      },
      {
        time: "14:30",
        title: "Gjirokastër Castle",
        detail:
          "One of the Balkans' biggest castles — ramparts, a WWII US spy plane, wide valley views over the stone roofs.",
        lat: 40.0732,
        lng: 20.14,
        maps: gmaps("Gjirokastër Castle", "al"),
      },
      {
        time: "18:00",
        title: "Back to the coast",
        detail:
          "Return toward Sarandë / up the Riviera. Berat is the bigger detour (~2h N) if the group votes for a second stone town instead.",
        lat: 39.8752,
        lng: 20.0065,
        maps: gmaps("Sarandë", "al"),
      },
    ],
  },
  {
    id: "wed",
    date: "Wed 7 Oct",
    label: "Riviera drive",
    title: "The Albanian Riviera & Llogara",
    summary:
      "The big coast-road day: Riviera beaches at Dhërmi/Himarë, Porto Palermo castle, and the Llogara Pass. Then push north toward the Montenegro border.",
    items: [
      {
        time: "09:00",
        title: "Up the SH8 coast road",
        detail:
          "The Riviera drive proper. Warning: SH8 is winding, some stretches rough, and it's not one to rush at night. Fuel up before you go.",
        lat: 40.0622,
        lng: 19.7907,
        maps: gmaps("Porto Palermo Castle, Himarë", "al"),
      },
      {
        time: "10:30",
        title: "Himarë & the coves",
        detail:
          "Coastal town with its own beach plus Livadhi and Llamani coves just north. Stays open later in the season than Dhërmi.",
        lat: 40.1022,
        lng: 19.7473,
        maps: gmaps("Himarë", "al"),
      },
      {
        time: "12:30",
        title: "Dhërmi / Gjipe swim & lunch",
        detail:
          "The Riviera's flagship pebble beach. For the wild option, walk down the canyon to Gjipe. October sea ~22 °C — still swimmable.",
        lat: 40.1512,
        lng: 19.6414,
        maps: gmaps("Dhërmi", "al"),
      },
      {
        time: "15:30",
        title: "Llogara Pass",
        detail:
          "Climb from the coast into the pine national park, then hairpins down the far side — the great Albanian drive. Paragliders launch here.",
        lat: 40.1982,
        lng: 19.5924,
        maps: gmaps("Llogara Pass", "al"),
      },
    ],
  },
  {
    id: "thu",
    date: "Thu 8 Oct",
    label: "Cross · Montenegro",
    title: "Into Montenegro, Bay of Kotor",
    summary:
      "Cross the Albania → Montenegro border and swing round the Bay of Kotor to base in Kotor. Currency flips back to EUR (used unilaterally — Montenegro isn't in the EU).",
    items: [
      {
        time: "09:00",
        title: "Sukobin–Muriqan border",
        detail:
          "The coastal AL→ME crossing near Ulcinj. Non-Schengen to non-Schengen; passports again. HIRE-CAR TRAP: check cross-border is allowed and you have the Green Card — see Essentials.",
        lat: 42.0164,
        lng: 19.3705,
        maps: gmaps("Sukobin border crossing", "me"),
      },
      {
        time: "12:30",
        title: "Round the Bay of Kotor",
        detail:
          "The fjord-like bay opens up — mountains straight down into the water, stone villages round the shore. Stop for the first view.",
        lat: 42.4542,
        lng: 18.672,
        maps: gmaps("Bay of Kotor", "me"),
      },
      {
        time: "14:00",
        title: "Perast & Our Lady of the Rocks",
        detail:
          "Baroque captains' town on the water; short boat out to the man-made island church. 15 min short of Kotor.",
        lat: 42.4863,
        lng: 18.6989,
        maps: gmaps("Perast", "me"),
      },
      {
        time: "16:30",
        title: "Base in Kotor",
        detail:
          "Drop bags at the Kotor base. Walled medieval town with the mountain straight up behind it — the finish. Konoba dinner: black risotto, Vranac.",
        lat: 42.4238,
        lng: 18.7595,
        maps: gmaps("Kotor Old Town", "me"),
      },
    ],
  },
  {
    id: "fri",
    date: "Fri 9 Oct",
    label: "Kotor & Lovćen",
    title: "Fortress climb, Lovćen, Budva",
    summary:
      "The last full day: the fortress walls above Kotor, the Lovćen serpentine and Njeguši prosciutto, then the Budva Riviera and Sveti Stefan.",
    items: [
      {
        time: "08:30",
        title: "San Giovanni fortress climb",
        detail:
          "~1,350 steps up the switchback walls above the old town for the classic bay view. Early, before the heat and the cruise crowds. Take water.",
        lat: 42.426,
        lng: 18.772,
        maps: gmaps("Fortress of San Giovanni Kotor", "me"),
      },
      {
        time: "11:30",
        title: "Lovćen & Njeguši",
        detail:
          "Up the old Kotor–Njeguši serpentine into Lovćen National Park. Stop in Njeguši for smoked pršut and kajmak; Njegoš's mausoleum is on the summit.",
        lat: 42.4313,
        lng: 18.8248,
        maps: gmaps("Njeguši", "me"),
      },
      {
        time: "15:00",
        title: "Sveti Stefan & Budva",
        detail:
          "Down to the Budva Riviera. The Sveti Stefan islet view; swim off the public beaches beside it. Budva old town + nightlife if there's appetite.",
        lat: 42.2557,
        lng: 18.897,
        maps: gmaps("Sveti Stefan", "me"),
      },
      {
        time: "20:30",
        title: "Last dinner — Bay of Kotor",
        detail:
          "Back to the bay. Ćatovića Mlini at Morinj (a mill turned garden restaurant) or a konoba in Kotor. Vranac, fresh fish, and that's the trip.",
        lat: 42.4861,
        lng: 18.6498,
        maps: gmaps("Ćatovića Mlini, Morinj", "me"),
      },
    ],
  },
  {
    id: "sat2",
    date: "Sat 10 Oct",
    label: "Fly home",
    title: "Out from Tivat (or Podgorica)",
    summary:
      "Home. Tivat is 20 min from Kotor and the neat open-jaw finish; Podgorica (~1h30) is the fallback with more routes. Both still to book.",
    items: [
      {
        time: "Morning",
        title: "Kotor → Tivat Airport (TIV)",
        detail:
          "Tiny airport right on the bay, ~8 km / 20 min from Kotor. Closest way OUT — return the hire car here if you took one.",
        lat: 42.4037,
        lng: 18.7248,
        maps: gmaps("Tivat Airport", "me"),
      },
      {
        time: "Alt.",
        title: "…or Podgorica (TGD)",
        detail:
          "If Tivat has no useful flight home, Podgorica is ~1h30 inland with more routes. Decide when flights are booked (Still to book).",
        lat: 42.3592,
        lng: 19.2499,
        maps: gmaps("Podgorica Airport", "me"),
      },
    ],
  },
];
