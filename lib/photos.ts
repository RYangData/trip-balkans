import type { Photo } from "./types";
import raw from "../scripts/photos.json";

const map = raw as Record<string, Photo | null>;

/** Wikimedia Commons image for a photoId, or null if we never found one. */
export const photo = (id?: string): Photo | null => {
  const p = (id ? map[id] : null) ?? null;
  // Copies of each Commons image live in public/photos (800px wide) so the
  // page never hotlinks; credit, licence and source still come from the manifest.
  return p ? { ...p, photo: `/photos/${id}.jpg` } : null;
};
