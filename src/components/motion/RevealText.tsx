"use client";

import { motion, useReducedMotion } from "motion/react";
import type { ElementType } from "react";

/**
 * Text care apare literă cu literă.
 * Cuvintele nu se rup pe rânduri; cititoarele de ecran primesc textul întreg.
 */
export function RevealText({
  text,
  as: Tag = "h1",
  className,
  delay = 0,
  stagger = 0.035,
  inView = false,
}: {
  text: string;
  as?: ElementType;
  className?: string;
  delay?: number;
  stagger?: number;
  /** false: pornește la încărcare (hero); true: când intră în ecran */
  inView?: boolean;
}) {
  const reduced = useReducedMotion();
  let i = 0;

  const trigger = inView
    ? { whileInView: "show" as const, viewport: { once: true, amount: 0.6 } }
    : { animate: "show" as const };

  return (
    <Tag className={className} aria-label={text}>
      <motion.span aria-hidden initial={reduced ? "show" : "hidden"} {...trigger} className="inline">
        {text.split(" ").map((word, w) => (
          <span key={w} className="inline-block whitespace-nowrap">
            {[...word].map((ch) => {
              const idx = i++;
              return (
                <motion.span
                  key={idx}
                  className="inline-block will-change-transform"
                  variants={{
                    hidden: { opacity: 0, y: "0.4em" },
                    show: {
                      opacity: 1, y: 0,
                      transition: { duration: 0.75, ease: [0.22, 1, 0.36, 1], delay: delay + idx * stagger },
                    },
                  }}
                >
                  {ch}
                </motion.span>
              );
            })}
            {w < text.split(" ").length - 1 && <span className="inline-block">&nbsp;</span>}
          </span>
        ))}
      </motion.span>
    </Tag>
  );
}
