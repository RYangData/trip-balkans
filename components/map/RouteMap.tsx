"use client";

import dynamic from "next/dynamic";
import type { MapPoint } from "./RouteMapInner";

export type { MapPoint };

const RouteMapInner = dynamic(() => import("./RouteMapInner"), {
  ssr: false,
  loading: () => (
    <div className="grid h-full w-full place-items-center t-caption bg-[#d6e6ee] font-semibold text-adriatic">
      Loading map…
    </div>
  ),
});

export function RouteMap({
  points,
  line = true,
  className = "",
}: {
  points: MapPoint[];
  line?: boolean;
  className?: string;
}) {
  return (
    <div
      className={`card overflow-hidden ${className}`}
    >
      <RouteMapInner points={points} line={line} />
    </div>
  );
}
