"use client";

import { useEffect } from "react";
import Lenis from "lenis";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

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

    gsap.registerPlugin(ScrollTrigger);
    const lenis = new Lenis({ lerp: 0.09, smoothWheel: true });
    lenis.on("scroll", ScrollTrigger.update);

    const tick = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    const refresh = () => ScrollTrigger.refresh();

    // după fonturi
    document.fonts?.ready.then(refresh).catch(() => {});
    // după imaginile din primul ecran și restul resurselor
    if (document.readyState === "complete") refresh();
    else window.addEventListener("load", refresh, { once: true });

    // ScrollTrigger își recalculează singur pozițiile la redimensionare;
    // aici avem nevoie doar de câteva reluări după ce se așază conținutul.
    const t1 = setTimeout(refresh, 400);
    const t2 = setTimeout(refresh, 1500);

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      window.removeEventListener("load", refresh);
      gsap.ticker.remove(tick);
      lenis.destroy();
    };
  }, []);

  return null;
}
