"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { BlossomMark } from "@/components/brand/BlossomMark";
import { Eyebrow } from "@/components/ui/Typography";
import { site } from "@/config/site";

/** Carusel cu recenziile reale de pe domeniulcumeri.ro/recenzii */
export function Recenzii() {
  const [i, setI] = useState(0);
  const items = site.testimonials;
  const go = (d: number) => setI((v) => (v + d + items.length) % items.length);

  return (
    <section id="recenzii" data-tone="light" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-[90rem] px-5 sm:px-8">
        <Eyebrow className="text-gold-400">Recenzii</Eyebrow>

        <div className="mt-12 grid gap-10 lg:grid-cols-12">
          <h2 className="font-serif text-[clamp(2rem,4.5vw,3.5rem)] leading-[1.05] lg:col-span-4">
            Ce spun cei care au sărbătorit aici
          </h2>

          <div className="lg:col-span-8">
            <BlossomMark className="size-10 opacity-80" />

            <div className="relative mt-8 min-h-[16rem] sm:min-h-[13rem]">
              <AnimatePresence mode="wait">
                <motion.blockquote
                  key={i}
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -18 }}
                  transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                >
                  <p className="font-serif text-[clamp(1.5rem,3vw,2.5rem)] italic leading-[1.3] text-cream">
                    „{items[i].text}”
                  </p>
                  <footer className="mt-7 text-xs font-semibold uppercase tracking-[0.3em] text-gold-400">
                    {items[i].names}
                  </footer>
                </motion.blockquote>
              </AnimatePresence>
            </div>

            <div className="mt-8 flex items-center gap-4">
              <button
                type="button" onClick={() => go(-1)} aria-label="Recenzia anterioară"
                className="grid size-11 place-items-center rounded-full border border-cream/25 text-cream transition-colors hover:border-cream"
              >
                <svg viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth={1.6} aria-hidden>
                  <path d="M15 5l-7 7 7 7" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </button>
              <button
                type="button" onClick={() => go(1)} aria-label="Recenzia următoare"
                className="grid size-11 place-items-center rounded-full border border-cream/25 text-cream transition-colors hover:border-cream"
              >
                <svg viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth={1.6} aria-hidden>
                  <path d="M9 5l7 7-7 7" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </button>
              <span className="ml-2 text-xs uppercase tracking-[0.2em] text-cream/55">
                {i + 1} / {items.length}
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
