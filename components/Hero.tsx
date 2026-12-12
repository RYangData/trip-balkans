import type { CSSProperties } from "react";
import { itinerary } from "@/lib/itinerary";

const legs = [
  { flag: "🇬🇷", place: "Corfu", note: "Sat–Mon · Ionian island, Venetian old town" },
  { flag: "🇦🇱", place: "Albania", note: "Mon–Thu · Riviera, Butrint, Gjirokastër" },
  { flag: "🇲🇪", place: "Montenegro", note: "Thu–Sat · Bay of Kotor, Lovćen, Budva" },
];

const crew = ["Richard", "Sahil", "Andy", "Wrijoy", "Ben", "Matt"];

const facts = [
  "3 currencies: EUR · LEK · EUR",
  "Schengen → out → out",
  "Corfu–Sarandë ferry",
  "Nothing booked yet",
];

// The hover label on the main button is counted from the itinerary itself.
const stops = itinerary.reduce((n, d) => n + d.items.length, 0);
const win = `${itinerary.length} days · ${stops} stops`;

const d = (ms: number) => ({ "--d": `${ms}ms` }) as CSSProperties;

export function Hero() {
  return (
    <>
      <section
        id="top"
        className="relative -mt-[60px] flex min-h-[min(100svh,860px)] items-end px-4 pb-6 pt-[calc(60px+34svh)] sm:pb-12 lg:pt-[calc(60px+12svh)]"
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/img/hero-1920.jpg"
          srcSet="/img/hero-1100.jpg 1100w, /img/hero-1920.jpg 1920w"
          sizes="(max-width: 700px) 220vw, 100vw"
          alt="Sveti Stefan, the fortified islet on Montenegro's Budva Riviera, with terracotta roofs above a calm sea"
          fetchPriority="high"
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="relative mx-auto w-full max-w-6xl">
          <div className="glass rise max-w-3xl rounded-[16px] p-5 sm:p-8">
            <p className="t-label text-terracottadeep">
              Sat 3 — Sat 10 October 2026 · 7 nights
            </p>
            <h1 className="t-display mt-3 text-adriaticdeep">
              Corfu · Albania
              <span className="block text-terracottadeep">Montenegro</span>
            </h1>
            <p className="t-body mt-4 max-w-xl text-ink">
              One week, three countries, one boys trip. Ferry across the Ionian,
              up the Albanian Riviera, round the Bay of Kotor.
            </p>

            <div className="mt-5 flex flex-wrap gap-2 sm:gap-3">
              <a href="#itinerary" className="btn btn-primary cta max-sm:w-full">
                <span className="cta-swap">
                  <span>Day by day</span>
                  <span aria-hidden>{win}</span>
                </span>
                <span className="cta-arrow" aria-hidden>
                  →
                </span>
              </a>
              <a href="#map" className="btn max-sm:flex-1">
                The map
              </a>
              <a href="#tobook" className="btn max-sm:flex-1">
                Still to book
              </a>
            </div>
          </div>
        </div>
      </section>

      <section aria-label="Trip at a glance" className="px-4 py-10 sm:py-14">
        <div className="mx-auto max-w-6xl">
          <div className="rise flex flex-wrap items-center gap-x-6 gap-y-3" style={d(80)}>
            <div>
              <p className="t-label text-inksoft">{crew.length} of us</p>
              <p className="t-h3 mt-1 text-adriaticdeep">{crew.join(" · ")}</p>
            </div>
            {/* dates confirmed: first weekend of October */}
            <p className="t-caption text-inksoft sm:border-l sm:border-line sm:pl-6">
              <span className="font-semibold text-adriaticdeep">Dates locked.</span>{" "}
              First weekend of October —{" "}
              <span className="font-semibold">Sat 3 → Sat 10 Oct 2026</span> (7
              nights).
            </p>
          </div>

          <div className="rise mt-6 grid gap-3 sm:grid-cols-3" style={d(160)}>
            {legs.map((l, i) => (
              <div key={l.place} className="card p-4">
                <div className="flex items-baseline justify-between">
                  <span className="t-h2" aria-hidden>
                    {l.flag}
                  </span>
                  <span className="t-label text-terracottadeep">Leg {i + 1}</span>
                </div>
                <p className="t-h2 mt-1 text-adriaticdeep">{l.place}</p>
                <p className="t-caption mt-1 text-inksoft">{l.note}</p>
              </div>
            ))}
          </div>

          <ul className="rise mt-4 flex flex-wrap gap-2" style={d(240)}>
            {facts.map((f) => (
              <li key={f} className="tag">
                {f}
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
