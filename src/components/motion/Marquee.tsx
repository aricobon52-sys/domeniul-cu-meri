"use client";

import { BlossomMark } from "@/components/brand/BlossomMark";

/**
 * Bandă lentă cu tipurile de evenimente, în serif italic.
 * Conținutul e dublat ca bucla să fie continuă; animația e pur CSS,
 * deci se oprește singură la prefers-reduced-motion.
 */
export function Marquee({ items, tone = "dark" }: { items: readonly string[]; tone?: "dark" | "light" }) {
  const color = tone === "dark" ? "text-ink/70" : "text-cream/80";
  const run = [...items, ...items];

  return (
    <div className={`marquee relative flex overflow-hidden border-y border-current/10 py-7 ${color}`} aria-hidden>
      <div className="marquee__track flex shrink-0 items-center gap-10 pr-10">
        {run.map((t, i) => (
          <span key={i} className="flex shrink-0 items-center gap-10">
            <span className="font-serif text-[clamp(1.75rem,4vw,3.25rem)] italic leading-none">{t}</span>
            <BlossomMark className="size-5 shrink-0 opacity-60" />
          </span>
        ))}
      </div>
      <div className="marquee__track flex shrink-0 items-center gap-10 pr-10" aria-hidden>
        {run.map((t, i) => (
          <span key={i} className="flex shrink-0 items-center gap-10">
            <span className="font-serif text-[clamp(1.75rem,4vw,3.25rem)] italic leading-none">{t}</span>
            <BlossomMark className="size-5 shrink-0 opacity-60" />
          </span>
        ))}
      </div>
    </div>
  );
}
