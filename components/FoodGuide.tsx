"use client";

import { useMemo, useState } from "react";
import { food, kindLabels, foodNotes } from "@/lib/food";
import { photo } from "@/lib/photos";
import type { FoodKind } from "@/lib/types";
import { Reveal } from "./Reveal";
import { PhotoCredit } from "./PhotoCredit";

const kinds = Object.keys(kindLabels) as FoodKind[];

export function FoodGuide() {
  const [kind, setKind] = useState<FoodKind | "all">("all");
  const list = useMemo(
    () => (kind === "all" ? food : food.filter((f) => f.kind === kind)),
    [kind]
  );

  return (
    <div>
      {/* the things to know */}
      <div className="mb-9 grid gap-x-6 gap-y-5 sm:grid-cols-2 lg:grid-cols-4">
        {foodNotes.map((n) => (
          <div key={n.t} className="border-t-2 border-terracotta pt-3">
            <p className="t-h3 text-adriaticdeep">{n.t}</p>
            <p className="t-caption mt-1 text-inksoft">{n.d}</p>
          </div>
        ))}
      </div>

      <div className="mb-5 flex flex-wrap gap-2">
        <button type="button" aria-pressed={kind === "all"} onClick={() => setKind("all")} className="chip">
          All ({food.length})
        </button>
        {kinds.map((k) => (
          <button key={k} type="button" aria-pressed={kind === k} onClick={() => setKind(k)} className="chip">
            {kindLabels[k]}
          </button>
        ))}
      </div>

      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {list.map((f, i) => (
          <Reveal key={f.id} delay={Math.min(i, 6) * 0.04} className="h-full">
            <article className="card flex h-full flex-col overflow-hidden">
              {(() => {
                const pic = photo(`f-${f.id}`);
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
                <p className="t-label text-terracottadeep">{f.area}</p>
                <h3 className="t-h3 mt-1 text-adriaticdeep">{f.name}</h3>
                <p className="t-caption mt-2 font-semibold text-adriaticdeep">
                  {f.eat}
                </p>
                <p className="t-caption mt-1 flex-1 text-inksoft">{f.blurb}</p>
                <PhotoCredit pic={photo(`f-${f.id}`)} />
                <div className="mt-3 flex flex-wrap gap-2">
                  <a
                    href={f.maps}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-sm btn-solid"
                  >
                    Maps ↗
                  </a>
                  {f.site && (
                    <a
                      href={f.site}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-sm"
                    >
                      Website ↗
                    </a>
                  )}
                </div>
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </div>
  );
}
