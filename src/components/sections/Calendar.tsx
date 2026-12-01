import { Eyebrow, Badge } from "@/components/ui/Typography";

/**
 * Calendar de disponibilitate — deocamdată doar vizual (pasul 4 aduce logica).
 * Luna e fixă intenționat: altfel serverul și clientul ar putea calcula
 * luni diferite și ar apărea nepotrivire la hidratare.
 */
const LUNA = "Iunie 2027";
const PRIMA_ZI = 1; // marți, cu săptămâna începută luni
const ZILE = 30;

const OCUPAT = [5, 6, 12, 13, 19, 20, 26, 27];
const OPTIUNE = [3, 10, 24];

const ZILE_SAPT = ["L", "Ma", "Mi", "J", "V", "S", "D"];

export function Calendar() {
  const celule = [...Array(PRIMA_ZI).fill(null), ...Array.from({ length: ZILE }, (_, i) => i + 1)];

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
              Locurile pentru sezonul următor se ocupă rapid. Alegeți o dată și trimiteți-ne
              o cerere — vă confirmăm disponibilitatea în cel mai scurt timp.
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

            <div className="mt-8">
              <Badge tone="gold-seara">Demo — datele vin la pasul 4</Badge>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="rounded-3xl border border-cream/15 bg-night-soft/50 p-6 backdrop-blur-sm sm:p-9">
              <p className="font-serif text-2xl sm:text-3xl">{LUNA}</p>

              <div className="mt-7 grid grid-cols-7 gap-1.5 text-center sm:gap-2.5">
                {ZILE_SAPT.map((z) => (
                  <div key={z} className="pb-2 text-[0.6875rem] uppercase tracking-[0.18em] text-cream/45">
                    {z}
                  </div>
                ))}

                {celule.map((zi, idx) => {
                  if (zi === null) return <div key={`gol-${idx}`} />;
                  const ocupat = OCUPAT.includes(zi);
                  const optiune = OPTIUNE.includes(zi);
                  const stare = ocupat ? "Ocupat" : optiune ? "Opțiune" : "Liber";
                  return (
                    <div
                      key={zi}
                      aria-label={`${zi} ${LUNA}: ${stare}`}
                      className={[
                        "grid aspect-square place-items-center rounded-xl border text-sm transition-colors duration-300",
                        ocupat
                          ? "border-cherry-500/35 bg-cherry-700/25 text-cream/40 line-through"
                          : optiune
                            ? "border-gold-400/45 bg-gold-400/12 text-gold-200"
                            : "border-cream/12 text-cream/85 hover:border-sage-300/70 hover:bg-sage-300/10",
                      ].join(" ")}
                    >
                      {zi}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
