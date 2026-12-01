"use client";

import { useEffect, useRef, type ElementType } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

/**
 * Text care se aprinde cuvânt cu cuvânt pe măsură ce derulezi (legat de scroll,
 * nu de timp). Cititoarele de ecran primesc fraza întreagă, o singură dată.
 */
export function WordsReveal({
  text,
  as: Tag = "p",
  className,
}: {
  text: string;
  as?: ElementType;
  className?: string;
}) {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".word",
        { opacity: 0.16 },
        {
          opacity: 1,
          stagger: 0.12,
          ease: "none",
          scrollTrigger: { trigger: root.current, start: "top 80%", end: "bottom 55%", scrub: 0.5 },
        },
      );
    }, root);

    return () => ctx.revert();
  }, []);

  return (
    <Tag ref={root} className={className}>
      <span aria-hidden>
        {text.split(" ").map((w, i) => (
          <span key={i} className="word inline-block opacity-100 [@media(prefers-reduced-motion:no-preference)]:opacity-[0.16]">
            {w}
            {i < text.split(" ").length - 1 && <>&nbsp;</>}
          </span>
        ))}
      </span>
      <span className="sr-only">{text}</span>
    </Tag>
  );
}
