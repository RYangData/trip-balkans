import type { ReactNode } from "react";
import { Reveal } from "./Reveal";

export function Section({
  id,
  eyebrow,
  title,
  intro,
  children,
}: {
  id: string;
  eyebrow?: string;
  title: string;
  intro?: ReactNode;
  children: ReactNode;
}) {
  return (
    <section id={id} className="scroll-mt-20 border-t border-line py-14 sm:py-20">
      <div className="mx-auto max-w-6xl px-4">
        <Reveal>
          <div className="mb-8">
            {eyebrow && (
              <p className="t-label mb-2 text-terracottadeep">{eyebrow}</p>
            )}
            <h2 className="t-h1 text-adriaticdeep">{title}</h2>
            {intro && (
              <p className="t-body mt-3 max-w-2xl text-inksoft">{intro}</p>
            )}
          </div>
        </Reveal>
        {children}
      </div>
    </section>
  );
}
