import type { Metadata } from "next";
import { BlossomLoader } from "@/components/motion/BlossomLoader";
import { FallingPetals } from "@/components/motion/FallingPetals";
import { RevealText } from "@/components/motion/RevealText";
import { Reveal } from "@/components/motion/Reveal";
import { ArchReveal } from "@/components/motion/ArchReveal";
import { Button } from "@/components/ui/Button";
import { Badge, Eyebrow } from "@/components/ui/Typography";
import { BlossomDivider } from "@/components/brand/BlossomDivider";
import { AppleMark, BlossomMark } from "@/components/brand/BlossomMark";
import { OrangeryArt } from "@/components/brand/OrangeryArt";
import { site } from "@/config/site";

export const metadata: Metadata = {
  title: "Sistem de design",
  robots: { index: false },
};

const palette = [
  { group: "După-amiaza", swatches: [["paper", "#FBF8F2"], ["cream", "#F5EEE1"], ["linen", "#EBE1CF"]] },
  { group: "Livada", swatches: [["sage-100", "#E4E8DC"], ["sage-500", "#8A9A7B"], ["sage-900", "#2F382C"]] },
  { group: "Lumânări", swatches: [["gold-200", "#F0E0BB"], ["gold-500", "#C9A35B"], ["gold-700", "#94733A"]] },
  { group: "Trandafiri & mere", swatches: [["blossom", "#F3D9D3"], ["cherry-500", "#8F2A39"], ["cherry-700", "#6E1C29"]] },
  { group: "Seara", swatches: [["ink", "#2A2420"], ["night-soft", "#283027"], ["night", "#1C221D"]] },
] as const;

const darkText = new Set(["paper", "cream", "linen", "sage-100", "gold-200", "blossom"]);

export default function DesignPage() {
  return (
    <main>
      <BlossomLoader />

      {/* ── 1. Previzualizare hero ───────────────────────────── */}
      <section className="sunset-sky grain relative flex min-h-svh flex-col overflow-hidden text-paper">
        <FallingPetals />
        <header className="relative z-10 flex items-center justify-between px-6 py-6 sm:px-10">
          <span className="flex items-center gap-3 font-serif text-xl tracking-wide">
            <BlossomMark className="size-8" /> {site.name}
          </span>
          <span className="hidden text-xs uppercase tracking-[0.3em] text-paper/70 sm:block">Sistem de design · v1</span>
        </header>

        <div className="relative z-10 mx-auto flex w-full max-w-6xl flex-1 flex-col justify-end px-6 pb-20 sm:px-10 sm:pb-28">
          <p className="mb-6 text-xs font-semibold uppercase tracking-[0.4em] text-gold-200">
            {site.location.area}
          </p>
          <RevealText
            text={site.tagline}
            delay={1.2}
            className="max-w-4xl text-[clamp(3.4rem,11vw,7.5rem)] font-light leading-[0.95]"
          />
          <Reveal delay={2.4} className="mt-10 flex flex-col gap-4 sm:flex-row">
            <Button href="#calendar" variant="gold">Verifică disponibilitatea</Button>
            <Button href="#vizita" variant="ghost-light">Programează o vizită</Button>
          </Reveal>
        </div>
      </section>

      {/* ── 2. Despre această pagină ──────────────────────────── */}
      <section className="mx-auto max-w-3xl px-6 py-28 text-center sm:py-36">
        <Reveal>
          <BlossomDivider className="mb-10" />
          <h2 className="text-5xl sm:text-6xl">
            Nuntă în livadă, <em className="text-cherry-500">sub sticlă</em>
          </h2>
          <p className="mx-auto mt-8 max-w-xl text-ink-soft">
            Aceasta este pagina de test a direcției vizuale. Aici aprobăm culorile, tipografia și
            mișcarea înainte să construim site-ul. Totul e original: floarea de măr, ilustrația
            Oranjeriei și petalele sunt desenate în cod, fără fotografii externe.
          </p>
        </Reveal>
      </section>

      {/* ── 3. Paleta ─────────────────────────────────────────── */}
      <section className="mx-auto max-w-6xl px-6 pb-28 sm:px-10">
        <Eyebrow>Paleta</Eyebrow>
        <h2 className="mt-4 text-4xl sm:text-5xl">De la după-amiază la seară</h2>
        <p className="mt-4 max-w-2xl text-ink-soft">
          Pagina se derulează ca ziua nunții: sus e lumina caldă a după-amiezii, jos se aprind lumânările.
        </p>
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-5">
          {palette.map((g, gi) => (
            <Reveal key={g.group} delay={gi * 0.08}>
              <p className="mb-3 font-serif text-xl italic">{g.group}</p>
              <div className="overflow-hidden rounded-2xl border border-ink/10">
                {g.swatches.map(([name, hex]) => (
                  <div
                    key={name}
                    className="flex h-24 items-end justify-between p-4 text-xs"
                    style={{ background: hex, color: darkText.has(name) ? "#2A2420" : "#FBF8F2" }}
                  >
                    <span className="font-semibold">{name}</span>
                    <span className="opacity-75">{hex}</span>
                  </div>
                ))}
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ── 4. Tipografie ─────────────────────────────────────── */}
      <section className="bg-cream py-28">
        <div className="mx-auto grid max-w-6xl gap-16 px-6 sm:px-10 lg:grid-cols-[1.4fr_1fr]">
          <div>
            <Eyebrow>Tipografie</Eyebrow>
            <p className="mt-6 font-serif text-[clamp(3.5rem,8vw,6.5rem)] font-light leading-[0.95]">
              Oranjeria
            </p>
            <p className="mt-2 font-serif text-[clamp(2rem,5vw,3.5rem)] italic text-cherry-500">
              de la prima discuție până la ultimul dans
            </p>
            <p className="mt-8 font-serif text-3xl">Șampanie, lumânări și flori de măr — ăâîșț ĂÂÎȘȚ</p>
          </div>
          <div className="space-y-6 self-end">
            <div>
              <p className="text-xs uppercase tracking-[0.3em] text-gold-700">Titluri</p>
              <p className="font-serif text-2xl">Cormorant Garamond</p>
            </div>
            <div>
              <p className="text-xs uppercase tracking-[0.3em] text-gold-700">Text</p>
              <p className="text-2xl font-medium">Manrope</p>
            </div>
            <p className="text-ink-soft">
              Catering propriu, cu meniu stabilit după degustare. Cazare în apropiere pentru invitații
              veniți de departe și parcare pe domeniu. Diacriticele românești sunt afișate corect,
              cu virgulă (ș, ț), nu cu sedilă.
            </p>
          </div>
        </div>
      </section>

      {/* ── 5. Componente ─────────────────────────────────────── */}
      <section className="mx-auto max-w-6xl px-6 py-28 sm:px-10">
        <Eyebrow>Componente</Eyebrow>
        <h2 className="mt-4 text-4xl sm:text-5xl">Butoane, etichete, motive</h2>

        <div className="mt-12 flex flex-wrap items-center gap-4">
          <Button>Trimite cererea</Button>
          <Button variant="gold">Verifică data</Button>
          <Button variant="ghost">Vezi galeria</Button>
          <Button variant="link" href="#">Află mai multe</Button>
        </div>

        <div className="mt-10 flex flex-wrap gap-3">
          <Badge>În curând</Badge>
          <Badge tone="sage">Liber</Badge>
          <Badge tone="cherry">Aproape ocupat</Badge>
        </div>

        <div className="mt-16 grid gap-6 md:grid-cols-3">
          <Reveal className="group relative overflow-hidden rounded-[2rem] bg-night text-paper md:col-span-2" delay={0}>
            <div className="relative aspect-[16/10] overflow-hidden">
              <OrangeryArt className="absolute inset-0 size-full transition-transform duration-[1.6s] ease-[var(--ease-silk)] group-hover:scale-105" />
              <div className="absolute inset-0 bg-gradient-to-t from-night via-night/10 to-transparent" />
            </div>
            <div className="absolute inset-x-0 bottom-0 p-8">
              <p className="text-xs uppercase tracking-[0.3em] text-gold-200">Sala principală</p>
              <h3 className="mt-2 text-5xl">Oranjeria</h3>
              <p className="mt-3 max-w-md text-paper/75">Acoperiș de sticlă, arcade elegante și lumină toată ziua.</p>
            </div>
          </Reveal>
          <div className="grid gap-6">
            {["Hambarul", "Foișoarele"].map((name, i) => (
              <Reveal key={name} delay={0.1 + i * 0.1} className="flex flex-col justify-between rounded-[2rem] border border-ink/10 bg-cream p-8">
                <Badge>În curând</Badge>
                <div className="mt-10">
                  <h3 className="text-4xl">{name}</h3>
                  <p className="mt-2 text-sm text-ink-soft">Capacitate: [DE COMPLETAT]</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>

        <div className="mt-20 grid grid-cols-2 items-center gap-10 sm:grid-cols-4">
          <div className="text-center"><BlossomMark className="mx-auto size-20" /><p className="mt-3 text-sm text-ink-soft">Floarea de măr</p></div>
          <div className="text-center text-cherry-500"><BlossomMark variant="line" className="mx-auto size-20" /><p className="mt-3 text-sm text-ink-soft">Contur (loader)</p></div>
          <div className="text-center text-cherry-500"><AppleMark className="mx-auto size-20" /><p className="mt-3 text-sm text-ink-soft">Mărul</p></div>
          <div className="text-center"><BlossomDivider /><p className="mt-3 text-sm text-ink-soft">Separator</p></div>
        </div>
      </section>

      {/* ── 6. Momentul-semnătură ─────────────────────────────── */}
      <section className="mx-auto max-w-3xl px-6 pb-16 text-center">
        <Eyebrow className="justify-center">Momentul-semnătură</Eyebrow>
        <h2 className="mt-4 text-4xl sm:text-5xl">Intrarea în Oranjerie</h2>
        <p className="mt-4 text-ink-soft">Derulează: arcada se deschide până umple ecranul.</p>
      </section>
      <ArchReveal
        overlay={
          <div className="flex h-full flex-col items-center justify-end pb-24 text-center text-paper">
            <p className="text-xs uppercase tracking-[0.4em] text-gold-200">Bun venit</p>
            <p className="mt-4 font-serif text-[clamp(2.75rem,7vw,6rem)] font-light leading-none">sub cerul de sticlă</p>
          </div>
        }
      >
        <OrangeryArt className="absolute inset-0 size-full" />
        <div className="absolute inset-0 bg-gradient-to-t from-night/70 via-transparent to-transparent" />
      </ArchReveal>

      {/* ── 7. Seara ──────────────────────────────────────────── */}
      <section className="night-sky relative overflow-hidden py-32 text-center text-paper">
        <FallingPetals density={0.5} />
        <div className="relative mx-auto max-w-2xl px-6">
          <BlossomDivider tone="light" className="mb-10" />
          <RevealText
            as="h2"
            inView
            text="Ziua cea mare"
            className="text-[clamp(3rem,8vw,6rem)] font-light text-gold-200"
          />
          <p className="mx-auto mt-6 max-w-md text-paper/70">
            Spre finalul paginii se lasă seara: calendarul și formularul de cerere stau pe fundal întunecat,
            în lumina lumânărilor.
          </p>
          <div className="mt-10 flex justify-center">
            <Button variant="gold">Verifică data</Button>
          </div>
        </div>
      </section>
    </main>
  );
}
