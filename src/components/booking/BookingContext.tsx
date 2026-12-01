"use client";

import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from "react";

type Target = "date" | "alternativeDate";

type Ctx = {
  date: string;
  alternativeDate: string;
  /** Câmpul pe care îl completează următorul click din calendar. */
  target: Target;
  setTarget: (t: Target) => void;
  /** Click în calendar: completează câmpul activ și trece la următorul. */
  pick: (iso: string) => void;
  /** Scriere directă într-un câmp anume (din input-ul de dată). */
  set: (t: Target, iso: string) => void;
  clear: (t: Target) => void;
};

const BookingCtx = createContext<Ctx | null>(null);

/**
 * Leagă calendarul de formular: o zi aleasă din calendar ajunge direct în
 * câmpul activ al formularului, iar formularul poate cere calendarului să
 * completeze data principală sau pe cea alternativă.
 */
export function BookingProvider({ children }: { children: ReactNode }) {
  const [date, setDate] = useState("");
  const [alternativeDate, setAlt] = useState("");
  const [target, setTarget] = useState<Target>("date");

  const pick = useCallback(
    (iso: string) => {
      if (target === "date") {
        setDate(iso);
        // după ce prima dată e aleasă, următorul click completează alternativa
        setTarget("alternativeDate");
      } else {
        setAlt(iso);
        setTarget("date");
      }
    },
    [target],
  );

  const set = useCallback((t: Target, iso: string) => {
    if (t === "date") setDate(iso);
    else setAlt(iso);
  }, []);

  const clear = useCallback((t: Target) => {
    if (t === "date") setDate("");
    else setAlt("");
    setTarget(t);
  }, []);

  const value = useMemo(
    () => ({ date, alternativeDate, target, setTarget, pick, set, clear }),
    [date, alternativeDate, target, pick, set, clear],
  );

  return <BookingCtx.Provider value={value}>{children}</BookingCtx.Provider>;
}

export function useBooking() {
  const ctx = useContext(BookingCtx);
  if (!ctx) throw new Error("useBooking folosit în afara <BookingProvider>");
  return ctx;
}
