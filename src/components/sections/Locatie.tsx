import Image from "next/image";
import { Eyebrow } from "@/components/ui/Typography";
import { Button } from "@/components/ui/Button";
import { keyImages } from "@/config/images";
import { site } from "@/config/site";

export function Locatie() {
  const foto = keyImages.finale;
  const maps = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(site.location.mapsQuery)}`;

  return (
    <section id="contact" data-tone="light" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-[90rem] px-5 sm:px-8">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <Eyebrow className="text-gold-400">Locație</Eyebrow>
            <h2 className="mt-6 max-w-[16ch] font-serif text-[clamp(2rem,4.5vw,3.5rem)] leading-[1.05]">
              Ne găsiți după Muzeul Satului
            </h2>

            <p className="mt-6 max-w-[44ch] text-cream/75">
              {site.location.area}. {site.location.directions} — înconjurat de natură și de livada
              domeniului, cu acces ușor din oraș și parcare pentru invitați.
            </p>

            <p className="mt-4 text-sm text-cream/50">{site.location.address}</p>

            <div className="mt-9">
              <Button href={maps} variant="ghost-light">Deschide în Hărți</Button>
            </div>

            <ul className="mt-12 flex flex-col divide-y divide-cream/12 border-y border-cream/12">
              {site.phones.map((p) => (
                <li key={p.tel}>
                  <a
                    href={`tel:${p.tel}`}
                    className="flex items-baseline justify-between gap-6 py-5 transition-colors hover:text-gold-200"
                  >
                    <span className="font-serif text-2xl sm:text-3xl">{p.number}</span>
                    <span className="text-right text-xs uppercase tracking-[0.2em] text-cream/55">{p.label}</span>
                  </a>
                </li>
              ))}
            </ul>

            <p className="mt-6 text-sm text-cream/55">
              E-mail: <span className="text-cream/70">{site.email}</span>
            </p>
          </div>

          <div className="lg:col-span-7">
            <div className="relative aspect-[4/5] overflow-hidden rounded-t-[14rem] sm:aspect-[4/3] lg:aspect-[3/4]">
              <Image
                src={foto.src}
                alt={foto.alt}
                fill
                sizes="(max-width: 1024px) 92vw, 54vw"
                placeholder="blur"
                blurDataURL={foto.blurDataURL}
                className="object-cover"
              />
              <div aria-hidden className="absolute inset-0 bg-[linear-gradient(to_top,rgba(16,12,11,0.6),transparent_55%)]" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
