"use client";

import { useEffect } from "react";
import { loadGsap } from "@/lib/gsap";

/**
 * Ziua devine seară: fundalul paginii trece, legat de scroll, de la crem
 * la apus și apoi la verde închis. Cele trei straturi stau fixe în spatele
 * conținutului; doar opacitatea lor se schimbă, deci nu se redesenează layout-ul.
 *
 * La prefers-reduced-motion rămâne pe crem (static), iar secțiunile de seară
 * își păstrează fundalul propriu, deci contrastul textului nu are de suferit.
 */
export function DayToEvening() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const root = document.documentElement;

    let st: { kill: () => void } | undefined;
    let cancelled = false;

    void loadGsap().then(({ gsap, ScrollTrigger }) => {
      if (cancelled) return;
      st = ScrollTrigger.create({
        trigger: document.body,
        start: "top top",
        end: "bottom bottom",
        scrub: true,
        onUpdate: (self) => {
          const p = self.progress;
          // apusul urcă între 35% și 72%, apoi se stinge sub noapte
          const dusk = gsap.utils.clamp(0, 1, (p - 0.35) / 0.37);
          const night = gsap.utils.clamp(0, 1, (p - 0.68) / 0.22);
          root.style.setProperty("--dusk", String(dusk));
          root.style.setProperty("--night-o", String(night));
        },
      });
    });

    return () => {
      cancelled = true;
      st?.kill();
    };
  }, []);

  return (
    <div className="page-bg" aria-hidden>
      <div className="page-bg__dusk" />
      <div className="page-bg__night" />
    </div>
  );
}
