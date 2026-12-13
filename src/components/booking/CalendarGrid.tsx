"use client";

import { useState } from "react";
import type { Month } from "@/lib/booking/availability";
import { useBooking } from "./BookingContext";
import { cn } from "@/lib/cn";

const ZILE_SAPT = ["L", "Ma", "Mi", "J", "V", "S", "D"];

const STARE_TEXT = { liber: "liberă", optiune: "ținută ca opțiune", ocupat: "ocupată" } as const;

export function CalendarGrid({ months }: { months: Month[] }) {
  const [i, setI] = useState(0);
  const { date, alternativeDate, target, pick } = useBooking();

  // Când data principală se schimbă din afara calendarului (câmpul din
  // formular sau un link cu `?data=`), calendarul se mută pe luna ei.
  const [seenDate, setSeenDate] = useState(date);
  if (seenDate !== date) {
    setSeenDate(date);
    const k = months.findIndex((m) => m.key === date.slice(0, 7));
    if (k >= 0 && k !== i) setI(k);
  }

  const luna = months[i];
  if (!luna) return null;

  const go = (d: number) => setI((v) => Math.min(months.length - 1, Math.max(0, v + d)));

  return (
    <div className="rounded-3xl border border-cream/15 bg-night-soft/50 p-6 backdrop-blur-sm sm:p-9">
      <div className="flex items-center justify-between gap-4">
        <p className="font-serif text-2xl sm:text-3xl" aria-live="polite">{luna.label}</p>
        <div className="flex gap-2">
          <button
            type="button" onClick={() => go(-1)} disabled={i === 0}
            aria-label="Luna anterioară"
            className="grid size-10 place-items-center rounded-full border border-cream/25 text-cream transition-colors hover:border-cream disabled:opacity-30 disabled:hover:border-cream/25"
          >
            <svg viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth={1.6} aria-hidden>
              <path d="M15 5l-7 7 7 7" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
          <button
            type="button" onClick={() => go(1)} disabled={i === months.length - 1}
            aria-label="Luna următoare"
            className="grid size-10 place-items-center rounded-full border border-cream/25 text-cream transition-colors hover:border-cream disabled:opacity-30 disabled:hover:border-cream/25"
          >
            <svg viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth={1.6} aria-hidden>
              <path d="M9 5l7 7-7 7" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
        </div>
      </div>

      <p className="mt-3 text-sm text-gold-200">
        {target === "date" ? "Atingeți o zi pentru data dorită" : "Acum alegeți data alternativă"}
      </p>

      <div className="mt-6 grid grid-cols-7 gap-1.5 text-center sm:gap-2.5">
        {ZILE_SAPT.map((z) => (
          <div key={z} className="pb-2 text-[0.6875rem] uppercase tracking-[0.18em] text-cream/45">{z}</div>
        ))}

        {Array.from({ length: luna.offset }, (_, k) => <div key={`gol-${k}`} />)}

        {luna.days.map((d) => {
          const zi = Number(d.date.slice(-2));
          const selectat = d.date === date;
          const alternativ = d.date === alternativeDate;
          const blocat = d.past || d.state === "ocupat";
          const eticheta = `${zi} ${luna.label}, ${d.past ? "trecută" : STARE_TEXT[d.state]}`;

          if (blocat) {
            return (
              <div
                key={d.date}
                aria-label={eticheta}
                className={cn(
                  "grid aspect-square place-items-center rounded-xl border text-sm",
                  d.past
                    ? "border-cream/5 text-cream/20"
                    : "border-cherry-500/35 bg-cherry-700/25 text-cream/40 line-through",
                )}
              >
                {zi}
              </div>
            );
          }

          return (
            <button
              key={d.date}
              type="button"
              onClick={() => pick(d.date)}
              aria-label={eticheta}
              aria-pressed={selectat || alternativ}
              className={cn(
                "grid aspect-square place-items-center rounded-xl border text-sm transition-colors duration-300",
                selectat
                  ? "border-gold-200 bg-gold-400 font-semibold text-night"
                  : alternativ
                    ? "border-gold-400 bg-gold-400/25 text-gold-200"
                    : d.state === "optiune"
                      ? "border-gold-400/45 bg-gold-400/12 text-gold-200 hover:border-gold-400"
                      : "border-cream/12 text-cream/85 hover:border-sage-300/70 hover:bg-sage-300/10",
              )}
            >
              {zi}
            </button>
          );
        })}
      </div>

      {(date || alternativeDate) && (
        <p className="mt-6 text-sm text-cream/70">
          {date && <>Data dorită: <strong className="text-gold-200">{date}</strong></>}
          {date && alternativeDate && " · "}
          {alternativeDate && <>Alternativă: <strong className="text-gold-200">{alternativeDate}</strong></>}
        </p>
      )}
    </div>
  );
}
