"use client";

import { useEffect } from "react";
import { loadGsap } from "@/lib/gsap";

/**
 * Scroll lin (Lenis) sincronizat cu GSAP ScrollTrigger. Oprit la reduced-motion.
 *
 * Recalculează pozițiile după ce se încarcă fonturile și imaginile: altfel
 * ScrollTrigger reține înălțimile de la primul randare, iar secțiunile fixate
 * (arcada Oranjeriei, scroll-ul orizontal) rămân blocate la progres zero.
 */
export function SmoothScroll() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let cleanup: (() => void) | undefined;
    let cancelled = false;

    void (async () => {
      const [{ gsap, ScrollTrigger }, { default: Lenis }] = await Promise.all([
        loadGsap(),
        import("lenis"),
      ]);
      if (cancelled) return;

      const lenis = new Lenis({ lerp: 0.09, smoothWheel: true });
      lenis.on("scroll", ScrollTrigger.update);

      const tick = (time: number) => lenis.raf(time * 1000);
      gsap.ticker.add(tick);
      gsap.ticker.lagSmoothing(0);

      const refresh = () => ScrollTrigger.refresh();

      document.fonts?.ready.then(refresh).catch(() => {});
      if (document.readyState === "complete") refresh();
      else window.addEventListener("load", refresh, { once: true });

      // ScrollTrigger își recalculează singur pozițiile la redimensionare;
      // aici avem nevoie doar de câteva reluări după ce se așază conținutul.
      const t1 = setTimeout(refresh, 400);
      const t2 = setTimeout(refresh, 1500);

      cleanup = () => {
        clearTimeout(t1);
        clearTimeout(t2);
        window.removeEventListener("load", refresh);
        gsap.ticker.remove(tick);
        lenis.destroy();
      };
    })();

    return () => {
      cancelled = true;
      cleanup?.();
    };
  }, []);

  return null;
}
