import Image from "next/image";
import { ArchReveal } from "@/components/motion/ArchReveal";
import { Reveal } from "@/components/motion/Reveal";
import { Eyebrow, Badge } from "@/components/ui/Typography";
import { Button } from "@/components/ui/Button";
import { keyImages } from "@/config/images";
import { site } from "@/config/site";

/**
 * Momentul-semnătură: arcada Oranjeriei se deschide la scroll până umple
 * ecranul, apoi apare textul. Urmează cardurile celor trei spații.
 */
export function Spatiile() {
  const arch = keyImages.orangeryArch;

  return (
    <section id="spatiile" className="relative">
      <ArchReveal
        overlay={
          <div className="flex h-full items-end justify-center pb-16 sm:pb-24">
            <div className="mx-auto max-w-[90rem] px-5 text-center sm:px-8">
              <p className="text-xs font-semibold uppercase tracking-[0.34em] text-paper/80">
                Inima complexului
              </p>
              <h2 className="mt-5 font-serif text-[clamp(3rem,10vw,8rem)] leading-[0.92] text-paper">
                Oranjeria
              </h2>
              <p className="mx-auto mt-6 max-w-[48ch] text-pretty text-paper/85">
                {site.spaces[0].text}
              </p>
            </div>
          </div>
        }
      >
        <>
          <Image
            src={arch.src}
            alt={arch.alt}
            fill
            sizes="100vw"
            placeholder="blur"
            blurDataURL={arch.blurDataURL}
            className="object-cover object-center"
          />
          <div
            aria-hidden
            className="absolute inset-0 bg-[linear-gradient(to_top,rgba(22,16,14,0.78)_0%,rgba(22,16,14,0.30)_42%,rgba(22,16,14,0.10)_70%)]"
          />
        </>
      </ArchReveal>

      {/* Cardurile spațiilor */}
      <div className="mx-auto max-w-[90rem] px-5 py-24 sm:px-8 sm:py-32">
        <Eyebrow>Spațiile</Eyebrow>
        <h3 className="mt-6 max-w-[20ch] font-serif text-[clamp(2rem,4.5vw,3.5rem)] leading-[1.05] text-ink">
          Trei spații, trei feluri de a sărbători
        </h3>

        <div className="mt-14 grid gap-6 lg:grid-cols-3">
          {site.spaces.map((s, i) => {
            const soon = s.status === "curand";
            return (
              <Reveal key={s.name} delay={i * 0.08}>
                <article
                  className={`flex h-full flex-col rounded-t-[12rem] border p-8 pt-16 text-center transition-colors duration-500 sm:p-10 sm:pt-20 ${
                    soon ? "border-ink/12 bg-linen/40" : "border-gold-500/35 bg-cream"
                  }`}
                >
                  <div className="flex justify-center">
                    {soon ? <Badge tone="sage">În curând</Badge> : <Badge tone="gold">Disponibil</Badge>}
                  </div>
                  <h4 className="mt-6 font-serif text-3xl text-ink sm:text-4xl">{s.name}</h4>
                  <p className="mt-4 grow text-ink-soft">{s.text}</p>
                  <p className="mt-6 text-xs uppercase tracking-[0.2em] text-ink-soft/70">{s.capacity}</p>
                  {!soon && (
                    <div className="mt-8 flex justify-center">
                      <Button href="#cerere" variant="link">Verifică o dată</Button>
                    </div>
                  )}
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
