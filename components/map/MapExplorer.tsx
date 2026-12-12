"use client";

import dynamic from "next/dynamic";
import { useMemo, useRef, useState } from "react";
import { spots, categoryLabels, countryLabels } from "@/lib/spots";
import type { Category, Country } from "@/lib/types";
import { useStringSet } from "@/lib/useLocalStorage";

const LeafletMap = dynamic(() => import("./LeafletMap"), {
  ssr: false,
  loading: () => (
    <div className="t-caption grid h-full w-full place-items-center bg-[#d6e6ee] font-semibold text-adriatic">
      Loading the map…
    </div>
  ),
});

const cats = Object.keys(categoryLabels) as Category[];
const countries = Object.keys(countryLabels) as Country[];

export function MapExplorer() {
  const [activeId, setActiveId] = useState<string | null>(null);
  const [cat, setCat] = useState<Category | "all">("all");
  const [country, setCountry] = useState<Country | "all">("all");
  const [onlyFavs, setOnlyFavs] = useState(false);

  const favs = useStringSet("blk:favs");
  const cardRefs = useRef<Record<string, HTMLButtonElement | null>>({});

  const filtered = useMemo(
    () =>
      spots.filter((s) => {
        if (cat !== "all" && s.category !== cat) return false;
        if (country !== "all" && s.country !== country) return false;
        if (onlyFavs && !favs.has(s.id)) return false;
        return true;
      }),
    [cat, country, onlyFavs, favs]
  );

  const selectFromMap = (id: string) => {
    setActiveId(id);
    cardRefs.current[id]?.scrollIntoView({ behavior: "smooth", block: "center" });
  };

  return (
    <div>
      {/* country filter — the important one for a 3-country trip */}
      <div role="group" aria-label="Country" className="mb-3 flex flex-wrap items-center gap-2">
        <span className="t-label w-full text-inksoft sm:w-20">Country</span>
        <button
          type="button"
          aria-pressed={country === "all"}
          onClick={() => setCountry("all")}
          className="chip"
        >
          All countries
        </button>
        {countries.map((c) => (
          <button
            key={c}
            type="button"
            aria-pressed={country === c}
            onClick={() => setCountry(c)}
            className="chip"
          >
            {countryLabels[c]}
          </button>
        ))}
      </div>

      <div role="group" aria-label="Show" className="mb-5 flex flex-wrap items-center gap-2">
        <span className="t-label w-full text-inksoft sm:w-20">Show</span>
        <button
          type="button"
          aria-pressed={cat === "all"}
          onClick={() => setCat("all")}
          className="chip"
        >
          Everything ({spots.length})
        </button>
        {cats.map((c) => (
          <button
            key={c}
            type="button"
            aria-pressed={cat === c}
            onClick={() => setCat(c)}
            className="chip"
          >
            {categoryLabels[c]}
          </button>
        ))}
        <button
          type="button"
          aria-pressed={onlyFavs}
          onClick={() => setOnlyFavs((v) => !v)}
          className="chip"
        >
          ★ Saved{favs.size ? ` (${favs.size})` : ""}
        </button>
      </div>

      <div className="card grid gap-3 overflow-hidden p-2 sm:p-3 lg:grid-cols-[1fr_350px]">
        <div className="h-[480px] overflow-hidden rounded-[10px] sm:h-[540px] lg:order-1 lg:h-[620px]">
          <LeafletMap
            spots={filtered}
            activeId={activeId}
            onSelect={selectFromMap}
            favs={favs.has}
            onToggleFav={favs.toggle}
            fitKey={`${cat}:${country}:${onlyFavs}`}
          />
        </div>

        <div className="thin-scroll flex max-h-[420px] flex-col overflow-y-auto pr-1 sm:max-h-[540px] lg:order-2 lg:max-h-[620px]">
          {filtered.length === 0 && (
            <p className="t-caption p-6 text-center text-inksoft">
              Nothing here — clear a filter.
            </p>
          )}
          {filtered.map((s) => {
            const isActive = s.id === activeId;
            return (
              <button
                key={s.id}
                ref={(el) => {
                  cardRefs.current[s.id] = el;
                }}
                type="button"
                aria-pressed={isActive}
                onClick={() => setActiveId(s.id)}
                className={`border-b border-line px-3 py-3 text-left transition-colors duration-200 last:border-b-0 ${
                  isActive ? "bg-stonedeep" : "hover:bg-stone"
                }`}
              >
                <div className="flex items-baseline justify-between gap-2">
                  <h3 className="t-h3 truncate text-adriaticdeep">{s.name}</h3>
                  {favs.has(s.id) && (
                    <span className="text-terracottadeep" aria-label="Saved">
                      ★
                    </span>
                  )}
                </div>
                <p className="t-label mt-1 text-terracottadeep">
                  {categoryLabels[s.category]} · {s.area}
                </p>
                <p className="t-caption mt-1 line-clamp-2 text-inksoft">
                  {s.blurb}
                </p>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
