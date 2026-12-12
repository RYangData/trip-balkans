import type { Country } from "./types";

/**
 * Flight candidates for the boys trip, an OPEN-JAW:
 *   OUT  Sat 3 Oct 2026  London → Corfu (CFU)
 *   BACK Sat 10 Oct 2026 Montenegro (Tivat TIV / Podgorica TGD) → London
 *
 * NOTHING IS BOOKED. These are researched ROUTE options — which airlines
 * actually fly each leg and rough shoulder-season price bands — not held
 * fares or invented flight numbers. Routes verified against FlightConnections
 * (Aug 2026); early-October is the tail of the Corfu/Tivat season, so some
 * summer-only routes may already have stopped — the search links show live
 * availability for the real dates.
 */

export const OUT_DATE = "Sat 3 Oct 2026";
export const BACK_DATE = "Sat 10 Oct 2026";
export const OUT_YYMMDD = "261003";
export const BACK_YYMMDD = "261010";

/** Skyscanner deep link. from/to are Skyscanner place slugs (city or IATA). */
export const sky = (from: string, to: string, date: string) =>
  `https://www.skyscanner.net/transport/flights/${from}/${to}/${date}/`;

/** Google Flights search seeded with the route + date. */
export const gflights = (from: string, to: string, isoDate: string) =>
  `https://www.google.com/travel/flights?q=${encodeURIComponent(
    `Flights from ${from} to ${to} on ${isoDate}`
  )}`;

export type Leg = "out" | "back";

export interface FlightOption {
  id: string;
  leg: Leg;
  from: string; // airport label
  fromCode: string;
  to: string;
  toCode: string;
  country: Country; // arrival country for colour
  airlines: string; // who actually flies it
  direct: boolean;
  duration: string;
  priceBand: string; // one-way pp, GBP, shoulder season
  note: string;
  recommended?: boolean;
  search: string; // Skyscanner link for the real date
  gsearch: string; // Google Flights link
}

export const flights: FlightOption[] = [
  // ───────────── OUTBOUND · Sat 3 Oct → Corfu (CFU) ─────────────
  {
    id: "out-lgw-cfu",
    leg: "out",
    from: "London Gatwick",
    fromCode: "LGW",
    to: "Corfu",
    toCode: "CFU",
    country: "gr",
    airlines: "easyJet · British Airways · TUI",
    direct: true,
    duration: "~3h 15m",
    priceBand: "£70–140 one-way",
    recommended: true,
    note:
      "The workhorse for CFU. easyJet and BA both fly LGW–Corfu; early October is season-tail so frequency drops — grab a Saturday slot early. Best all-round start for 6.",
    search: sky("lgw", "cfu", OUT_YYMMDD),
    gsearch: gflights("London Gatwick", "Corfu", "2026-10-03"),
  },
  {
    id: "out-ltn-cfu",
    leg: "out",
    from: "London Luton",
    fromCode: "LTN",
    to: "Corfu",
    toCode: "CFU",
    country: "gr",
    airlines: "easyJet · Jet2 · Wizz Air UK",
    direct: true,
    duration: "~3h 10m",
    priceBand: "£60–130 one-way",
    note:
      "Jet2 (bags + 22kg included, good for a group) and Wizz/easyJet all run LTN–Corfu. Check the Saturday still operates that late in the season.",
    search: sky("ltn", "cfu", OUT_YYMMDD),
    gsearch: gflights("London Luton", "Corfu", "2026-10-03"),
  },
  {
    id: "out-lhr-cfu",
    leg: "out",
    from: "London Heathrow",
    fromCode: "LHR",
    to: "Corfu",
    toCode: "CFU",
    country: "gr",
    airlines: "British Airways · Aegean (via ATH)",
    direct: true,
    duration: "~3h 15m",
    priceBand: "£90–180 one-way",
    note:
      "BA flies LHR–Corfu direct. If the direct has ended for winter, Aegean via Athens is the reliable 1-stop fallback (and keeps you on one ticket).",
    search: sky("lhr", "cfu", OUT_YYMMDD),
    gsearch: gflights("London Heathrow", "Corfu", "2026-10-03"),
  },

  // ───────────── RETURN · Sat 10 Oct → London ─────────────
  {
    id: "back-tiv-lgw",
    leg: "back",
    from: "Tivat",
    fromCode: "TIV",
    to: "London Gatwick",
    toCode: "LGW",
    country: "me",
    airlines: "easyJet · British Airways (LHR) · Ryanair (STN)",
    direct: true,
    duration: "~3h",
    priceBand: "£70–150 one-way",
    recommended: true,
    note:
      "Tivat is 20 min from Kotor — the neat finish. easyJet flies TIV–Gatwick, BA runs a new TIV–Heathrow route for 2026, Ryanair does TIV–Stansted. HIGHLY seasonal: many TIV routes end mid-October, so confirm the 10th first.",
    search: sky("tiv", "lond", BACK_YYMMDD),
    gsearch: gflights("Tivat", "London", "2026-10-10"),
  },
  {
    id: "back-tgd-stn",
    leg: "back",
    from: "Podgorica",
    fromCode: "TGD",
    to: "London",
    toCode: "STN / LGW",
    country: "me",
    airlines: "Ryanair (STN) · easyJet (LGW)",
    direct: true,
    duration: "~3h",
    priceBand: "£50–130 one-way",
    note:
      "Podgorica is ~1h30 from Kotor but runs more year-round than Tivat, so it's the safer bet for a mid-October Saturday. Ryanair TGD–Stansted is usually the cheapest way home. Factor the transfer from Kotor.",
    search: sky("tgd", "lond", BACK_YYMMDD),
    gsearch: gflights("Podgorica", "London", "2026-10-10"),
  },
  {
    id: "back-tgd-belgrade",
    leg: "back",
    from: "Podgorica / Tivat",
    fromCode: "TGD/TIV",
    to: "London",
    toCode: "via BEG/VIE/IST",
    country: "me",
    airlines: "Air Serbia (via Belgrade) · Austrian (VIE) · Turkish (IST)",
    direct: false,
    duration: "~5–7h w/ connection",
    priceBand: "£120–220 one-way",
    note:
      "If both direct Saturdays have stopped for winter, a 1-stop via Belgrade (Air Serbia), Vienna or Istanbul always works — one ticket, checked bags through, more departure choice.",
    search: sky("tgd", "lond", BACK_YYMMDD),
    gsearch: gflights("Podgorica", "London", "2026-10-10"),
  },
];

export const flightNote =
  "Open-jaw: fly into Corfu, home from Montenegro — never backtrack. Booked as two one-ways on low-cost carriers this is usually cheaper than a single return, and lets you mix airlines. Early October is the tail of the season on both ends, so routes thin out and can vanish for winter — book early and confirm the exact Saturday runs. Nothing is held yet; links open live availability for the real dates.";
