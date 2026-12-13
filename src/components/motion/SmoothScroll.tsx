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

      // Un link cu ancoră (`/?data=...#cerere`) sare înainte ca secțiunile
      // fixate să-și adauge înălțimea, deci ajunge prea sus. După ultima
      // recalculare reluăm saltul, doar dacă vizitatorul n-a derulat între timp.
      let touched = false;
      const markTouched = () => { touched = true; };
      const inputs = ["wheel", "touchstart", "keydown"] as const;
      inputs.forEach((e) => window.addEventListener(e, markTouched, { once: true, passive: true }));
      const t3 = setTimeout(() => {
        const id = decodeURIComponent(window.location.hash.slice(1));
        const el = id ? document.getElementById(id) : null;
        if (el && !touched) lenis.scrollTo(el, { immediate: true, force: true });
      }, 1600);

      cleanup = () => {
        clearTimeout(t1);
        clearTimeout(t2);
        clearTimeout(t3);
        inputs.forEach((e) => window.removeEventListener(e, markTouched));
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
