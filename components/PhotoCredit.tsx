import type { Photo } from "@/lib/types";

/** Attribution line for a Wikimedia Commons photograph (required by the CC licences). */
export function PhotoCredit({ pic }: { pic: Photo | null }) {
  if (!pic?.credit) return null;
  const text = `Photo: ${pic.credit}${pic.licence ? ` · ${pic.licence}` : ""}`;
  return (
    <p className="t-caption mt-3 line-clamp-2 text-inksoft">
      {pic.source ? (
        <a className="link inline-block min-h-6 font-normal" href={pic.source} target="_blank" rel="noopener noreferrer">
          {text}
        </a>
      ) : (
        text
      )}
    </p>
  );
}
