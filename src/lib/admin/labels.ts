import type { RequestStatus } from "@/lib/booking/types";
import { booking } from "@/config/booking";

export const STATUS_LABEL: Record<RequestStatus, string> = {
  noua: "Nouă",
  contactat: "Contactat",
  vizita: "Vizită programată",
  degustare: "Degustare",
  confirmat: "Confirmat",
  pierdut: "Pierdut",
};

/** Culorile sunt din paleta site-ului, ca panoul să arate ca aceeași casă. */
export const STATUS_TONE: Record<RequestStatus, string> = {
  noua: "border-cherry-500/40 bg-blossom/60 text-cherry-700",
  contactat: "border-gold-500/40 bg-gold-200/50 text-gold-700",
  vizita: "border-gold-500/40 bg-gold-200/50 text-gold-700",
  degustare: "border-sage-500/40 bg-sage-100 text-sage-700",
  confirmat: "border-sage-700/40 bg-sage-300/50 text-sage-900",
  pierdut: "border-ink/15 bg-linen text-ink-soft",
};

const LUNI = ["ianuarie", "februarie", "martie", "aprilie", "mai", "iunie",
  "iulie", "august", "septembrie", "octombrie", "noiembrie", "decembrie"];

/** Pentru zile calendaristice (`AAAA-LL-ZZ`), care nu au fus orar. */
export function dateRo(iso: string) {
  const [y, m, d] = iso.slice(0, 10).split("-").map(Number);
  return `${d} ${LUNI[m - 1]} ${y}`;
}

/**
 * Pentru marcaje de timp (ISO complet). Ziua și ora se iau amândouă din ora
 * locală: altfel, aproape de miezul nopții, ziua venea din UTC și ora din
 * local, iar cele două nu se potriveau.
 */
export function dateTimeRo(iso: string) {
  const d = new Date(iso);
  const hh = `${d.getHours()}`.padStart(2, "0");
  const mm = `${d.getMinutes()}`.padStart(2, "0");
  return `${d.getDate()} ${LUNI[d.getMonth()]} ${d.getFullYear()}, ${hh}:${mm}`;
}

export function monthRo(key: string) {
  const [y, m] = key.split("-").map(Number);
  return `${LUNI[m - 1]} ${y}`;
}

export const label = (list: readonly { id: string; label: string }[], id?: string) =>
  list.find((x) => x.id === id)?.label ?? id ?? "—";

export const eventLabel = (id: string) => label(booking.eventTypes, id);
export const spaceLabel = (id: string) => label(booking.spaces, id);
export const serviceLabel = (id: string) => label(booking.services, id);
export const budgetLabel = (id?: string) => (id ? label(booking.budgetRanges, id) : "—");
