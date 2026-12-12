"use client";

import { Reveal } from "./Reveal";

type Item = {
  what: string;
  detail: string;
  priority?: "high" | "med";
};

const groups: { t: string; items: Item[] }[] = [
  {
    t: "Flights",
        items: [
      {
        what: "Out: London → Corfu (CFU)",
        detail:
          "LGW or LTN → Corfu, direct in season. Book early October dates for all 6. Watch that October is the tail of the CFU season — direct routes start to drop off.",
        priority: "high",
      },
      {
        what: "Back: Tivat (TIV) or Podgorica (TGD) → London",
        detail:
          "The neat open-jaw: fly home from Montenegro rather than backtracking to Corfu. Tivat is closest to Kotor (~20 min); Podgorica (~1h30) usually has more/cheaper options. Compare both.",
        priority: "high",
      },
      {
        what: "Seats & bags for 6",
        detail:
          "Decide cabin-only vs hold bags as a group, and book seats together. No refs to quote yet — nothing is held.",
      },
    ],
  },
  {
    t: "Ferry",
        items: [
      {
        what: "Corfu → Sarandë crossing",
        detail:
          "Ionian Seaways / Finikas Lines, ~€25–30pp. BOOK AHEAD — October sailings thin out to one or two a day and sell/cancel with weather. Pick the day/time before it dictates the itinerary.",
        priority: "high",
      },
    ],
  },
  {
    t: "Accommodation — 3 bases",
        items: [
      {
        what: "Corfu (2 nights) — Corfu Old Town",
        detail:
          "A place in or near Kerkyra old town for the island leg. 6 of us — likely two rooms or a villa/apartment.",
        priority: "high",
      },
      {
        what: "Albania (3 nights) — Sarandë / Riviera",
        detail:
          "Base in Sarandë for Butrint, Ksamil and the Blue Eye, or split a night up the Riviera (Himarë/Dhërmi). Cheap by regional standards.",
        priority: "high",
      },
      {
        what: "Montenegro (2 nights) — Kotor",
        detail:
          "Kotor old town or just outside on the bay. Book early for the walled-town places.",
        priority: "high",
      },
    ],
  },
  {
    t: "Transport & transfers",
        items: [
      {
        what: "Car hire strategy (the hard one)",
        detail:
          "Decide the model: one cross-border car (needs a Green Card + cross-border permission, often refused/surcharged), OR car-per-country with ferry/transfers between. Price both — see Logistics for the trap.",
        priority: "high",
      },
      {
        what: "Border-leg transfers",
        detail:
          "If not driving across, sort the Sarandë-area → Montenegro leg: private transfer or bus. Confirm it handles 6 + bags.",
        priority: "med",
      },
      {
        what: "Airport transfers",
        detail:
          "CFU → Corfu Town on arrival; Kotor → TIV/TGD for the flight home.",
        priority: "med",
      },
    ],
  },
  {
    t: "Admin",
        items: [
      {
        what: "Passports valid + IDPs",
        detail:
          "Check every passport's validity for non-Schengen travel; get International Driving Permits if the rental needs them for Albania.",
        priority: "med",
      },
      {
        what: "Travel insurance",
        detail:
          "One that covers Albania and Montenegro (outside the EU/EHIC/GHIC) and any driving.",
        priority: "med",
      },
      {
        what: "Confirm the dates",
        detail:
          "This whole plan assumes Sat 3–Sat 10 Oct 2026. Lock the real dates with the 6 before anyone books.",
        priority: "high",
      },
    ],
  },
];

export function StillToBook() {
  return (
    <div>
      <p className="t-body mb-7 max-w-3xl text-inksoft">
        <span className="font-semibold text-adriaticdeep">
          Nothing is booked yet.{" "}
        </span>
        No flights, ferries, hotels or cars are held — so there are no
        confirmation numbers, prices paid or addresses to show. This is the
        checklist of what still needs sorting, roughly in the order it&rsquo;ll
        bite.
      </p>

      <div className="grid gap-4 lg:grid-cols-2">
        {groups.map((g, gi) => (
          <Reveal key={g.t} delay={Math.min(gi, 4) * 0.05} className="h-full">
            <div className="card h-full p-5 sm:p-6">
              <h3 className="t-h2 text-adriaticdeep">{g.t}</h3>
              <ul className="mt-4 space-y-4">
                {g.items.map((it) => (
                  <li key={it.what} className="flex gap-2.5">
                    <span
                      aria-hidden
                      className="mt-1 h-4 w-4 flex-none rounded-[4px] border-2 border-adriatic"
                    />
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <p className="t-h3 text-adriaticdeep">{it.what}</p>
                        {it.priority === "high" && (
                          <span className="tag tag-accent">Do first</span>
                        )}
                      </div>
                      <p className="t-caption mt-1 text-inksoft">{it.detail}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        ))}
      </div>
    </div>
  );
}
