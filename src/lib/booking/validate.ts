import { booking } from "@/config/booking";
import type { IsoDate } from "./types";

export type Errors = Record<string, string>;
export type Validated = {
  eventType: string;
  date: IsoDate;
  alternativeDate?: IsoDate;
  guests: number;
  resourceId: string;
  services: string[];
  budget?: string;
  message?: string;
  client: { name: string; phone: string; email: string };
};

const ISO = /^\d{4}-\d{2}-\d{2}$/;
/** Număr de telefon din România, cu sau fără prefix și separatoare. */
const PHONE = /^(\+?4)?0\d{9}$/;
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

const ids = (list: readonly { id: string }[]) => new Set(list.map((x) => x.id));

/**
 * Validare pe server. Formularul verifică și în browser, dar acțiunile de
 * server se pot apela direct, deci aici e singurul loc în care contează.
 */
export function validateRequest(
  form: FormData,
  blockedDates: Set<string>,
  today: IsoDate,
): { ok: true; value: Validated } | { ok: false; errors: Errors } {
  const errors: Errors = {};
  const s = (k: string) => (form.get(k) ?? "").toString().trim();

  const eventType = s("eventType");
  if (!ids(booking.eventTypes).has(eventType)) errors.eventType = "Alegeți tipul evenimentului.";

  const date = s("date");
  if (!date) errors.date = "Alegeți data dorită.";
  else if (!ISO.test(date)) errors.date = "Data nu are un format valid.";
  else if (date < today) errors.date = "Data aleasă e în trecut.";
  else if (blockedDates.has(date)) errors.date = "Data aceasta este deja ocupată. Alegeți alta.";

  const alternativeDate = s("alternativeDate") || undefined;
  if (alternativeDate) {
    if (!ISO.test(alternativeDate)) errors.alternativeDate = "Data nu are un format valid.";
    else if (alternativeDate < today) errors.alternativeDate = "Data alternativă e în trecut.";
    else if (alternativeDate === date) errors.alternativeDate = "Alegeți o dată diferită de prima.";
  }

  const guestsRaw = s("guests");
  const guests = Number(guestsRaw);
  if (!guestsRaw) errors.guests = "Spuneți-ne aproximativ câți invitați.";
  else if (!Number.isFinite(guests) || !Number.isInteger(guests))
    errors.guests = "Scrieți un număr întreg.";
  else if (guests < booking.guests.min || guests > booking.guests.max)
    errors.guests = `Între ${booking.guests.min} și ${booking.guests.max} de invitați.`;

  const resourceId = s("resourceId");
  if (!ids(booking.spaces).has(resourceId)) errors.resourceId = "Alegeți spațiul preferat.";

  const allowed = ids(booking.services);
  const services = form.getAll("services").map((v) => v.toString()).filter((v) => allowed.has(v));

  const budget = s("budget") || undefined;
  if (budget && !ids(booking.budgetRanges).has(budget)) errors.budget = "Interval necunoscut.";

  const name = s("name");
  if (name.length < 2) errors.name = "Scrieți numele.";
  else if (name.length > 120) errors.name = "Numele e prea lung.";

  const phone = s("phone").replace(/[\s.()-]/g, "");
  if (!phone) errors.phone = "Scrieți un număr de telefon.";
  else if (!PHONE.test(phone)) errors.phone = "Numărul nu pare valid (ex. 0741 242 307).";

  const email = s("email");
  if (!email) errors.email = "Scrieți o adresă de e-mail.";
  else if (!EMAIL.test(email) || email.length > 160) errors.email = "Adresa nu pare validă.";

  const message = s("message") || undefined;
  if (message && message.length > 2000) errors.message = "Mesajul e prea lung.";

  if (s("consent") !== "da") errors.consent = "Avem nevoie de acordul dumneavoastră.";

  if (Object.keys(errors).length) return { ok: false, errors };

  return {
    ok: true,
    value: {
      eventType, date, alternativeDate, guests, resourceId, services, budget, message,
      client: { name, phone, email },
    },
  };
}
