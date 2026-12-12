"use client";

import { beaches, beachNote } from "@/lib/beaches";
import { photo } from "@/lib/photos";
import { Reveal } from "./Reveal";
import { PhotoCredit } from "./PhotoCredit";

const groups = [
  {
    key: "corfu" as const,
    title: "🇬🇷 Corfu",
    note: "West-coast coves and the north-coast oddities. Boat trips and hikes as much as sand.",
  },
  {
    key: "riviera" as const,
    title: "🇦🇱 Albanian Riviera",
    note: "The revelation of the trip — white pebble beaches and canyon coves under the mountains, a fraction of Greek prices.",
  },
  {
    key: "montenegro" as const,
    title: "🇲🇪 Montenegro",
    note: "Less about sand, more about the sheltered Bay of Kotor and the iconic Sveti Stefan / Budva Riviera.",
  },
];

export function Beaches() {
  return (
    <div className="space-y-8">
      <p className="t-body max-w-3xl text-inksoft">
        <span className="font-semibold text-adriaticdeep">
          Still swimmable.{" "}
        </span>
        {beachNote}
      </p>

      {groups.map((g) => (
        <div key={g.key}>
          <div className="mb-3 flex flex-wrap items-baseline gap-x-3">
            <h3 className="t-h2 text-adriaticdeep">{g.title}</h3>
            <p className="t-caption text-inksoft">{g.note}</p>
          </div>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {beaches
              .filter((b) => b.group === g.key)
              .map((b, i) => (
                <Reveal key={b.id} delay={Math.min(i, 5) * 0.05} className="h-full">
                  <article className="card flex h-full flex-col overflow-hidden">
                    {(() => {
                      const pic = photo(b.photoId);
                      return pic ? (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img
                          src={pic.photo}
                          alt=""
                          loading="lazy"
                          className="h-40 w-full bg-stonedeep object-cover"
                        />
                      ) : null;
                    })()}
                    <div className="flex flex-1 flex-col p-4">
                      <div className="flex items-start justify-between gap-2">
                        <h4 className="t-h3 text-adriaticdeep">{b.name}</h4>
                        <span className="tag whitespace-nowrap">{b.vibe}</span>
                      </div>
                      <p className="t-label mt-1 text-terracottadeep">
                        {b.distance}
                      </p>
                      {b.warning && (
                        <p className="t-caption mt-2 font-semibold text-terracottadeep">
                          ⚠ {b.warning}
                        </p>
                      )}
                      <p className="t-caption mt-2 flex-1 text-inksoft">
                        {b.blurb}
                      </p>
                      <PhotoCredit pic={photo(b.photoId)} />
                      <a
                        href={b.maps}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn btn-sm btn-solid mt-3 w-fit"
                      >
                        Maps ↗
                      </a>
                    </div>
                  </article>
                </Reveal>
              ))}
          </div>
        </div>
      ))}
    </div>
  );
}
