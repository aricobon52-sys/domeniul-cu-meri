import { connection } from "next/server";
import Link from "next/link";
import { store } from "@/lib/booking/store";
import { REQUEST_STATUSES, type RequestStatus } from "@/lib/booking/types";
import { STATUS_LABEL, STATUS_TONE, dateRo, dateTimeRo, eventLabel } from "@/lib/admin/labels";

/**
 * Panoul nu are shell static de arătat: totul ține de sesiune și de starea
 * de acum, deci pagina se randează la cerere, nu se prerandează.
 */
export const instant = false;

export default async function CereriPage({ searchParams }: PageProps<"/admin/cereri">) {
  const { status } = await searchParams;
  const filtru = typeof status === "string" && REQUEST_STATUSES.includes(status as RequestStatus)
    ? (status as RequestStatus)
    : null;

  // Panoul arată starea de acum, deci nu se poate prerandera.
  await connection();
  const toate = await store.listRequests();
  const cereri = filtru ? toate.filter((r) => r.status === filtru) : toate;
  const numara = (s: RequestStatus) => toate.filter((r) => r.status === s).length;

  return (
    <>
      <h1 className="font-serif text-4xl text-ink sm:text-5xl">Cereri</h1>

      <div role="group" aria-label="Filtrează după status" className="mt-8 flex flex-wrap gap-2">
        <Link
          href="/admin/cereri"
          aria-current={!filtru ? "page" : undefined}
          className={`rounded-full border px-4 py-2 text-sm transition-colors ${
            !filtru ? "border-ink bg-ink text-paper" : "border-ink/20 text-ink-soft hover:border-ink/45"
          }`}
        >
          Toate <span className="ml-1.5 opacity-70">{toate.length}</span>
        </Link>
        {REQUEST_STATUSES.map((s) => (
          <Link
            key={s}
            href={`/admin/cereri?status=${s}`}
            aria-current={filtru === s ? "page" : undefined}
            className={`rounded-full border px-4 py-2 text-sm transition-colors ${
              filtru === s ? "border-ink bg-ink text-paper" : "border-ink/20 text-ink-soft hover:border-ink/45"
            }`}
          >
            {STATUS_LABEL[s]} <span className="ml-1.5 opacity-70">{numara(s)}</span>
          </Link>
        ))}
      </div>

      {cereri.length === 0 ? (
        <p className="mt-8 rounded-2xl border border-ink/10 bg-paper p-8 text-ink-soft">
          {filtru ? "Nicio cerere cu acest status." : "Încă nu a venit nicio cerere."}
        </p>
      ) : (
        <ul className="mt-8 flex flex-col gap-3">
          {cereri.map((r) => (
            <li key={r.id}>
              <Link
                href={`/admin/cereri/${r.id}`}
                className="block rounded-2xl border border-ink/10 bg-paper px-6 py-5 transition-colors hover:border-ink/25"
              >
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div>
                    <p className="font-serif text-xl text-ink">{r.client.name}</p>
                    <p className="mt-1 text-sm text-ink-soft">
                      {eventLabel(r.eventType)} · {dateRo(r.date)} · {r.guests} invitați
                    </p>
                    <p className="mt-1 text-xs text-ink-soft/70">
                      Primită {dateTimeRo(r.createdAt)}
                      {r.notes.length > 0 && ` · ${r.notes.length} ${r.notes.length === 1 ? "notiță" : "notițe"}`}
                    </p>
                  </div>
                  <span className={`shrink-0 rounded-full border px-3 py-1 text-[0.6875rem] font-semibold uppercase tracking-[0.14em] ${STATUS_TONE[r.status]}`}>
                    {STATUS_LABEL[r.status]}
                  </span>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </>
  );
}
