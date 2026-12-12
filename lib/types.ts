export type Country = "gr" | "al" | "me";

export type Category =
  | "sight"
  | "beach"
  | "food"
  | "drink"
  | "viewpoint"
  | "stay"
  | "transport"
  | "border";

export interface Spot {
  id: string;
  name: string;
  category: Category;
  country: Country;
  area: string;
  lat: number;
  lng: number;
  blurb: string;
  maps: string;
  /** Key into scripts/photos.json — drives the hover + popup image. */
  photoId?: string;
  /** Extra outbound link shown in the popup. */
  link?: { label: string; href: string };
  /** Direct image URL, for pins whose photo isn't in the Wikimedia manifest. */
  image?: string;
}

export type FoodKind = "corfiot" | "albanian" | "montenegrin" | "sweet" | "drink";

export interface FoodPlace {
  id: string;
  name: string;
  kind: FoodKind;
  country: Country;
  eat: string; // the dish / what to order
  area: string;
  blurb: string;
  lat: number;
  lng: number;
  maps: string;
  site?: string;
}

export interface Beach {
  id: string;
  name: string;
  country: Country;
  group: "corfu" | "riviera" | "montenegro";
  distance: string;
  vibe: string;
  blurb: string;
  lat: number;
  lng: number;
  maps: string;
  /** Key into scripts/photos.json — Wikimedia Commons image. */
  photoId?: string;
  /** Set when access is restricted/seasonal, so the card can warn. */
  warning?: string;
}

export interface Photo {
  photo: string;
  credit: string | null;
  licence: string | null;
  source: string | null;
}

export interface DayPlan {
  id: string;
  date: string;
  label: string;
  title: string;
  summary: string;
  items: {
    time: string;
    title: string;
    detail: string;
    lat?: number;
    lng?: number;
    maps?: string;
  }[];
}
