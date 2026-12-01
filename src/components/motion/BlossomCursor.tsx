"use client";

import { useEffect, useRef, useSyncExternalStore } from "react";

const QUERY = "(pointer: fine) and (prefers-reduced-motion: no-preference)";
const subscribe = (cb: () => void) => {
  const mq = window.matchMedia(QUERY);
  mq.addEventListener("change", cb);
  return () => mq.removeEventListener("change", cb);
};

/**
 * Cursor discret: un punct auriu + un inel care îl urmează cu întârziere.
 * Pe linkuri și butoane inelul se mărește. Doar pe desktop (pointer fin).
 */
export function BlossomCursor() {
  const dot = useRef<HTMLDivElement>(null);
  const ring = useRef<HTMLDivElement>(null);
  const enabled = useSyncExternalStore(subscribe, () => window.matchMedia(QUERY).matches, () => false);

  useEffect(() => {
    if (!enabled) return;

    let x = innerWidth / 2, y = innerHeight / 2, rx = x, ry = y, raf = 0;

    const move = (e: PointerEvent) => {
      x = e.clientX;
      y = e.clientY;
      const target = e.target as HTMLElement | null;
      const hot = !!target?.closest("a, button, [data-cursor='hover']");
      ring.current?.toggleAttribute("data-hot", hot);
    };

    const loop = () => {
      rx += (x - rx) * 0.16;
      ry += (y - ry) * 0.16;
      if (dot.current) dot.current.style.transform = `translate3d(${x}px, ${y}px, 0)`;
      if (ring.current) ring.current.style.transform = `translate3d(${rx}px, ${ry}px, 0)`;
      raf = requestAnimationFrame(loop);
    };

    addEventListener("pointermove", move);
    raf = requestAnimationFrame(loop);
    document.documentElement.classList.add("has-cursor");
    return () => {
      removeEventListener("pointermove", move);
      cancelAnimationFrame(raf);
      document.documentElement.classList.remove("has-cursor");
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-[100] mix-blend-difference">
      <div ref={dot} className="absolute -left-[3px] -top-[3px] size-1.5 rounded-full bg-gold-200" />
      <div
        ref={ring}
        className="absolute -left-5 -top-5 size-10 rounded-full border border-gold-200/70 transition-[scale,opacity] duration-500 ease-[var(--ease-silk)] data-[hot]:scale-[1.8] data-[hot]:opacity-60"
      />
    </div>
  );
}
