"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { itinerary } from "@/lib/itinerary";
import { RouteMap, type MapPoint } from "./map/RouteMap";

export function Itinerary() {
  const [active, setActive] = useState(itinerary[0].id);
  const day = itinerary.find((d) => d.id === active)!;

  const points: MapPoint[] = day.items
    .filter((i) => i.lat != null && i.lng != null)
    .map((i, idx) => ({
      id: `${day.id}-${idx}`,
      lat: i.lat!,
      lng: i.lng!,
      label: i.title,
      blurb: `${i.time} · ${i.detail}`,
      maps: i.maps,
      badge: String(idx + 1),
    }));

  return (
    <div>
      <div className="mb-6 grid grid-cols-2 gap-2 sm:grid-cols-4 lg:grid-cols-8">
        {itinerary.map((d) => (
          <button
            key={d.id}
            type="button"
            aria-pressed={d.id === active}
            onClick={() => setActive(d.id)}
            className={`rounded-[12px] border px-3 py-2.5 text-left transition-colors duration-200 ${
              d.id === active
                ? "border-adriatic bg-adriatic text-white"
                : "border-line bg-card text-adriaticdeep hover:border-adriatic"
            }`}
          >
            <span className="t-h3 block">{d.date}</span>
            <span
              className={`t-caption block ${
                d.id === active ? "text-white" : "text-inksoft"
              }`}
            >
              {d.label}
            </span>
          </button>
        ))}
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={day.id}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.3 }}
          className="grid gap-5 lg:grid-cols-[1fr_1.05fr]"
        >
          <div className="card p-5 sm:p-6">
            <h3 className="t-h2 text-adriaticdeep">{day.title}</h3>
            <p className="t-body mt-2 text-inksoft">{day.summary}</p>
            <ol className="mt-5 space-y-4">
              {day.items.map((it, idx) => (
                <li key={idx} className="flex gap-3">
                  <div className="flex flex-col items-center">
                    <span className="t-label grid h-7 w-7 flex-none place-items-center rounded-full bg-adriatic tracking-normal text-white">
                      {it.lat != null
                        ? day.items.filter((x, i) => x.lat != null && i <= idx)
                            .length
                        : "·"}
                    </span>
                    {idx < day.items.length - 1 && (
                      <span className="mt-1 w-px flex-1 bg-line" />
                    )}
                  </div>
                  <div className="pb-1">
                    <div className="flex flex-wrap items-baseline gap-x-2">
                      <span className="t-label text-terracottadeep">
                        {it.time}
                      </span>
                      <h4 className="t-h3 text-adriaticdeep">{it.title}</h4>
                    </div>
                    <p className="t-caption mt-1 text-inksoft">{it.detail}</p>
                    {it.maps && (
                      <a
                        href={it.maps}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="link t-caption mt-1 inline-flex min-h-8 items-center"
                      >
                        Open in Google Maps ↗
                      </a>
                    )}
                  </div>
                </li>
              ))}
            </ol>
          </div>

          <div className="min-h-[380px]">
            <RouteMap points={points} className="h-[380px] lg:h-full" />
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
