"use client";

import { useEffect, useState } from "react";
import { cn } from "@/lib/cn";

/** Buton fix „Verifică data”, jos pe mobil. Apare după ce hero-ul a trecut. */
export function MobileCta() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      const nearEnd = y + window.innerHeight > document.body.scrollHeight - 240;
      setShow(y > window.innerHeight * 0.9 && !nearEnd);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div
      className={cn(
        "fixed inset-x-0 bottom-0 z-40 p-4 transition-transform duration-500 ease-[var(--ease-silk)] lg:hidden",
        "[padding-bottom:calc(1rem+env(safe-area-inset-bottom))]",
        show ? "translate-y-0" : "translate-y-[150%]",
      )}
    >
      <a
        href="#cerere"
        className="flex h-14 items-center justify-center rounded-full bg-cherry-500 text-[0.8125rem] font-semibold uppercase tracking-[0.18em] text-paper shadow-[0_10px_40px_-12px_rgba(143,42,57,0.8)]"
      >
        Verifică data
      </a>
    </div>
  );
}
