import { connection } from "next/server";
import Link from "next/link";
import { store } from "@/lib/booking/store";
import { computeStats } from "@/lib/admin/stats";
import { STATUS_LABEL, STATUS_TONE, dateRo, eventLabel, monthRo } from "@/lib/admin/labels";

function Tile({ label, value, hint }: { label: string; value: string; hint?: string }) {
  return (
    <div className="rounded-2xl border border-ink/10 bg-paper p-6">
      <p className="text-xs font-semibold uppercase tracking-[0.2em] text-ink-soft">{label}</p>
      <p className="mt-3 font-serif text-4xl text-ink">{value}</p>
      {hint && <p className="mt-1 text-sm text-ink-soft">{hint}</p>}
    </div>
  );
}

/**
 * Panoul nu are shell static de arătat: totul ține de sesiune și de starea
 * de acum, deci pagina se randează la cerere, nu se prerandează.
 */
export const instant = false;

export default async function AdminHome() {
  // Panoul arată starea de acum, deci nu se poate prerandera.
  await connection();
  const requests = await store.listRequests();
  const s = computeStats(requests);
  const maxLuna = Math.max(1, ...s.peLuna.map((m) => m.count));
  const recente = requests.slice(0, 6);

  return (
    <>
      <h1 className="font-serif text-4xl text-ink sm:text-5xl">Privire de ansamblu</h1>

      <div className="mt-9 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Tile label="Cereri, total" value={String(s.total)} />
        <Tile label="Necitite" value={String(s.noi)} hint={s.noi ? "au nevoie de un răspuns" : "nimic nou"} />
        <Tile label="Confirmate" value={String(s.confirmate)} />
        <Tile
          label="Rata de conversie"
          value={s.conversie === null ? "—" : `${s.conversie}%`}
          hint={s.conversie === null ? "încă nicio cerere închisă" : `din ${s.confirmate + s.pierdute} cereri închise`}
        />
      </div>

      <div className="mt-10 grid gap-6 lg:grid-cols-2">
        <section className="rounded-2xl border border-ink/10 bg-paper p-6 sm:p-8">
          <h2 className="font-serif text-2xl text-ink">Cereri pe lună</h2>
          {s.total === 0 ? (
            <p className="mt-5 text-ink-soft">Încă nu a venit nicio cerere.</p>
          ) : (
            <ul className="mt-7 flex items-end gap-3" aria-label="Cereri sosite pe lună">
              {s.peLuna.map((m) => (
                <li key={m.key} className="flex flex-1 flex-col items-center gap-2">
                  <span className="text-sm font-semibold text-ink">{m.count}</span>
                  <span
                    className="w-full rounded-t bg-sage-300"
                    style={{ height: `${Math.max(4, (m.count / maxLuna) * 120)}px` }}
                    aria-hidden
                  />
                  <span className="text-[0.625rem] uppercase tracking-wide text-ink-soft">
                    {monthRo(m.key).split(" ")[0].slice(0, 3)}
                  </span>
                </li>
              ))}
            </ul>
          )}
        </section>

        <section className="rounded-2xl border border-ink/10 bg-paper p-6 sm:p-8">
          <h2 className="font-serif text-2xl text-ink">Cele mai cerute luni</h2>
          {s.luniCerute.length === 0 ? (
            <p className="mt-5 text-ink-soft">Nimic de arătat încă.</p>
          ) : (
            <ul className="mt-6 flex flex-col gap-3">
              {s.luniCerute.map((m) => (
                <li key={m.key} className="flex items-center justify-between gap-4 border-b border-ink/8 pb-3 last:border-0">
                  <span className="text-ink">{monthRo(m.key)}</span>
                  <span className="text-sm text-ink-soft">
                    {m.count} {m.count === 1 ? "cerere" : "cereri"}
                  </span>
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>

      <section className="mt-10">
        <div className="flex items-baseline justify-between gap-4">
          <h2 className="font-serif text-2xl text-ink">Cele mai noi cereri</h2>
          <Link href="/admin/cereri" className="text-sm text-cherry-500 underline-offset-4 hover:underline">
            Vezi toate
          </Link>
        </div>

        {recente.length === 0 ? (
          <p className="mt-5 rounded-2xl border border-ink/10 bg-paper p-8 text-ink-soft">
            Încă nu a venit nicio cerere. Cele trimise din formularul public apar aici.
          </p>
        ) : (
          <ul className="mt-5 flex flex-col gap-3">
            {recente.map((r) => (
              <li key={r.id}>
                <Link
                  href={`/admin/cereri/${r.id}`}
                  className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-ink/10 bg-paper px-6 py-5 transition-colors hover:border-ink/25"
                >
                  <span>
                    <span className="font-serif text-xl text-ink">{r.client.name}</span>
                    <span className="mt-1 block text-sm text-ink-soft">
                      {eventLabel(r.eventType)} · {dateRo(r.date)} · {r.guests} invitați
                    </span>
                  </span>
                  <span className={`rounded-full border px-3 py-1 text-[0.6875rem] font-semibold uppercase tracking-[0.14em] ${STATUS_TONE[r.status]}`}>
                    {STATUS_LABEL[r.status]}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        )}
      </section>
    </>
  );
}
