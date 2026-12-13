"use client";

import { useEffect, useRef, type ElementType } from "react";

/**
 * Text care apare literă cu literă.
 *
 * Animația e pur CSS (o singură regulă @keyframes plus o întârziere per literă),
 * fără bibliotecă de animație: componenta asta stă în primul ecran, iar
 * încărcarea bibliotecii aici întârzia hidratarea și, odată cu ea, LCP-ul.
 *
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
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    if (!inView) {
      el.dataset.play = "";
      return;
    }
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          el.dataset.play = "";
          io.disconnect();
        }
      },
      { threshold: 0.45 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [inView]);

  const words = text.split(" ");
  let i = 0;

  return (
    <Tag ref={root} className={className} aria-label={text} data-reveal-text>
      <span aria-hidden>
        {words.map((word, w) => (
          <span key={w} className="inline-block whitespace-nowrap">
            {[...word].map((ch) => {
              const idx = i++;
              return (
                <span
                  key={idx}
                  data-reveal-char
                  className="inline-block will-change-transform"
                  style={{ animationDelay: `${(delay + idx * stagger).toFixed(3)}s` }}
                >
                  {ch}
                </span>
              );
            })}
            {w < words.length - 1 && <span className="inline-block">&nbsp;</span>}
          </span>
        ))}
      </span>
    </Tag>
  );
}
