"use client";

import { useEffect, useRef } from "react";
import {
  MapContainer,
  TileLayer,
  Marker,
  Popup,
  Tooltip,
  useMap,
} from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import type { Spot } from "@/lib/types";
import { categoryEmoji } from "@/lib/spots";
import { photo } from "@/lib/photos";

function pinIcon(emoji: string, cls: string) {
  return L.divIcon({
    className: "",
    html: `<div class="blk-pin ${cls}"><span>${emoji}</span></div>`,
    iconSize: [30, 30],
    iconAnchor: [15, 30],
    popupAnchor: [0, -28],
  });
}

function FlyController({ spot }: { spot: Spot | null }) {
  const map = useMap();
  useEffect(() => {
    if (spot) map.flyTo([spot.lat, spot.lng], 14, { duration: 0.8 });
  }, [spot, map]);
  return null;
}

/**
 * Refit the view when the filter changes.
 *
 * This trip spans ~300 km and THREE countries (Corfu → Albania → Montenegro),
 * so there's no single sensible "city" frame. The deliberate multi-country
 * solution:
 *   - "Everything" / any category across all three countries → fit the whole
 *     arc (that IS the right default here — the point is the journey).
 *   - As soon as the visible pins all sit in ONE country, fit tightly to that
 *     country so it's readable instead of a speck on a regional map.
 *   - A single pin → a close zoom.
 * Keyed on fitKey so picking a spot (FlyController) doesn't yank the frame back.
 */
function FitToFilter({ spots, fitKey }: { spots: Spot[]; fitKey: string }) {
  const map = useMap();
  useEffect(() => {
    if (spots.length === 0) return;
    if (spots.length === 1) {
      map.setView([spots[0].lat, spots[0].lng], 13);
      return;
    }
    const countries = new Set(spots.map((s) => s.country));
    const bounds = L.latLngBounds(spots.map((s) => [s.lat, s.lng]));
    // One country in view → tighter padding & a max zoom so a two-pin country
    // doesn't zoom to street level. Multiple countries → frame the whole arc.
    const single = countries.size === 1;
    map.fitBounds(bounds, {
      padding: single ? [50, 50] : [40, 40],
      maxZoom: single ? 12 : 9,
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [fitKey, map]);
  return null;
}

export default function LeafletMap({
  spots,
  activeId,
  onSelect,
  favs,
  onToggleFav,
  fitKey,
}: {
  spots: Spot[];
  activeId: string | null;
  onSelect: (id: string) => void;
  favs: (id: string) => boolean;
  onToggleFav: (id: string) => void;
  fitKey: string;
}) {
  const active = spots.find((s) => s.id === activeId) ?? null;
  const markerRefs = useRef<Record<string, L.Marker | null>>({});

  useEffect(() => {
    if (activeId && markerRefs.current[activeId]) {
      const t = setTimeout(() => markerRefs.current[activeId]?.openPopup(), 850);
      return () => clearTimeout(t);
    }
  }, [activeId]);

  return (
    <MapContainer
      // Centre roughly on the Sarandë strait — the middle of the three-country arc.
      center={[40.5, 19.8]}
      zoom={8}
      scrollWheelZoom={false}
      className="h-full w-full"
    >
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
        url="https://tile.openstreetmap.org/{z}/{x}/{y}.png"
        maxZoom={19}
      />
      <FitToFilter spots={spots} fitKey={fitKey} />
      <FlyController spot={active} />

      {spots.map((s) => {
        const isFav = favs(s.id);
        const cls = [s.id === activeId ? "is-active" : "", isFav ? "is-fav" : ""]
          .filter(Boolean)
          .join(" ");
        const wiki = photo(s.photoId);
        const pic =
          wiki ??
          (s.image
            ? { photo: s.image, credit: null, licence: null, source: null }
            : null);
        return (
          <Marker
            key={s.id}
            position={[s.lat, s.lng]}
            icon={pinIcon(categoryEmoji[s.category], cls)}
            ref={(m) => {
              markerRefs.current[s.id] = m;
            }}
            eventHandlers={{ click: () => onSelect(s.id) }}
          >
            {/* hover preview — image + name, no click needed */}
            <Tooltip direction="top" offset={[0, -30]} opacity={1} className="blk-tip">
              <div className="w-[190px]">
                {pic && (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={pic.photo}
                    alt={s.name}
                    loading="lazy"
                    className="h-24 w-full object-cover"
                  />
                )}
                <div className="px-3 py-2">
                  <p className="t-h3 text-adriaticdeep">{s.name}</p>
                  <p className="t-label mt-0.5 text-terracottadeep">{s.area}</p>
                </div>
              </div>
            </Tooltip>

            <Popup autoPan keepInView autoPanPadding={[24, 90]} maxWidth={256}>
              <div>
                {pic && (
                  <a
                    href={pic.source ?? s.maps}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Photo source for ${s.name}`}
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={pic.photo}
                      alt=""
                      loading="lazy"
                      className="h-32 w-full object-cover"
                    />
                  </a>
                )}
                <div className="p-3">
                  <p className="t-label text-terracottadeep">{s.area}</p>
                  <h3 className="t-h3 mt-0.5 text-adriaticdeep">{s.name}</h3>
                  <p className="blk-pop-blurb t-caption mt-1 text-inksoft">
                    {s.blurb}
                  </p>
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    <a
                      href={s.maps}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-sm btn-solid"
                    >
                      Google Maps ↗
                    </a>
                    {s.link && (
                      <a
                        href={s.link.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn btn-sm"
                      >
                        {s.link.label}
                      </a>
                    )}
                    <button
                      type="button"
                      aria-pressed={isFav}
                      onClick={() => onToggleFav(s.id)}
                      className="btn btn-sm"
                    >
                      {isFav ? "★ Saved" : "☆ Save"}
                    </button>
                  </div>
                  {pic?.credit && (
                    <p className="t-caption mt-2 text-inksoft">
                      Photo: {pic.credit}
                      {pic.licence ? ` · ${pic.licence}` : ""} · Wikimedia
                    </p>
                  )}
                </div>
              </div>
            </Popup>
          </Marker>
        );
      })}
    </MapContainer>
  );
}
