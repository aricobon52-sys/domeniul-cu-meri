import { Suspense } from "react";
import { connection } from "next/server";
import { Eyebrow } from "@/components/ui/Typography";
import { CalendarGrid } from "@/components/booking/CalendarGrid";
import { getMonths } from "@/lib/booking/availability";

/**
 * Calendar de disponibilitate.
 *
 * Coloana din stânga și rama grilei rămân în partea statică a paginii;
 * doar zilele se citesc la fiecare cerere, fiindcă o cerere nouă schimbă
 * imediat disponibilitatea. De aceea grila stă într-un <Suspense>.
 */
async function CalendarData() {
  // Disponibilitatea depinde de momentul cererii (ce zile au trecut) și de
  // cererile trimise între timp, deci nu poate fi prerandată.
  await connection();
  const months = await getMonths();
  return <CalendarGrid months={months} />;
}

function GridSkeleton() {
  return (
    <div className="rounded-3xl border border-cream/15 bg-night-soft/50 p-6 sm:p-9">
      <div className="h-8 w-40 rounded bg-cream/10" />
      <div className="mt-3 h-4 w-56 rounded bg-cream/5" />
      <div className="mt-6 grid grid-cols-7 gap-1.5 sm:gap-2.5" aria-hidden>
        {Array.from({ length: 42 }, (_, i) => (
          <div key={i} className="aspect-square rounded-xl border border-cream/8 bg-cream/[0.03]" />
        ))}
      </div>
      <span className="sr-only">Se încarcă disponibilitatea…</span>
    </div>
  );
}

export function Calendar() {
  return (
    <section id="calendar" data-tone="light" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-[90rem] px-5 sm:px-8">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <Eyebrow className="text-gold-400">Disponibilitate</Eyebrow>
            <h2 className="mt-6 max-w-[18ch] font-serif text-[clamp(2rem,4.5vw,3.5rem)] leading-[1.05]">
              Vezi ce date mai sunt libere
            </h2>
            <p className="mt-6 max-w-[46ch] text-cream/75">
              Locurile pentru sezonul următor se ocupă rapid. Alegeți o dată din calendar —
              o trecem direct în cerere — și vă confirmăm disponibilitatea în cel mai scurt timp.
            </p>

            <ul className="mt-9 flex flex-col gap-3 text-sm text-cream/80">
              <li className="flex items-center gap-3">
                <span className="size-3 rounded-full bg-sage-300" aria-hidden /> Liber
              </li>
              <li className="flex items-center gap-3">
                <span className="size-3 rounded-full bg-gold-400" aria-hidden /> Opțiune rezervată temporar
              </li>
              <li className="flex items-center gap-3">
                <span className="size-3 rounded-full bg-cherry-500" aria-hidden /> Ocupat
              </li>
            </ul>

            <p className="mt-8 max-w-[44ch] text-sm text-cream/50">
              Zilele ținute ca opțiune se pot încă cere: vă anunțăm dacă se eliberează.
            </p>
          </div>

          <div className="lg:col-span-7">
            <Suspense fallback={<GridSkeleton />}>
              <CalendarData />
            </Suspense>
          </div>
        </div>
      </div>
    </section>
  );
}
