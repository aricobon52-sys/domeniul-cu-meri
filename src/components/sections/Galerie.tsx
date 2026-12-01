"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Eyebrow } from "@/components/ui/Typography";
import { venueImages, galleryFilters, type ImageTag } from "@/config/images";
import { cn } from "@/lib/cn";

type Filter = ImageTag | "toate";

/**
 * Galerie masonry filtrabilă. Miniatura și imaginea mare împart același
 * `layoutId`, deci lightbox-ul crește din miniatură în loc să apară brusc.
 * Tastatură: Escape închide, săgețile schimbă imaginea. Pe mobil, swipe.
 */
export function Galerie() {
  const [filter, setFilter] = useState<Filter>("toate");
  const [openAt, setOpenAt] = useState<number | null>(null);
  const reduced = useReducedMotion();
  const closeRef = useRef<HTMLButtonElement>(null);
  const lastFocused = useRef<HTMLElement | null>(null);

  const shown = filter === "toate" ? venueImages : venueImages.filter((i) => i.tag === filter);
  const current = openAt === null ? null : shown[openAt];

  const close = useCallback(() => {
    setOpenAt(null);
    lastFocused.current?.focus();
  }, []);

  const step = useCallback(
    (d: number) => setOpenAt((v) => (v === null ? v : (v + d + shown.length) % shown.length)),
    [shown.length],
  );

  useEffect(() => {
    if (openAt === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    document.addEventListener("keydown", onKey);
    document.documentElement.style.overflow = "hidden";
    closeRef.current?.focus();
    return () => {
      document.removeEventListener("keydown", onKey);
      document.documentElement.style.overflow = "";
    };
  }, [openAt, close, step]);

  return (
    <section id="galerie" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-[90rem] px-5 sm:px-8">
        <Eyebrow>Galerie</Eyebrow>
        <h2 className="mt-6 max-w-[20ch] font-serif text-[clamp(2rem,4.5vw,3.5rem)] leading-[1.05] text-ink">
          Cum arată o zi aici
        </h2>

        {/* Filtre */}
        <div role="group" aria-label="Filtrează galeria" className="mt-10 flex flex-wrap gap-2.5">
          {galleryFilters.map((f) => {
            const active = filter === f.tag;
            const count = f.tag === "toate" ? venueImages.length : venueImages.filter((i) => i.tag === f.tag).length;
            return (
              <button
                key={f.tag}
                type="button"
                onClick={() => { setFilter(f.tag as Filter); setOpenAt(null); }}
                aria-pressed={active}
                className={cn(
                  "rounded-full border px-4 py-2 text-[0.75rem] font-semibold uppercase tracking-[0.16em] transition-colors duration-300",
                  active ? "border-cherry-500 bg-cherry-500 text-paper" : "border-ink/20 text-ink-soft hover:border-ink/50",
                )}
              >
                {f.label}
                <span className="ml-2 opacity-60">{count}</span>
              </button>
            );
          })}
        </div>

        {/* Masonry */}
        <motion.div layout className="mt-10 columns-2 gap-4 sm:gap-5 lg:columns-3 xl:columns-4">
          <AnimatePresence mode="popLayout" initial={false}>
            {shown.map((im, i) => (
              <motion.button
                key={im.name}
                type="button"
                layout
                layoutId={reduced ? undefined : `foto-${im.name}`}
                initial={{ opacity: 0, scale: 0.94 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.94 }}
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                onClick={(e) => { lastFocused.current = e.currentTarget; setOpenAt(i); }}
                aria-label={`Deschide: ${im.alt}`}
                className="group mb-4 block w-full break-inside-avoid overflow-hidden sm:mb-5"
              >
                <span className="relative block overflow-hidden">
                  <Image
                    src={im.src}
                    alt={im.alt}
                    width={im.width}
                    height={im.height}
                    sizes="(max-width: 640px) 46vw, (max-width: 1024px) 30vw, 23vw"
                    placeholder="blur"
                    blurDataURL={im.blurDataURL}
                    className="h-auto w-full transition-transform duration-[900ms] ease-[var(--ease-silk)] group-hover:scale-[1.05]"
                  />
                  <span
                    aria-hidden
                    className="absolute inset-0 bg-ink/0 transition-colors duration-500 group-hover:bg-ink/15"
                  />
                </span>
              </motion.button>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {current && (
          <motion.div
            className="fixed inset-0 z-[70] flex items-center justify-center p-4 sm:p-8"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            role="dialog"
            aria-modal="true"
            aria-label={current.alt}
          >
            <motion.div
              className="absolute inset-0 bg-night/92 backdrop-blur-sm"
              onClick={close}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            />

            <motion.div
              layoutId={reduced ? undefined : `foto-${current.name}`}
              className="relative max-h-full w-full max-w-5xl"
              drag={reduced ? false : "x"}
              dragConstraints={{ left: 0, right: 0 }}
              dragElastic={0.18}
              onDragEnd={(_, info) => {
                if (info.offset.x < -70) step(1);
                else if (info.offset.x > 70) step(-1);
              }}
            >
              <Image
                src={current.src}
                alt={current.alt}
                width={current.width}
                height={current.height}
                sizes="(max-width: 1024px) 92vw, 64rem"
                placeholder="blur"
                blurDataURL={current.blurDataURL}
                className="max-h-[78svh] w-full object-contain"
              />
              <p className="mx-auto mt-4 max-w-[70ch] text-center text-sm text-cream/80">{current.alt}</p>
            </motion.div>

            {/* Comenzi */}
            <button
              ref={closeRef}
              type="button"
              onClick={close}
              aria-label="Închide galeria"
              className="absolute right-4 top-4 z-10 grid size-12 place-items-center rounded-full border border-cream/30 text-cream transition-colors hover:border-cream sm:right-8 sm:top-8"
            >
              <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth={1.6} aria-hidden>
                <path d="M6 6l12 12M18 6L6 18" strokeLinecap="round" />
              </svg>
            </button>

            <button
              type="button"
              onClick={() => step(-1)}
              aria-label="Imaginea anterioară"
              className="absolute left-3 z-10 grid size-12 place-items-center rounded-full border border-cream/25 text-cream transition-colors hover:border-cream sm:left-6"
            >
              <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth={1.6} aria-hidden>
                <path d="M15 5l-7 7 7 7" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>

            <button
              type="button"
              onClick={() => step(1)}
              aria-label="Imaginea următoare"
              className="absolute right-3 z-10 grid size-12 place-items-center rounded-full border border-cream/25 text-cream transition-colors hover:border-cream sm:right-6"
            >
              <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth={1.6} aria-hidden>
                <path d="M9 5l7 7-7 7" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>

            <p className="absolute bottom-5 left-1/2 -translate-x-1/2 text-xs uppercase tracking-[0.2em] text-cream/60">
              {openAt! + 1} / {shown.length}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
