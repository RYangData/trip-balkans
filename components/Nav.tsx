"use client";

import { useEffect, useState } from "react";

const groups = [
  {
    label: "Explore",
    links: [
      { id: "map", label: "Map" },
      { id: "itinerary", label: "Itinerary" },
    ],
  },
  {
    label: "Eat & swim",
    links: [
      { id: "food", label: "Food & drink" },
      { id: "beaches", label: "Beaches" },
    ],
  },
  {
    label: "Sort out",
    links: [
      { id: "essentials", label: "Logistics" },
      { id: "flights", label: "Flights" },
      { id: "tobook", label: "Still to book" },
    ],
  },
];
const links = groups.flatMap((g) => g.links);

export function Nav() {
  const [active, setActive] = useState<string | null>(null);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActive(e.target.id);
      },
      { rootMargin: "-45% 0px -50% 0px", threshold: 0 }
    );
    links.forEach((l) => {
      const el = document.getElementById(l.id);
      if (el) obs.observe(el);
    });
    const top = document.getElementById("top");
    if (top) obs.observe(top);
    return () => obs.disconnect();
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const current = links.find((l) => l.id === active);

  return (
    <header className="glass glass-bar sticky top-0 z-[1000]">
      <nav
        aria-label="Sections"
        className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-2"
      >
        <a
          href="#top"
          className="t-h2 flex min-h-11 items-center whitespace-nowrap text-adriaticdeep"
        >
          Balkans<span className="text-terracottadeep">.</span>
        </a>

        {/* Desktop: three labelled groups */}
        <div className="hidden items-end gap-5 lg:flex">
          {groups.map((g) => (
            <div key={g.label} className="border-l border-line pl-5 first:border-l-0 first:pl-0">
              <p className="t-label px-3 text-inksoft">{g.label}</p>
              <div className="mt-0.5 flex gap-0.5">
                {g.links.map((l) => (
                  <a
                    key={l.id}
                    href={`#${l.id}`}
                    aria-current={active === l.id ? "location" : undefined}
                    className={`t-caption flex min-h-9 items-center whitespace-nowrap rounded-full px-3 font-semibold transition-colors ${
                      active === l.id
                        ? "bg-adriatic text-white"
                        : "text-adriatic hover:bg-stonedeep"
                    }`}
                  >
                    {l.label}
                  </a>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Phone and tablet: current section + a menu sheet */}
        <div className="flex items-center gap-3 lg:hidden">
          {current && (
            <span className="t-label text-inksoft">{current.label}</span>
          )}
          <button
            type="button"
            aria-expanded={open}
            aria-controls="nav-sheet"
            onClick={() => setOpen((v) => !v)}
            className="btn btn-sm min-h-11"
          >
            {open ? "Close" : "Menu"}
          </button>
        </div>
      </nav>

      {open && (
        <div
          id="nav-sheet"
          className="absolute inset-x-0 top-full max-h-[calc(100svh-64px)] overflow-y-auto border-y border-line bg-stone px-4 pb-5 pt-3 shadow-[0_18px_30px_-22px_rgba(7,38,52,0.5)] lg:hidden"
        >
          {groups.map((g) => (
            <div key={g.label} className="mt-3 first:mt-0">
              <p className="t-label text-inksoft">{g.label}</p>
              <div className="mt-1 grid grid-cols-2 gap-x-3">
                {g.links.map((l) => (
                  <a
                    key={l.id}
                    href={`#${l.id}`}
                    onClick={() => setOpen(false)}
                    aria-current={active === l.id ? "location" : undefined}
                    className={`t-body flex min-h-11 items-center border-b border-line font-semibold ${
                      active === l.id ? "text-terracottadeep" : "text-adriaticdeep"
                    }`}
                  >
                    {l.label}
                  </a>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}
    </header>
  );
}
