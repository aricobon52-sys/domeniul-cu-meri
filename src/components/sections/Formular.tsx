import { Eyebrow, Badge } from "@/components/ui/Typography";
import { Button } from "@/components/ui/Button";
import { site } from "@/config/site";

/**
 * Formular de cerere ofertă — deocamdată doar vizual: arată pașii și câmpurile,
 * fără logică de trimitere. Logica și validarea vin la pasul 4.
 */
const PASI = ["Evenimentul", "Data", "Invitații", "Detalii"];

const TIPURI = ["Nuntă", "Botez", "Cununie în aer liber", "Aniversare", "Corporate"];
const SPATII = ["Oranjeria", "În aer liber", "Nu știu încă"];
const SERVICII = ["Catering", "Cazare invitați", "Ceremonie pe domeniu", "Decor"];

export function Formular() {
  return (
    <section id="cerere" data-tone="light" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-[90rem] px-5 sm:px-8">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-4">
            <Eyebrow className="text-gold-400">Cerere de ofertă</Eyebrow>
            <h2 className="mt-6 max-w-[16ch] font-serif text-[clamp(2rem,4.5vw,3.5rem)] leading-[1.05]">
              Spuneți-ne despre ziua voastră
            </h2>
            <p className="mt-6 max-w-[42ch] text-cream/75">
              Patru pași scurți, nu un formular lung. Vă răspundem cu disponibilitatea
              pentru data aleasă și cu o propunere de meniu.
            </p>
            <div className="mt-8">
              <Badge tone="gold">Demo — trimiterea vine la pasul 4</Badge>
            </div>
          </div>

          <div className="lg:col-span-8">
            <div className="rounded-3xl border border-cream/15 bg-night-soft/50 p-6 backdrop-blur-sm sm:p-10">
              {/* Pașii */}
              <ol className="flex flex-wrap items-center gap-x-3 gap-y-2">
                {PASI.map((p, i) => (
                  <li key={p} className="flex items-center gap-3">
                    <span
                      className={[
                        "grid size-7 place-items-center rounded-full text-[0.6875rem] font-semibold",
                        i === 0 ? "bg-gold-400 text-night" : "border border-cream/25 text-cream/55",
                      ].join(" ")}
                    >
                      {i + 1}
                    </span>
                    <span className={i === 0 ? "text-sm text-cream" : "text-sm text-cream/50"}>{p}</span>
                    {i < PASI.length - 1 && <span aria-hidden className="h-px w-5 bg-cream/20 sm:w-8" />}
                  </li>
                ))}
              </ol>

              <div className="mt-9 space-y-7">
                <fieldset>
                  <legend className="text-xs font-semibold uppercase tracking-[0.2em] text-cream/60">
                    Ce sărbătoriți?
                  </legend>
                  <div className="mt-4 flex flex-wrap gap-2.5">
                    {TIPURI.map((t, i) => (
                      <span
                        key={t}
                        className={[
                          "rounded-full border px-4 py-2 text-sm",
                          i === 0 ? "border-gold-400 bg-gold-400/15 text-gold-200" : "border-cream/20 text-cream/70",
                        ].join(" ")}
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </fieldset>

                <div className="grid gap-5 sm:grid-cols-2">
                  <label className="block">
                    <span className="text-xs font-semibold uppercase tracking-[0.2em] text-cream/60">Data dorită</span>
                    <input
                      type="text" readOnly placeholder="12 iunie 2027"
                      className="mt-3 h-13 w-full rounded-xl border border-cream/20 bg-transparent px-4 py-3 text-cream placeholder:text-cream/35"
                    />
                  </label>
                  <label className="block">
                    <span className="text-xs font-semibold uppercase tracking-[0.2em] text-cream/60">Dată alternativă</span>
                    <input
                      type="text" readOnly placeholder="19 iunie 2027"
                      className="mt-3 h-13 w-full rounded-xl border border-cream/20 bg-transparent px-4 py-3 text-cream placeholder:text-cream/35"
                    />
                  </label>
                  <label className="block">
                    <span className="text-xs font-semibold uppercase tracking-[0.2em] text-cream/60">Număr de invitați</span>
                    <input
                      type="text" readOnly placeholder="aprox. 150"
                      className="mt-3 h-13 w-full rounded-xl border border-cream/20 bg-transparent px-4 py-3 text-cream placeholder:text-cream/35"
                    />
                  </label>
                  <label className="block">
                    <span className="text-xs font-semibold uppercase tracking-[0.2em] text-cream/60">Spațiu preferat</span>
                    <div className="mt-3 flex h-13 items-center rounded-xl border border-cream/20 px-4 text-cream/70">
                      {SPATII[0]}
                    </div>
                  </label>
                </div>

                <fieldset>
                  <legend className="text-xs font-semibold uppercase tracking-[0.2em] text-cream/60">
                    Servicii dorite
                  </legend>
                  <div className="mt-4 flex flex-wrap gap-2.5">
                    {SERVICII.map((s) => (
                      <span key={s} className="rounded-full border border-cream/20 px-4 py-2 text-sm text-cream/70">
                        {s}
                      </span>
                    ))}
                  </div>
                </fieldset>

                <div className="flex flex-col gap-4 pt-2 sm:flex-row sm:items-center">
                  <Button variant="gold">Continuă</Button>
                  <p className="text-sm text-cream/55">
                    Sau sunați direct: <a href={`tel:${site.phones[0].tel}`} className="text-gold-200 underline-offset-4 hover:underline">{site.phones[0].number}</a>
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
