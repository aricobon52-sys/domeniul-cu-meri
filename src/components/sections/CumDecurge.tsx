"use client";

import { useEffect, useRef } from "react";
import { loadGsap } from "@/lib/gsap";
import { BlossomMark } from "@/components/brand/BlossomMark";
import { Eyebrow } from "@/components/ui/Typography";
import { site } from "@/config/site";

/** Punctele unde înflorește câte o floare, pe înălțimea ramurii. */
const STOPS = [0.14, 0.38, 0.62, 0.87];

const BRANCH =
  "M60 0 C 60 60, 22 110, 34 180 C 46 250, 92 280, 78 360 C 66 430, 20 470, 32 545 C 44 620, 90 650, 76 730 C 64 800, 30 840, 44 900 C 54 945, 60 975, 60 1000";

const TWIGS = [
  "M34 180 C 14 168, 6 150, 8 132",
  "M78 360 C 100 350, 112 330, 112 310",
  "M32 545 C 12 534, 4 516, 6 496",
  "M76 730 C 98 720, 110 700, 110 680",
];

/**
 * O ramură de măr care se desenează odată cu scroll-ul; la fiecare pas
 * (Vizită → Degustare → Planificare → Ziua cea mare) înflorește o floare.
 */
export function CumDecurge() {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let ctx: { revert: () => void } | undefined;
    let cancelled = false;

    void loadGsap().then(({ gsap }) => {
      if (cancelled) return;
      ctx = gsap.context(() => {
        const tl = gsap.timeline({
          scrollTrigger: { trigger: root.current, start: "top 72%", end: "bottom 85%", scrub: 0.7 },
        });

        tl.to(".branch-main", { strokeDashoffset: 0, ease: "none", duration: 1 }, 0);

        STOPS.forEach((s, i) => {
          tl.to(`.twig-${i}`, { strokeDashoffset: 0, ease: "none", duration: 0.08 }, s);
          tl.fromTo(`.bloom-${i}`,
            { scale: 0, opacity: 0, rotate: -40 },
            { scale: 1, opacity: 1, rotate: 0, ease: "back.out(2)", duration: 0.12 }, s);
          tl.fromTo(`.step-${i}`,
            { opacity: 0, y: 26 },
            { opacity: 1, y: 0, ease: "power2.out", duration: 0.12 }, s);
        });
      }, root);
    });

    return () => {
      cancelled = true;
      ctx?.revert();
    };
  }, []);

  return (
    <section ref={root} id="cum-decurge" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-[90rem] px-5 sm:px-8">
        <Eyebrow>Cum decurge</Eyebrow>
        <h2 className="mt-6 max-w-[22ch] font-serif text-[clamp(2rem,4.5vw,3.5rem)] leading-[1.05] text-ink">
          Patru pași până la ziua cea mare
        </h2>

        <div className="relative mt-16 grid gap-0 sm:mt-20 lg:grid-cols-[9rem_1fr]">
          {/* Ramura */}
          <div aria-hidden className="pointer-events-none absolute left-0 top-0 h-full w-20 sm:w-28 lg:relative lg:w-36">
            <svg viewBox="0 0 120 1000" preserveAspectRatio="none" className="h-full w-full text-sage-700">
              <path
                d={BRANCH}
                className="branch-main [@media(prefers-reduced-motion:no-preference)]:[stroke-dashoffset:1]"
                pathLength={1}
                strokeDasharray={1}
                strokeDashoffset={0}
                fill="none"
                stroke="currentColor"
                strokeWidth={2.5}
                strokeLinecap="round"
                vectorEffect="non-scaling-stroke"
              />
              {TWIGS.map((d, i) => (
                <path
                  key={i}
                  d={d}
                  className={`twig-${i} [@media(prefers-reduced-motion:no-preference)]:[stroke-dashoffset:1]`}
                  pathLength={1}
                  strokeDasharray={1}
                  strokeDashoffset={0}
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={1.6}
                  strokeLinecap="round"
                  vectorEffect="non-scaling-stroke"
                />
              ))}
            </svg>

            {/* Florile stau peste ramură, la înălțimea fiecărui pas */}
            {STOPS.map((s, i) => (
              <BlossomMark
                key={i}
                className={`bloom-${i} absolute size-9 -translate-x-1/2 -translate-y-1/2 sm:size-11`}
                style={{ left: `${[28, 65, 27, 63][i]}%`, top: `${s * 100}%` }}
              />
            ))}
          </div>

          {/* Pașii */}
          <ol className="ml-24 flex flex-col gap-16 sm:ml-32 sm:gap-24 lg:ml-0">
            {site.steps.map((step, i) => (
              <li
                key={step.title}
                className={`step-${i} [@media(prefers-reduced-motion:no-preference)]:opacity-0`}
              >
                <p className="font-sans text-xs font-semibold uppercase tracking-[0.3em] text-gold-700">
                  Pasul {i + 1}
                </p>
                <h3 className="mt-3 font-serif text-3xl text-ink sm:text-4xl">{step.title}</h3>
                <p className="mt-3 max-w-[46ch] text-ink-soft">{step.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
