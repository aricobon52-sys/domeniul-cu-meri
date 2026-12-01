"use client";

import { useEffect, useRef } from "react";
import { loadGsap } from "@/lib/gsap";
import { Eyebrow } from "@/components/ui/Typography";
import { site } from "@/config/site";

const ICONS: Record<string, string[]> = {
  // farfurie cu tacâmuri
  plate: ["M32 14a18 18 0 1 0 0 36 18 18 0 0 0 0-36Z", "M32 22a10 10 0 1 0 0 20 10 10 0 0 0 0-20Z", "M8 12v14a4 4 0 0 0 4 4", "M12 12v12", "M56 12c-3 0-5 5-5 10s2 8 5 8v22", "M8 12v40"],
  // verighete
  ring: ["M24 40a13 13 0 1 0 0-26 13 13 0 0 0 0 26Z", "M40 48a13 13 0 1 0 0-26 13 13 0 0 0 0 26Z", "M20 10l4-5 4 5", "M24 5v9"],
  // pat
  bed: ["M8 44V22", "M8 30h48a8 8 0 0 1 8 8v6", "M8 44h56", "M8 50v-6", "M56 50v-6", "M18 30v-6a3 3 0 0 1 3-3h10a3 3 0 0 1 3 3v6"],
  // mașină
  car: ["M10 42v6", "M54 42v6", "M6 42h52", "M10 42a6 6 0 0 1-4-6l3-10h46l3 10a6 6 0 0 1-4 6", "M12 26l4-8a4 4 0 0 1 4-2h24a4 4 0 0 1 4 2l4 8", "M16 36h6", "M42 36h6"],
};

/** Iconițe desenate cu linie, care se trasează când intră în ecran. */
export function Experienta() {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let ctx: { revert: () => void } | undefined;
    let cancelled = false;

    void loadGsap().then(({ gsap }) => {
      if (cancelled) return;
      ctx = gsap.context(() => {
        gsap.utils.toArray<SVGPathElement>(".draw-path").forEach((p) => {
          gsap.fromTo(p, { strokeDashoffset: 1 }, {
            strokeDashoffset: 0,
            duration: 1.4,
            ease: "power2.inOut",
            scrollTrigger: { trigger: p.closest(".exp-item"), start: "top 85%", once: true },
            delay: Number(p.dataset.i ?? 0) * 0.12,
          });
        });
      }, root);
    });

    return () => {
      cancelled = true;
      ctx?.revert();
    };
  }, []);

  return (
    <section ref={root} id="experienta" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-[90rem] px-5 sm:px-8">
        <Eyebrow>Experiența completă</Eyebrow>
        <h2 className="mt-6 max-w-[24ch] font-serif text-[clamp(2rem,4.5vw,3.5rem)] leading-[1.05] text-ink">
          De la prima discuție până la ultimul dans
        </h2>

        <ul className="mt-16 grid gap-12 sm:grid-cols-2 lg:grid-cols-4 lg:gap-10">
          {site.experience.map((item) => (
            <li key={item.title} className="exp-item">
              <svg viewBox="0 0 64 64" className="size-14 text-gold-700" fill="none" aria-hidden>
                {ICONS[item.icon].map((d, i) => (
                  <path
                    key={i}
                    d={d}
                    data-i={i}
                    pathLength={1}
                    strokeDasharray={1}
                    strokeDashoffset={0}
                    stroke="currentColor"
                    strokeWidth={1.4}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="draw-path [@media(prefers-reduced-motion:no-preference)]:[stroke-dashoffset:1]"
                  />
                ))}
              </svg>
              <h3 className="mt-6 font-serif text-2xl text-ink">{item.title}</h3>
              <p className="mt-3 text-ink-soft">{item.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
