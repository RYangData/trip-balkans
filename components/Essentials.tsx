import { Reveal } from "./Reveal";

type Row = [string, string];

const blocks: { t: string; accent?: boolean; rows: Row[] }[] = [
  {
    t: "Corfu → Sarandë ferry",
    accent: true,
    rows: [
      ["Operators", "Ionian Seaways and Finikas Lines run the Corfu–Sarandë hop. Roughly €25–30 one way."],
      ["Crossing", "~30 min on the fast boat, up to ~90 min on the slower/conventional one. Corfu New Port → Sarandë Port."],
      ["⚠ October", "This is the killer: the timetable THINS RIGHT OUT in the shoulder season — sometimes only one or two sailings a day, and cancelled in bad weather. Do not turn up and hope. Check and BOOK ahead."],
      ["Passports", "Full passport control BOTH ends — it's an international sea crossing (Schengen exit at Corfu, Albania entry at Sarandë). Take passports, not just ID."],
      ["Alt.", "If the ferry doesn't work on the day, the land border south of Sarandë (Qafë Botë / Kakavijë) is the fallback — but that means a car or a bus round via the mainland."],
    ],
  },
  {
    t: "Three currencies",
    accent: true,
    rows: [
      ["Greece (Corfu)", "EURO (€). Cards widely accepted."],
      ["Albania", "LEK (ALL) — NOT the euro. ~100 lek ≈ €1 (check the rate). Euros are sometimes taken but at a poor rate; get lek from an ATM. Cash matters more here."],
      ["Montenegro", "EURO (€) — used UNILATERALLY. Montenegro is NOT in the EU and NOT in the eurozone; it just adopted the euro. So you're back on euros without being back in the EU."],
      ["Practically", "Don't load up on lek you can't spend — change only what you need for the Albania days, and spend it before the Montenegro border."],
    ],
  },
  {
    t: "Schengen & passports",
    accent: true,
    rows: [
      ["The shape", "Greece is IN Schengen. Albania and Montenegro are OUT. So the trip runs Schengen → non-Schengen → non-Schengen, with a stamp at every hop."],
      ["Stamps", "Expect passport stamps: OUT of Schengen leaving Corfu, INTO Albania at Sarandë, OUT of Albania and INTO Montenegro at the land border, then home from Montenegro."],
      ["90/180 rule", "The Schengen 90-days-in-180 clock only ticks for the Greek portion. Days in Albania and Montenegro don't count against Schengen — but each has its own visa-free allowance (90/180 for UK passports; fine for a week)."],
      ["Passport validity", "UK passports need to be valid and (for Schengen) issued within the last 10 years with 3+ months beyond your date of leaving. Check everyone's before booking flights."],
    ],
  },
  {
    t: "Hire car across borders",
    accent: true,
    rows: [
      ["⚠ The trap", "Most Greek and Albanian rental companies FORBID or heavily surcharge cross-border travel — and taking a car from Albania into Montenegro without permission can void the insurance entirely. This is the single biggest logistics risk of the trip."],
      ["Green Card", "For any cross-border drive you need a Green Card insurance extension listing the countries — arranged with the rental company IN ADVANCE, usually for a fee. No Green Card, no legal cover across the border."],
      ["Cross-border fee", "Even where allowed, expect a per-border or per-trip surcharge and a note on the contract naming the countries. Get it in writing."],
      ["Cleaner plan", "Seriously consider NOT driving one car the whole way: e.g. a car only within Corfu, foot-passenger ferry, then a car (or transfers) picked up in Albania and dropped in Montenegro. Or private transfers for the border legs. Price both."],
      ["Drivers", "Every driver must be named on the rental. UK licence + possibly an IDP (International Driving Permit) for Albania — check per company."],
    ],
  },
  {
    t: "Albanian roads & driving",
    rows: [
      ["SH8 coast road", "The Riviera road (Vlorë–Sarandë via Llogara) is spectacular but winding, narrow in places and can be rough. It's a drive to enjoy in daylight, not to rush."],
      ["At night", "Avoid driving Albanian rural/mountain roads after dark — unlit, unfenced, livestock and oncoming cars without lights. Plan to arrive before sundown."],
      ["Standards", "Motorways near Tirana are fine; secondary roads vary a lot. Fuel up when you can, carry some cash for tolls/parking, and download offline maps."],
      ["Border queues", "Land borders can be slow in season; less so in October. Have everyone's passport and the car papers to hand."],
    ],
  },
  {
    t: "October weather & season",
    rows: [
      ["Days", "Warm — low-to-mid 20s °C, often sunny. Sea still ~22–23 °C and swimmable."],
      ["Rain", "The autumn rains are starting, especially later in the month and on the Albanian coast/mountains. Pack a light waterproof."],
      ["Shoulder season", "Quieter and cheaper than summer — but some Riviera beach bars, boat trips and smaller places START TO SHUT. Check opening before relying on a specific spot."],
      ["Daylight", "Sunset ~18:30 early October. Front-load driving and viewpoints; dinner after dark is fine in the towns."],
    ],
  },
];

export function Essentials() {
  return (
    <div className="grid gap-4 lg:grid-cols-2">
      {blocks.map((b, i) => (
        <Reveal key={b.t} delay={Math.min(i, 4) * 0.05} className="h-full">
          <div className="card h-full p-5 sm:p-6">
            {b.accent && (
              <p className="t-label mb-1 text-terracottadeep">Read before booking</p>
            )}
            <h3 className="t-h2 text-adriaticdeep">{b.t}</h3>
            <dl className="mt-4 space-y-3">
              {b.rows.map(([k, v]) => (
                <div key={k} className="grid gap-0.5 sm:grid-cols-[130px_1fr] sm:gap-3">
                  <dt className="t-label text-terracottadeep sm:pt-0.5">{k}</dt>
                  <dd className="t-caption text-inksoft">{v}</dd>
                </div>
              ))}
            </dl>
          </div>
        </Reveal>
      ))}
    </div>
  );
}
