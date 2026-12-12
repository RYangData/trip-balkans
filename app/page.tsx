import { Nav } from "@/components/Nav";
import { Hero } from "@/components/Hero";
import { Section } from "@/components/Section";
import { MapExplorer } from "@/components/map/MapExplorer";
import { Itinerary } from "@/components/Itinerary";
import { FoodGuide } from "@/components/FoodGuide";
import { Beaches } from "@/components/Beaches";
import { Essentials } from "@/components/Essentials";
import { Flights } from "@/components/Flights";
import { StillToBook } from "@/components/StillToBook";
import { spots } from "@/lib/spots";

export default function Home() {
  return (
    <>
      <Nav />
      <main className="flex-1">
        <Hero />

        <Section
          id="map"
          eyebrow="One map, everything"
          title="The map"
          intro={`All ${spots.length} pins across three countries — sights, beaches, food & drink, viewpoints, the airports, ferry ports, border crossings and stay areas. Filter by country or category; click a pin or a card.`}
        >
          <MapExplorer />
        </Section>

        <Section
          id="itinerary"
          eyebrow="Sat → Sat · 7 nights"
          title="Day by day"
          intro="Corfu, ferry to Albania, up the Riviera, across to Montenegro. Switch days; the mini-map follows the numbered stops."
        >
          <Itinerary />
        </Section>

        <Section
          id="food"
          eyebrow="Eat & drink"
          title="Food & drink"
          intro="Three cuisines in a week — Venetian-Corfiot, Ottoman-Albanian, Adriatic-Montenegrin. All on the map too."
        >
          <FoodGuide />
        </Section>

        <Section
          id="beaches"
          eyebrow="Sea ~22 °C"
          title="Beaches & swimming"
          intro="Corfu's coves, the Albanian Riviera, and Montenegro's bay and Budva Riviera. Still swimmable in early October."
        >
          <Beaches />
        </Section>

        <Section
          id="essentials"
          eyebrow="The hard part"
          title="Logistics & essentials"
          intro="The ferry, three currencies, Schengen at every hop, and the cross-border hire-car trap. This matters more than for a one-city trip — read it before you book."
        >
          <Essentials />
        </Section>

        <Section
          id="flights"
          eyebrow="Getting there · open-jaw"
          title="Flights from London"
          intro="In to Corfu on Sat 3 Oct, home from Montenegro on Sat 10 Oct — never backtrack. Researched route options with the airlines that actually fly each leg; links open live prices for the real dates. Nothing is booked."
        >
          <Flights />
        </Section>

        <Section
          id="tobook"
          eyebrow="Checklist"
          title="Still to book"
          intro="Nothing is held yet. Here's everything that needs sorting — flights, the ferry, three lots of accommodation, cars and transfers."
        >
          <StillToBook />
        </Section>
      </main>

      <footer className="border-t border-line px-4 py-10 text-center">
        <p className="t-h3 text-adriaticdeep">
          Corfu · Albania · Montenegro — 3–10 Oct 2026
        </p>
        <p className="t-caption mt-1 text-inksoft">
          Richard · Sahil · Andy · Wrijoy · Ben · Matt
        </p>
        <p className="t-caption mx-auto mt-3 max-w-2xl text-inksoft">
          Dates: Sat 3 → Sat 10 Oct 2026 (first weekend of October). Coordinates
          geocoded via OpenStreetMap; photos via Wikimedia Commons, credited on
          each card. Header photo: Sveti Stefan by{" "}
          <a
            className="link"
            href="https://commons.wikimedia.org/wiki/File:Sveti_Stefan,_Montenegro,_2014-04-18,_DD_01.JPG"
            target="_blank"
            rel="noopener noreferrer"
          >
            Diego Delso
          </a>
          , CC BY-SA 3.0.
        </p>
      </footer>
    </>
  );
}
