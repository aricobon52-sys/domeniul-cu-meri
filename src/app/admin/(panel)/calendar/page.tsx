import { connection } from "next/server";
import { AdminCalendar } from "@/components/admin/AdminCalendar";
import { getMonths } from "@/lib/booking/availability";

/**
 * Panoul nu are shell static de arătat: totul ține de sesiune și de starea
 * de acum, deci pagina se randează la cerere, nu se prerandează.
 */
export const instant = false;

export default async function CalendarAdmin() {
  // Panoul arată starea de acum, deci nu se poate prerandera.
  await connection();
  const months = await getMonths();

  return (
    <>
      <h1 className="font-serif text-4xl text-ink sm:text-5xl">Calendar</h1>
      <p className="mt-4 max-w-[60ch] text-ink-soft">
        Ce vedeți aici e exact ce văd și vizitatorii pe site. Zilele ținute de o cerere se
        schimbă din fișa cererii; restul le puteți bloca sau elibera direct.
      </p>

      <div className="mt-9">
        <AdminCalendar months={months} />
      </div>
    </>
  );
}
