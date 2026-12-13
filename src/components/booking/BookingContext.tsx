"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { booking } from "@/config/booking";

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
  /** Tipul de eveniment venit din link (`?tip=`), ca formularul să-l bifeze. */
  eventType: string;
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
  const [eventType, setEventType] = useState("");

  // Un link de forma `/?data=2027-06-12&tip=nunta#cerere` (de exemplu din
  // pagina de prezentare) completează data și tipul evenimentului. Se citește
  // după hidratare, fiindcă serverul nu randează cu parametrii din URL.
  useEffect(() => {
    const q = new URLSearchParams(window.location.search);
    const d = q.get("data") ?? "";
    const today = new Date();
    const todayIso = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, "0")}-${String(today.getDate()).padStart(2, "0")}`;
    const validDate = /^\d{4}-\d{2}-\d{2}$/.test(d) && !Number.isNaN(Date.parse(d)) && d > todayIso;
    const tip = q.get("tip") ?? "";
    const validTip = booking.eventTypes.some((t) => t.id === tip);
    /* eslint-disable react-hooks/set-state-in-effect -- citire unică din URL, după hidratare */
    if (validDate) {
      setDate(d);
      setTarget("alternativeDate");
    }
    if (validTip) setEventType(tip);
    /* eslint-enable react-hooks/set-state-in-effect */
  }, []);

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
    () => ({ date, alternativeDate, target, setTarget, pick, set, clear, eventType }),
    [date, alternativeDate, target, pick, set, clear, eventType],
  );

  return <BookingCtx.Provider value={value}>{children}</BookingCtx.Provider>;
}

export function useBooking() {
  const ctx = useContext(BookingCtx);
  if (!ctx) throw new Error("useBooking folosit în afara <BookingProvider>");
  return ctx;
}
