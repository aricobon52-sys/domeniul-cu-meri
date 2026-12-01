"use server";

import { revalidatePath } from "next/cache";
import { booking } from "@/config/booking";
import { site } from "@/config/site";
import { notifier } from "@/lib/notify";
import { store } from "./store";
import { toIso } from "./availability";
import { validateRequest, type Errors } from "./validate";

export type FormState =
  | { status: "idle" }
  | { status: "error"; errors: Errors; message?: string }
  | {
      status: "success";
      summary: { name: string; date: string; eventType: string; guests: number };
    };

const label = (list: readonly { id: string; label: string }[], id?: string) =>
  list.find((x) => x.id === id)?.label ?? id ?? "—";

/** 12 iunie 2027 */
function dateRo(iso: string) {
  const [y, m, d] = iso.split("-").map(Number);
  const luni = ["ianuarie", "februarie", "martie", "aprilie", "mai", "iunie",
    "iulie", "august", "septembrie", "octombrie", "noiembrie", "decembrie"];
  return `${d} ${luni[m - 1]} ${y}`;
}

export async function submitRequest(_prev: FormState, form: FormData): Promise<FormState> {
  // Capcană pentru roboți: câmp ascuns, pe care un om nu-l completează.
  if ((form.get("website") ?? "").toString().trim() !== "") {
    return { status: "error", message: "Cererea nu a putut fi trimisă.", errors: {} };
  }

  const holds = await store.listHolds();
  const blocked = new Set(
    holds.filter((h) => h.state === "ocupat" && h.resourceId === booking.availabilityResourceId)
      .map((h) => h.date),
  );

  const result = validateRequest(form, blocked, toIso(new Date()));
  if (!result.ok) {
    return { status: "error", errors: result.errors, message: "Verificați câmpurile marcate." };
  }

  const v = result.value;
  const request = await store.createRequest({
    client: v.client,
    eventType: v.eventType,
    date: v.date,
    alternativeDate: v.alternativeDate,
    guests: v.guests,
    resourceId: v.resourceId,
    services: v.services,
    budget: v.budget,
    message: v.message,
    consentAt: new Date().toISOString(),
  });

  const tipul = label(booking.eventTypes, v.eventType);
  const spatiu = label(booking.spaces, v.resourceId);
  const servicii = v.services.map((s) => label(booking.services, s)).join(", ") || "—";

  await notifier.send([
    {
      to: booking.inboxEmail,
      subject: `Cerere nouă: ${tipul} pe ${dateRo(v.date)} — ${v.client.name}`,
      body: [
        `Tip eveniment: ${tipul}`,
        `Data dorită: ${dateRo(v.date)}`,
        v.alternativeDate ? `Dată alternativă: ${dateRo(v.alternativeDate)}` : null,
        `Invitați: ${v.guests}`,
        `Spațiu preferat: ${spatiu}`,
        `Servicii: ${servicii}`,
        `Buget: ${label(booking.budgetRanges, v.budget)}`,
        "",
        `Nume: ${v.client.name}`,
        `Telefon: ${v.client.phone}`,
        `E-mail: ${v.client.email}`,
        v.message ? `\nMesaj:\n${v.message}` : null,
        "",
        `Cerere #${request.id}`,
      ].filter(Boolean).join("\n"),
    },
    {
      to: v.client.email,
      subject: `Am primit cererea voastră — ${site.name}`,
      body: [
        `Bună, ${v.client.name},`,
        "",
        `Am primit cererea pentru ${tipul.toLowerCase()} pe ${dateRo(v.date)}, cu aproximativ ${v.guests} de invitați.`,
        "Vă răspundem în cel mai scurt timp cu disponibilitatea și o propunere de meniu.",
        "",
        `Dacă între timp aveți întrebări, sunați-ne la ${site.phones[0].number}.`,
        "",
        `${site.name} · ${site.location.area}`,
      ].join("\n"),
    },
  ]);

  revalidatePath("/");

  return {
    status: "success",
    summary: { name: v.client.name, date: dateRo(v.date), eventType: tipul, guests: v.guests },
  };
}
