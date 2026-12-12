"use client";

import {
  flights,
  flightNote,
  OUT_DATE,
  BACK_DATE,
  type FlightOption,
} from "@/lib/flights";
import { Reveal } from "./Reveal";

const groups: { leg: "out" | "back"; title: string; sub: string }[] = [
  {
    leg: "out",
    title: "Out — London → Corfu",
    sub: `${OUT_DATE} · fly into CFU to start on the island`,
  },
  {
    leg: "back",
    title: "Back — Montenegro → London",
    sub: `${BACK_DATE} · home from Tivat or Podgorica, no backtracking`,
  },
];

export function Flights() {
  return (
    <div className="space-y-8">
      <p className="t-body max-w-3xl text-inksoft">
        <span className="font-semibold text-adriaticdeep">
          Candidates, not bookings.{" "}
        </span>
        {flightNote}
      </p>

      {groups.map((g) => {
        const list = flights.filter((f) => f.leg === g.leg);
        return (
          <div key={g.leg}>
            <div className="mb-3 flex flex-wrap items-baseline gap-x-3">
              <h3 className="t-h2 text-adriaticdeep">{g.title}</h3>
              <p className="t-caption text-inksoft">{g.sub}</p>
            </div>
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {list.map((f, i) => (
                <Reveal key={f.id} delay={Math.min(i, 5) * 0.05} className="h-full">
                  <FlightCard f={f} />
                </Reveal>
              ))}
            </div>
          </div>
        );
      })}
    </div>
  );
}

function FlightCard({ f }: { f: FlightOption }) {
  return (
    <article className="card flex h-full flex-col p-4">
      <div className="flex min-h-7 items-center justify-between gap-2">
        <h4 className="t-h3 flex items-baseline gap-1.5 text-adriaticdeep">
          <span>{f.fromCode}</span>
          <span className="text-terracottadeep" aria-hidden>
            →
          </span>
          <span className="sr-only">to</span>
          <span>{f.toCode}</span>
        </h4>
        {f.recommended && (
          <span className="tag tag-accent whitespace-nowrap">Pick first</span>
        )}
      </div>
      <p className="t-label mt-1 text-terracottadeep">
        {f.from} → {f.to}
      </p>

      <div className="mt-3 flex flex-wrap gap-1.5">
        <span className="tag">{f.direct ? "Direct" : "1 stop"}</span>
        <span className="tag">{f.duration}</span>
        <span className="tag">{f.priceBand}</span>
      </div>

      <p className="t-caption mt-3 font-semibold text-adriaticdeep">
        {f.airlines}
      </p>
      <p className="t-caption mt-1.5 flex-1 text-inksoft">{f.note}</p>

      <div className="mt-4 flex flex-wrap gap-2">
        <a
          href={f.search}
          target="_blank"
          rel="noopener noreferrer"
          className="btn btn-sm btn-solid"
        >
          Skyscanner ↗
        </a>
        <a
          href={f.gsearch}
          target="_blank"
          rel="noopener noreferrer"
          className="btn btn-sm"
        >
          Google Flights ↗
        </a>
      </div>
    </article>
  );
}
