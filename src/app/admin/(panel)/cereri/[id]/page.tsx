import { connection } from "next/server";
import Link from "next/link";
import { notFound } from "next/navigation";
import { store } from "@/lib/booking/store";
import { REQUEST_STATUSES } from "@/lib/booking/types";
import { addNoteAction, setStatusAction } from "@/lib/admin/actions";
import {
  STATUS_LABEL, STATUS_TONE, budgetLabel, dateRo, dateTimeRo,
  eventLabel, serviceLabel, spaceLabel,
} from "@/lib/admin/labels";

function Rand({ k, v }: { k: string; v: string }) {
  return (
    <div className="flex flex-wrap justify-between gap-3 border-b border-ink/8 py-3 last:border-0">
      <dt className="text-sm text-ink-soft">{k}</dt>
      <dd className="text-right text-ink">{v}</dd>
    </div>
  );
}

/**
 * Panoul nu are shell static de arătat: totul ține de sesiune și de starea
 * de acum, deci pagina se randează la cerere, nu se prerandează.
 */
export const instant = false;

export default async function FisaCererii({ params }: PageProps<"/admin/cereri/[id]">) {
  const { id } = await params;
  // Panoul arată starea de acum, deci nu se poate prerandera.
  await connection();
  const r = await store.getRequest(id);
  if (!r) notFound();

  return (
    <>
      <Link href="/admin/cereri" className="text-sm text-ink-soft underline-offset-4 hover:underline">
        ← Toate cererile
      </Link>

      <div className="mt-5 flex flex-wrap items-center justify-between gap-4">
        <h1 className="font-serif text-4xl text-ink sm:text-5xl">{r.client.name}</h1>
        <span className={`rounded-full border px-3.5 py-1.5 text-xs font-semibold uppercase tracking-[0.14em] ${STATUS_TONE[r.status]}`}>
          {STATUS_LABEL[r.status]}
        </span>
      </div>

      <div className="mt-10 grid gap-6 lg:grid-cols-5">
        <div className="lg:col-span-3">
          <section className="rounded-2xl border border-ink/10 bg-paper p-6 sm:p-8">
            <h2 className="font-serif text-2xl text-ink">Evenimentul</h2>
            <dl className="mt-5">
              <Rand k="Tip" v={eventLabel(r.eventType)} />
              <Rand k="Data dorită" v={dateRo(r.date)} />
              {r.alternativeDate && <Rand k="Dată alternativă" v={dateRo(r.alternativeDate)} />}
              <Rand k="Invitați" v={`${r.guests}`} />
              <Rand k="Spațiu preferat" v={spaceLabel(r.resourceId)} />
              <Rand k="Servicii" v={r.services.map(serviceLabel).join(", ") || "—"} />
              <Rand k="Buget" v={budgetLabel(r.budget)} />
            </dl>

            {r.message && (
              <>
                <h3 className="mt-8 text-xs font-semibold uppercase tracking-[0.2em] text-ink-soft">Mesajul lor</h3>
                <p className="mt-3 whitespace-pre-wrap rounded-xl bg-linen/60 p-4 text-ink">{r.message}</p>
              </>
            )}
          </section>

          <section className="mt-6 rounded-2xl border border-ink/10 bg-paper p-6 sm:p-8">
            <h2 className="font-serif text-2xl text-ink">Notițe</h2>

            {r.notes.length > 0 && (
              <ul className="mt-5 flex flex-col gap-4">
                {r.notes.map((n) => (
                  <li key={n.id} className="rounded-xl bg-linen/60 p-4">
                    <p className="whitespace-pre-wrap text-ink">{n.text}</p>
                    <p className="mt-2 text-xs text-ink-soft">{dateTimeRo(n.at)}</p>
                  </li>
                ))}
              </ul>
            )}

            <form action={addNoteAction} className="mt-6">
              <input type="hidden" name="id" value={r.id} />
              <label className="block">
                <span className="sr-only">Notiță nouă</span>
                <textarea
                  name="text" rows={3} required
                  placeholder="Ce ați discutat, ce au cerut, ce urmează…"
                  className="w-full rounded-xl border border-ink/20 bg-paper px-4 py-3 text-ink placeholder:text-ink-soft/50"
                />
              </label>
              <button
                type="submit"
                className="mt-3 rounded-full bg-ink px-5 py-2.5 text-sm font-semibold text-paper transition-colors hover:bg-ink/85"
              >
                Adaugă notița
              </button>
            </form>
          </section>
        </div>

        <div className="lg:col-span-2">
          <section className="rounded-2xl border border-ink/10 bg-paper p-6 sm:p-8">
            <h2 className="font-serif text-2xl text-ink">Contact</h2>
            <dl className="mt-5">
              <Rand k="Telefon" v={r.client.phone} />
              <Rand k="E-mail" v={r.client.email} />
            </dl>
            <div className="mt-5 flex flex-wrap gap-3">
              <a href={`tel:${r.client.phone}`} className="rounded-full border border-ink/20 px-4 py-2 text-sm text-ink transition-colors hover:border-ink">
                Sună
              </a>
              <a href={`mailto:${r.client.email}`} className="rounded-full border border-ink/20 px-4 py-2 text-sm text-ink transition-colors hover:border-ink">
                Scrie
              </a>
            </div>
          </section>

          <section className="mt-6 rounded-2xl border border-ink/10 bg-paper p-6 sm:p-8">
            <h2 className="font-serif text-2xl text-ink">Mută în</h2>
            <form action={setStatusAction} className="mt-5 flex flex-wrap gap-2">
              <input type="hidden" name="id" value={r.id} />
              {REQUEST_STATUSES.filter((s) => s !== r.status).map((s) => (
                <button
                  key={s} name="status" value={s} type="submit"
                  className="rounded-full border border-ink/20 px-4 py-2 text-sm text-ink-soft transition-colors hover:border-ink hover:text-ink"
                >
                  {STATUS_LABEL[s]}
                </button>
              ))}
            </form>
            <p className="mt-5 text-sm text-ink-soft">
              „Confirmat” face ziua ocupată pe site. „Pierdut” o eliberează.
            </p>
          </section>

          <section className="mt-6 rounded-2xl border border-ink/10 bg-paper p-6 sm:p-8">
            <h2 className="font-serif text-2xl text-ink">Istoric</h2>
            <ol className="mt-5 flex flex-col gap-3">
              {[...r.history].reverse().map((h, k) => (
                <li key={k} className="flex flex-wrap justify-between gap-3 border-b border-ink/8 pb-3 last:border-0">
                  <span className="text-ink">
                    {h.from ? `${STATUS_LABEL[h.from]} → ${STATUS_LABEL[h.to]}` : "Cerere primită"}
                  </span>
                  <span className="text-sm text-ink-soft">{dateTimeRo(h.at)}</span>
                </li>
              ))}
            </ol>
            <p className="mt-5 text-xs text-ink-soft/70">
              Acordul GDPR dat la {dateTimeRo(r.consentAt)}.
            </p>
          </section>
        </div>
      </div>
    </>
  );
}
