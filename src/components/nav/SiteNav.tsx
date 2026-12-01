"use client";

import { useEffect, useRef, useState } from "react";
import { BlossomMark } from "@/components/brand/BlossomMark";
import { site } from "@/config/site";
import { cn } from "@/lib/cn";

const LINKS = [
  { href: "#despre", label: "Despre" },
  { href: "#spatiile", label: "Spațiile" },
  { href: "#evenimente", label: "Evenimente" },
  { href: "#galerie", label: "Galerie" },
  { href: "#contact", label: "Contact" },
];

/**
 * Navigația se ascunde la scroll în jos și reapare la scroll în sus.
 * Peste hero e transparentă; după hero capătă fundal crem, ca textul
 * să rămână lizibil peste orice secțiune.
 */
export function SiteNav() {
  const [hidden, setHidden] = useState(false);
  const [solid, setSolid] = useState(false);
  const [open, setOpen] = useState(false);
  const lastY = useRef(0);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setSolid(y > window.innerHeight * 0.85);
      // pragul de 6px evită pâlpâitul la scroll fin
      if (Math.abs(y - lastY.current) > 6) {
        setHidden(y > lastY.current && y > 220 && !open);
        lastY.current = y;
      }
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [open]);

  // Meniul mobil blochează scroll-ul paginii cât e deschis
  useEffect(() => {
    document.documentElement.style.overflow = open ? "hidden" : "";
    return () => { document.documentElement.style.overflow = ""; };
  }, [open]);

  return (
    <>
      <a
        href="#continut"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-paper focus:px-5 focus:py-3 focus:text-ink"
      >
        Sari la conținut
      </a>

      <header
        className={cn(
          "fixed inset-x-0 top-0 z-50 transition-[transform,background-color,backdrop-filter] duration-500 ease-[var(--ease-silk)]",
          hidden ? "-translate-y-full" : "translate-y-0",
          solid ? "bg-paper/85 backdrop-blur-md" : "bg-transparent",
        )}
      >
        <nav
          aria-label="Navigație principală"
          className="mx-auto flex h-20 max-w-[90rem] items-center justify-between px-5 sm:px-8"
        >
          <a href="#top" className={cn("flex items-center gap-2.5 transition-colors", solid ? "text-ink" : "text-paper")}>
            <BlossomMark className="size-7 shrink-0" />
            <span className="font-serif text-lg tracking-wide sm:text-xl">{site.name}</span>
          </a>

          <ul className={cn("hidden items-center gap-9 lg:flex", solid ? "text-ink" : "text-paper")}>
            {LINKS.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  className="group relative text-[0.8125rem] font-semibold uppercase tracking-[0.16em]"
                >
                  {l.label}
                  <span className="absolute -bottom-1.5 left-0 h-px w-full origin-right scale-x-0 bg-current transition-transform duration-500 ease-[var(--ease-silk)] group-hover:origin-left group-hover:scale-x-100" />
                </a>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-3">
            <a
              href={`tel:${site.phones[0].tel}`}
              className={cn(
                "hidden h-11 items-center rounded-full border px-5 text-[0.8125rem] font-semibold tracking-wide transition-colors sm:inline-flex",
                solid ? "border-ink/25 text-ink hover:border-ink" : "border-paper/40 text-paper hover:border-paper",
              )}
            >
              {site.phones[0].number}
            </a>

            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              aria-controls="meniu-mobil"
              aria-label={open ? "Închide meniul" : "Deschide meniul"}
              className={cn(
                "relative z-[60] grid size-11 place-items-center rounded-full border transition-colors lg:hidden",
                open || solid ? "border-ink/25 text-ink" : "border-paper/40 text-paper",
              )}
            >
              <span className="sr-only">Meniu</span>
              <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth={1.6} aria-hidden>
                {open ? <path d="M6 6l12 12M18 6L6 18" strokeLinecap="round" />
                      : <><path d="M4 9h16" strokeLinecap="round" /><path d="M4 16h16" strokeLinecap="round" /></>}
              </svg>
            </button>
          </div>
        </nav>
      </header>

      {/* Meniu mobil */}
      <div
        id="meniu-mobil"
        hidden={!open}
        className="fixed inset-0 z-40 bg-paper px-6 pt-28 lg:hidden"
      >
        <ul className="flex flex-col gap-2">
          {LINKS.map((l, i) => (
            <li key={l.href} style={{ transitionDelay: `${i * 45}ms` }}>
              <a
                href={l.href}
                onClick={() => setOpen(false)}
                className="block border-b border-ink/10 py-5 font-serif text-3xl text-ink"
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>
        <div className="mt-10 flex flex-col gap-2">
          {site.phones.map((p) => (
            <a key={p.tel} href={`tel:${p.tel}`} className="flex items-baseline justify-between py-2 text-ink">
              <span className="text-lg font-semibold">{p.number}</span>
              <span className="text-xs uppercase tracking-[0.2em] text-ink-soft">{p.label}</span>
            </a>
          ))}
        </div>
      </div>
    </>
  );
}
