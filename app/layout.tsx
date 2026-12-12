import type { Metadata } from "next";
import { Zilla_Slab, Work_Sans } from "next/font/google";
import "./globals.css";

const zilla = Zilla_Slab({
  variable: "--font-zilla",
  subsets: ["latin", "latin-ext"],
  weight: ["600", "700"],
  display: "swap",
});

const work = Work_Sans({
  variable: "--font-work",
  subsets: ["latin", "latin-ext"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Balkans — Boys Trip · Corfu → Albania → Montenegro · Oct 2026",
  description:
    "Map, itinerary, food, beaches and logistics for a one-week trip across Corfu, Albania and Montenegro. Richard, Sahil, Andy, Wrijoy, Ben, Matt.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${zilla.variable} ${work.variable} h-full`}>
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
