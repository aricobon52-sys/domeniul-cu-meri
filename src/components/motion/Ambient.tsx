"use client";

import dynamic from "next/dynamic";
import { usePathname } from "next/navigation";

/**
 * Straturile de atmosferă (scroll lin, fundalul zi→seară, cursorul) nu conțin
 * conținut: se încarcă după pagină, ca hidratarea primului ecran să nu aștepte
 * GSAP și Lenis. Până sosesc, pagina arată și funcționează normal.
 */
const SmoothScroll = dynamic(() => import("./SmoothScroll").then((m) => m.SmoothScroll), { ssr: false });
const DayToEvening = dynamic(() => import("./DayToEvening").then((m) => m.DayToEvening), { ssr: false });
const BlossomCursor = dynamic(() => import("./BlossomCursor").then((m) => m.BlossomCursor), { ssr: false });

export function Ambient() {
  // Panoul de administrare rămâne o unealtă obișnuită, fără efecte.
  if (usePathname()?.startsWith("/admin")) return null;

  return (
    <>
      <DayToEvening />
      <SmoothScroll />
      <BlossomCursor />
    </>
  );
}
