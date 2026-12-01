"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

/**
 * Momentul-semnătură: conținutul apare într-o arcadă (ca arcadele Oranjeriei),
 * iar la scroll arcada se lărgește până umple tot ecranul — „intri în sală”.
 */
export function ArchReveal({ children, overlay }: { children: ReactNode; overlay?: ReactNode }) {
  const wrap = useRef<HTMLDivElement>(null);
  const frame = useRef<HTMLDivElement>(null);
  const inner = useRef<HTMLDivElement>(null);
  const caption = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: { trigger: wrap.current, start: "top top", end: "+=140%", scrub: 0.8, pin: true },
      });
      tl.fromTo(frame.current,
        { clipPath: "inset(18% 34% 8% 34% round 50vw 50vw 0 0)" },
        { clipPath: "inset(0% 0% 0% 0% round 0vw 0vw 0 0)", ease: "power2.inOut" })
        .fromTo(inner.current, { scale: 1.25 }, { scale: 1, ease: "power2.inOut" }, 0)
        .fromTo(caption.current, { opacity: 0, y: 40 }, { opacity: 1, y: 0, duration: 0.35 }, 0.65);
    }, wrap);
    return () => ctx.revert();
  }, []);

  return (
    <div ref={wrap} className="relative h-svh overflow-hidden bg-paper">
      <div
        ref={frame}
        className="absolute inset-0"
        style={{ clipPath: "inset(0% 0% 0% 0% round 0vw 0vw 0 0)" }}
      >
        <div ref={inner} className="absolute inset-0">{children}</div>
      </div>
      {overlay && <div ref={caption} className="relative z-10 h-full">{overlay}</div>}
    </div>
  );
}
