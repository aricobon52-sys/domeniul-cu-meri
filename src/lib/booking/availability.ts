import type { DayAvailability, Hold, IsoDate } from "./types";
import { store } from "./store";
import { booking } from "@/config/booking";

/** `AAAA-LL-ZZ` în ora locală, fără conversii de fus orar. */
export function toIso(d: Date): IsoDate {
  const m = `${d.getMonth() + 1}`.padStart(2, "0");
  const day = `${d.getDate()}`.padStart(2, "0");
  return `${d.getFullYear()}-${m}-${day}`;
}

export function parseIso(s: IsoDate): Date {
  const [y, m, d] = s.split("-").map(Number);
  return new Date(y, m - 1, d);
}

export type Month = {
  /** `AAAA-LL` */
  key: string;
  label: string;
  year: number;
  month: number;
  /** Câte celule goale înainte de zi 1, cu săptămâna începută luni. */
  offset: number;
  days: DayAvailability[];
};

const LUNI = [
  "Ianuarie", "Februarie", "Martie", "Aprilie", "Mai", "Iunie",
  "Iulie", "August", "Septembrie", "Octombrie", "Noiembrie", "Decembrie",
];

/**
 * Construiește lunile pe care le arată calendarul, cu starea fiecărei zile.
 * Se citește la fiecare cerere: o cerere nouă schimbă imediat calendarul.
 */
export async function getMonths(): Promise<Month[]> {
  const holds = await store.listHolds();

  // Depozitul întoarce zilele deja rezolvate: una singură pe dată.
  const byDate = new Map<IsoDate, Hold>();
  for (const h of holds) {
    if (h.resourceId !== booking.availabilityResourceId) continue;
    byDate.set(h.date, h);
  }

  const now = new Date();
  const today = toIso(now);
  const months: Month[] = [];

  for (let i = 0; i < booking.monthsAhead; i++) {
    const first = new Date(now.getFullYear(), now.getMonth() + i, 1);
    const year = first.getFullYear();
    const month = first.getMonth();
    const zile = new Date(year, month + 1, 0).getDate();
    // getDay(): 0 = duminică; vrem săptămâna începută luni
    const offset = (first.getDay() + 6) % 7;

    const days: DayAvailability[] = Array.from({ length: zile }, (_, k) => {
      const date = toIso(new Date(year, month, k + 1));
      const hold = byDate.get(date);
      return {
        date,
        state: hold?.state ?? "liber",
        past: date < today,
        source: hold?.source,
        requestId: hold?.requestId,
      };
    });

    months.push({
      key: `${year}-${`${month + 1}`.padStart(2, "0")}`,
      label: `${LUNI[month]} ${year}`,
      year, month, offset, days,
    });
  }

  return months;
}
