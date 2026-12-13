"use client";

import { useActionState, useEffect, useId, useRef, useState, type ReactNode } from "react";
import { useRouter } from "next/navigation";
import { submitRequest, type FormState } from "@/lib/booking/actions";
import { booking } from "@/config/booking";
import { site } from "@/config/site";
import { Button } from "@/components/ui/Button";
import { BlossomMark } from "@/components/brand/BlossomMark";
import { useBooking } from "./BookingContext";
import { cn } from "@/lib/cn";

const PASI = ["Evenimentul", "Data", "Invitații", "Detalii"] as const;

/** În ce pas stă fiecare câmp, ca o eroare de la server să sară la pasul lui. */
const PAS_CAMP: Record<string, number> = {
  eventType: 0, resourceId: 0,
  date: 1, alternativeDate: 1,
  guests: 2, budget: 2,
  name: 3, phone: 3, email: 3, message: 3, consent: 3,
};

const camp =
  "h-13 w-full rounded-xl border border-cream/20 bg-transparent px-4 text-cream placeholder:text-cream/35 focus-visible:border-gold-400";

function Field({ label, error, children, hint }: {
  label: string; error?: string; hint?: string; children: ReactNode;
}) {
  return (
    <label className="block">
      <span className="text-xs font-semibold uppercase tracking-[0.2em] text-cream/60">{label}</span>
      <span className="mt-3 block">{children}</span>
      {hint && !error && <span className="mt-2 block text-xs text-cream/45">{hint}</span>}
      {error && <span className="mt-2 block text-xs text-cherry-300">{error}</span>}
    </label>
  );
}

export function RequestForm() {
  const [state, formAction, pending] = useActionState<FormState, FormData>(
    submitRequest,
    { status: "idle" },
  );
  const [step, setStep] = useState(0);
  const [local, setLocal] = useState<Record<string, string>>({});
  const { date, alternativeDate, set, setTarget, eventType } = useBooking();
  const router = useRouter();
  const formRef = useRef<HTMLFormElement>(null);
  const uid = useId();

  const errors = state.status === "error" ? state.errors : {};

  // O eroare de la server duce utilizatorul la pasul în care e câmpul.
  // Ajustăm la randare, nu într-un efect: altfel ar fi o randare în plus,
  // iar pasul ar pâlpâi înainte să se corecteze.
  const [seen, setSeen] = useState(state);
  if (seen !== state) {
    setSeen(state);
    const first = state.status === "error" ? Object.keys(state.errors)[0] : undefined;
    if (first && PAS_CAMP[first] !== undefined) setStep(PAS_CAMP[first]);
  }

  // După trimitere, calendarul trebuie să arate data nou ținută ca opțiune.
  useEffect(() => {
    if (state.status === "success") router.refresh();
  }, [state.status, router]);

  if (state.status === "success") {
    return (
      <div className="rounded-3xl border border-gold-400/30 bg-night-soft/60 p-8 text-center sm:p-14">
        <BlossomMark className="mx-auto size-14" />
        <h3 className="mt-7 font-serif text-[clamp(1.75rem,4vw,2.75rem)] leading-tight text-paper">
          Am primit cererea, {state.summary.name}
        </h3>
        <p className="mx-auto mt-5 max-w-[48ch] text-cream/75">
          {state.summary.eventType} pe <strong className="text-gold-200">{state.summary.date}</strong>,
          cu aproximativ {state.summary.guests} de invitați. Am ținut data ca opțiune și vă
          răspundem în cel mai scurt timp cu disponibilitatea și o propunere de meniu.
        </p>
        <p className="mt-6 text-sm text-cream/55">
          Dacă vreți să ne spuneți ceva între timp:{" "}
          <a href={`tel:${site.phones[0].tel}`} className="text-gold-200 underline underline-offset-4">
            {site.phones[0].number}
          </a>
        </p>
      </div>
    );
  }

  /** Verificare în browser, cât să nu trimitem degeaba; serverul decide. */
  function stepValid(i: number) {
    const e: Record<string, string> = {};
    const v = (n: string) => (formRef.current?.elements.namedItem(n) as HTMLInputElement | null)?.value?.trim() ?? "";
    if (i === 0) {
      if (!v("eventType")) e.eventType = "Alegeți tipul evenimentului.";
      if (!v("resourceId")) e.resourceId = "Alegeți spațiul preferat.";
    }
    if (i === 1 && !date) e.date = "Alegeți data dorită din calendar sau din câmp.";
    if (i === 2) {
      const g = Number(v("guests"));
      if (!v("guests")) e.guests = "Spuneți-ne aproximativ câți invitați.";
      else if (!Number.isInteger(g) || g < booking.guests.min || g > booking.guests.max)
        e.guests = `Între ${booking.guests.min} și ${booking.guests.max} de invitați.`;
    }
    setLocal(e);
    return Object.keys(e).length === 0;
  }

  const err = (n: string) => local[n] ?? errors[n];

  return (
    <form ref={formRef} action={formAction} noValidate className="rounded-3xl border border-cream/15 bg-night-soft/50 p-6 backdrop-blur-sm sm:p-10">
      {/* Capcană pentru roboți */}
      <input type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden className="absolute size-0 opacity-0" />

      <ol className="flex flex-wrap items-center gap-x-3 gap-y-2">
        {PASI.map((p, i) => (
          <li key={p} className="flex items-center gap-3">
            <span className={cn(
              "grid size-7 place-items-center rounded-full text-[0.6875rem] font-semibold",
              i === step ? "bg-gold-400 text-night" : i < step ? "bg-gold-400/25 text-gold-200" : "border border-cream/25 text-cream/55",
            )}>
              {i + 1}
            </span>
            <span className={i === step ? "text-sm text-cream" : "text-sm text-cream/50"}>{p}</span>
            {i < PASI.length - 1 && <span aria-hidden className="h-px w-5 bg-cream/20 sm:w-8" />}
          </li>
        ))}
      </ol>

      {/* Pasul 1 — evenimentul */}
      <div hidden={step !== 0} className="mt-9 space-y-7">
        <fieldset>
          <legend className="text-xs font-semibold uppercase tracking-[0.2em] text-cream/60">Ce sărbătoriți?</legend>
          {/* `key`: când tipul vine din link după hidratare, grupul se re-montează bifat. */}
          <div key={eventType || "gol"} className="mt-4 flex flex-wrap gap-2.5">
            {booking.eventTypes.map((t) => (
              <label key={t.id} className="cursor-pointer">
                <input type="radio" name="eventType" value={t.id} defaultChecked={t.id === eventType} className="peer sr-only" />
                <span className="block rounded-full border border-cream/20 px-4 py-2 text-sm text-cream/70 transition-colors peer-checked:border-gold-400 peer-checked:bg-gold-400/15 peer-checked:text-gold-200 peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-gold-500">
                  {t.label}
                </span>
              </label>
            ))}
          </div>
          {err("eventType") && <p className="mt-3 text-xs text-cherry-300">{err("eventType")}</p>}
        </fieldset>

        <fieldset>
          <legend className="text-xs font-semibold uppercase tracking-[0.2em] text-cream/60">Spațiu preferat</legend>
          <div className="mt-4 flex flex-wrap gap-2.5">
            {booking.spaces.map((s) => (
              <label key={s.id} className="cursor-pointer">
                <input type="radio" name="resourceId" value={s.id} className="peer sr-only" />
                <span className="block rounded-full border border-cream/20 px-4 py-2 text-sm text-cream/70 transition-colors peer-checked:border-gold-400 peer-checked:bg-gold-400/15 peer-checked:text-gold-200 peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-gold-500">
                  {s.label}
                </span>
              </label>
            ))}
          </div>
          {err("resourceId") && <p className="mt-3 text-xs text-cherry-300">{err("resourceId")}</p>}
        </fieldset>
      </div>

      {/* Pasul 2 — data */}
      <div hidden={step !== 1} className="mt-9 space-y-7">
        <div className="grid gap-5 sm:grid-cols-2">
          <Field label="Data dorită" error={err("date")} hint="Sau atingeți o zi în calendarul de mai sus.">
            <input
              type="date" name="date" value={date} className={camp}
              onFocus={() => setTarget("date")}
              onChange={(e) => set("date", e.target.value)}
            />
          </Field>
          <Field label="Dată alternativă" error={err("alternativeDate")} hint="Opțional, dar ne ajută mult.">
            <input
              type="date" name="alternativeDate" value={alternativeDate} className={camp}
              onFocus={() => setTarget("alternativeDate")}
              onChange={(e) => set("alternativeDate", e.target.value)}
            />
          </Field>
        </div>
        <p className="text-sm text-cream/55">
          Zilele roșii din calendar sunt deja ocupate. Cele aurii sunt ținute ca opțiune —
          se pot încă cere.
        </p>
      </div>

      {/* Pasul 3 — invitații */}
      <div hidden={step !== 2} className="mt-9 space-y-7">
        <div className="grid gap-5 sm:grid-cols-2">
          <Field label="Număr de invitați" error={err("guests")}>
            <input
              type="number" name="guests" inputMode="numeric"
              min={booking.guests.min} max={booking.guests.max}
              placeholder="aprox. 150" className={camp}
            />
          </Field>
          <Field label="Buget orientativ" error={err("budget")} hint="Opțional.">
            <select name="budget" defaultValue="" className={cn(camp, "appearance-none")}>
              <option value="" className="bg-night">Preferăm să discutăm</option>
              {booking.budgetRanges.map((b) => (
                <option key={b.id} value={b.id} className="bg-night">{b.label}</option>
              ))}
            </select>
          </Field>
        </div>

        <fieldset>
          <legend className="text-xs font-semibold uppercase tracking-[0.2em] text-cream/60">Servicii dorite</legend>
          <div className="mt-4 flex flex-wrap gap-2.5">
            {booking.services.map((s) => (
              <label key={s.id} className="cursor-pointer">
                <input type="checkbox" name="services" value={s.id} className="peer sr-only" />
                <span className="block rounded-full border border-cream/20 px-4 py-2 text-sm text-cream/70 transition-colors peer-checked:border-gold-400 peer-checked:bg-gold-400/15 peer-checked:text-gold-200 peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-gold-500">
                  {s.label}
                </span>
              </label>
            ))}
          </div>
        </fieldset>
      </div>

      {/* Pasul 4 — detalii */}
      <div hidden={step !== 3} className="mt-9 space-y-7">
        <div className="grid gap-5 sm:grid-cols-2">
          <Field label="Nume" error={err("name")}>
            <input type="text" name="name" autoComplete="name" placeholder="Andreea și Ștefan" className={camp} />
          </Field>
          <Field label="Telefon" error={err("phone")}>
            <input type="tel" name="phone" autoComplete="tel" placeholder="0741 242 307" className={camp} />
          </Field>
        </div>
        <Field label="E-mail" error={err("email")}>
          <input type="email" name="email" autoComplete="email" placeholder="numele@exemplu.ro" className={camp} />
        </Field>
        <Field label="Mesaj" error={err("message")} hint="Opțional — orice credeți că ne ajută să vă răspundem mai bine.">
          <textarea name="message" rows={4} className={cn(camp, "h-auto py-3 leading-relaxed")} />
        </Field>

        <label className="flex items-start gap-3 text-sm text-cream/70">
          <input type="checkbox" name="consent" value="da" id={`${uid}-consent`} className="mt-1 size-4 accent-[var(--color-gold-400)]" />
          <span>
            Sunt de acord ca datele mele să fie folosite pentru a răspunde acestei cereri.
            {err("consent") && <span className="mt-1 block text-xs text-cherry-300">{err("consent")}</span>}
          </span>
        </label>
      </div>

      {state.status === "error" && state.message && (
        <p role="alert" className="mt-7 rounded-xl border border-cherry-300/40 bg-cherry-700/20 px-4 py-3 text-sm text-cream">
          {state.message}
        </p>
      )}

      <div className="mt-9 flex flex-col gap-4 sm:flex-row sm:items-center">
        {step > 0 && (
          <Button variant="ghost-light" onClick={() => setStep((s) => s - 1)} type="button">Înapoi</Button>
        )}
        {step < PASI.length - 1 ? (
          <Button variant="gold" type="button" onClick={() => { if (stepValid(step)) setStep((s) => s + 1); }}>
            Continuă
          </Button>
        ) : (
          <Button variant="gold" type="submit" disabled={pending}>
            {pending ? "Se trimite…" : "Trimite cererea"}
          </Button>
        )}
        <p className="text-sm text-cream/55">
          Sau sunați direct:{" "}
          <a href={`tel:${site.phones[0].tel}`} className="text-gold-200 underline underline-offset-4">
            {site.phones[0].number}
          </a>
        </p>
      </div>
    </form>
  );

}
