"use client";

import { useState } from "react";
import Link from "next/link";
import type { Month } from "@/lib/booking/availability";
import { setHoldAction } from "@/lib/admin/actions";
import { dateRo } from "@/lib/admin/labels";
import { cn } from "@/lib/cn";

const ZILE_SAPT = ["L", "Ma", "Mi", "J", "V", "S", "D"];
const STARE = { liber: "Liberă", optiune: "Opțiune", ocupat: "Ocupată" } as const;

export function AdminCalendar({ months }: { months: Month[] }) {
  const [i, setI] = useState(0);
  const [sel, setSel] = useState<string | null>(null);
  const luna = months[i];
  if (!luna) return null;

  const zi = sel ? luna.days.find((d) => d.date === sel) ?? months.flatMap((m) => m.days).find((d) => d.date === sel) : null;

  return (
    <div className="grid gap-6 lg:grid-cols-5">
      <div className="lg:col-span-3">
        <div className="rounded-2xl border border-ink/10 bg-paper p-6 sm:p-8">
          <div className="flex items-center justify-between gap-4">
            <p className="font-serif text-2xl text-ink" aria-live="polite">{luna.label}</p>
            <div className="flex gap-2">
              <button
                type="button" onClick={() => setI((v) => Math.max(0, v - 1))} disabled={i === 0}
                aria-label="Luna anterioară"
                className="grid size-10 place-items-center rounded-full border border-ink/20 text-ink transition-colors hover:border-ink disabled:opacity-30"
              >
                <svg viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth={1.6} aria-hidden>
                  <path d="M15 5l-7 7 7 7" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </button>
              <button
                type="button" onClick={() => setI((v) => Math.min(months.length - 1, v + 1))} disabled={i === months.length - 1}
                aria-label="Luna următoare"
                className="grid size-10 place-items-center rounded-full border border-ink/20 text-ink transition-colors hover:border-ink disabled:opacity-30"
              >
                <svg viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth={1.6} aria-hidden>
                  <path d="M9 5l7 7-7 7" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </button>
            </div>
          </div>

          <div className="mt-6 grid grid-cols-7 gap-1.5 text-center sm:gap-2">
            {ZILE_SAPT.map((z) => (
              <div key={z} className="pb-2 text-[0.625rem] uppercase tracking-[0.16em] text-ink-soft">{z}</div>
            ))}
            {Array.from({ length: luna.offset }, (_, k) => <div key={`gol-${k}`} />)}

            {luna.days.map((d) => {
              const n = Number(d.date.slice(-2));
              const activ = d.date === sel;
              return (
                <button
                  key={d.date}
                  type="button"
                  onClick={() => setSel(d.date)}
                  aria-pressed={activ}
                  aria-label={`${n} ${luna.label}, ${STARE[d.state].toLowerCase()}`}
                  className={cn(
                    "grid aspect-square place-items-center rounded-xl border text-sm transition-colors",
                    d.past && "opacity-40",
                    activ
                      ? "border-ink bg-ink text-paper"
                      : d.state === "ocupat"
                        ? "border-cherry-500/40 bg-blossom/60 text-cherry-700"
                        : d.state === "optiune"
                          ? "border-gold-500/45 bg-gold-200/50 text-gold-700"
                          : "border-ink/12 text-ink hover:border-ink/40",
                  )}
                >
                  {n}
                </button>
              );
            })}
          </div>

          <ul className="mt-7 flex flex-wrap gap-x-6 gap-y-2 text-sm text-ink-soft">
            <li className="flex items-center gap-2"><span className="size-3 rounded-full border border-ink/20" aria-hidden /> Liberă</li>
            <li className="flex items-center gap-2"><span className="size-3 rounded-full bg-gold-400" aria-hidden /> Opțiune</li>
            <li className="flex items-center gap-2"><span className="size-3 rounded-full bg-cherry-500" aria-hidden /> Ocupată</li>
          </ul>
        </div>
      </div>

      <div className="lg:col-span-2">
        <div className="rounded-2xl border border-ink/10 bg-paper p-6 sm:p-8">
          {!zi ? (
            <>
              <h2 className="font-serif text-2xl text-ink">Alegeți o zi</h2>
              <p className="mt-4 text-ink-soft">
                Atingeți o zi din calendar ca să o blocați, să o treceți pe opțiune sau să o eliberați.
              </p>
            </>
          ) : (
            <>
              <h2 className="font-serif text-2xl text-ink">{dateRo(zi.date)}</h2>
              <p className="mt-2 text-ink-soft">
                Acum: <strong className="text-ink">{STARE[zi.state]}</strong>
                {zi.source === "request" && " — dintr-o cerere"}
                {zi.source === "manual" && " — pusă din panou"}
                {zi.source === "seed" && " — din datele de pornire"}
              </p>

              {zi.source === "request" && zi.requestId ? (
                <>
                  <p className="mt-5 text-sm text-ink-soft">
                    Ziua e ținută de o cerere. Schimbați-i statusul din fișa ei, ca istoricul să rămână corect.
                  </p>
                  <Link
                    href={`/admin/cereri/${zi.requestId}`}
                    className="mt-4 inline-block rounded-full bg-ink px-5 py-2.5 text-sm font-semibold text-paper transition-colors hover:bg-ink/85"
                  >
                    Deschide cererea
                  </Link>
                </>
              ) : (
                <form action={setHoldAction} className="mt-6">
                  <input type="hidden" name="date" value={zi.date} />
                  <p className="text-xs font-semibold uppercase tracking-[0.2em] text-ink-soft">Treci ziua pe</p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {(["liber", "optiune", "ocupat"] as const)
                      .filter((s) => s !== zi.state)
                      .map((s) => (
                        <button
                          key={s} name="state" value={s} type="submit"
                          className="rounded-full border border-ink/20 px-4 py-2 text-sm text-ink-soft transition-colors hover:border-ink hover:text-ink"
                        >
                          {STARE[s]}
                        </button>
                      ))}
                  </div>
                </form>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
}
