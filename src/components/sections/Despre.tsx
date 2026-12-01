import { MaskImage } from "@/components/motion/MaskImage";
import { WordsReveal } from "@/components/motion/WordsReveal";
import { RevealText } from "@/components/motion/RevealText";
import { Reveal } from "@/components/motion/Reveal";
import { Eyebrow } from "@/components/ui/Typography";
import { BlossomDivider } from "@/components/brand/BlossomDivider";
import { keyImages } from "@/config/images";
import { site } from "@/config/site";

export function Despre() {
  const [sus, mijloc, jos] = keyImages.about;

  return (
    <section id="despre" className="relative py-24 sm:py-32 lg:py-40">
      <div className="mx-auto max-w-[90rem] px-5 sm:px-8">
        <div className="grid items-start gap-14 lg:grid-cols-12 lg:gap-16">
          {/* Text */}
          <div className="lg:col-span-5 lg:sticky lg:top-32">
            <Eyebrow>Despre domeniu</Eyebrow>

            <RevealText
              text="Înconjurați de livadă, la doi pași de oraș"
              as="h2"
              inView
              stagger={0.016}
              className="mt-7 font-serif text-[clamp(2.25rem,5.5vw,4.25rem)] leading-[1] text-ink"
            />

            <Reveal delay={0.1}>
              <p className="mt-8 max-w-[52ch] text-lg text-ink-soft">{site.about.lead}</p>
              <p className="mt-5 max-w-[52ch] text-ink-soft">{site.about.body}</p>
              <p className="mt-5 max-w-[52ch] text-ink-soft">{site.about.orangery}</p>
            </Reveal>
          </div>

          {/* Colaj de fotografii, fiecare cu alt parallax */}
          <div className="lg:col-span-7">
            <div className="grid grid-cols-12 gap-4 sm:gap-6">
              <MaskImage
                image={sus}
                depth={0.6}
                sizes="(max-width: 640px) 62vw, (max-width: 1024px) 55vw, 38vw"
                className="col-span-8 aspect-[3/4] rounded-t-[14rem] sm:rounded-t-[18rem]"
              />
              <MaskImage
                image={mijloc}
                depth={1.6}
                sizes="(max-width: 640px) 32vw, (max-width: 1024px) 28vw, 20vw"
                className="col-span-4 mt-16 aspect-[3/4] self-start rounded-t-[7rem]"
              />
              <MaskImage
                image={jos}
                depth={1.1}
                sizes="(max-width: 640px) 92vw, (max-width: 1024px) 88vw, 48vw"
                className="col-span-12 -mt-6 aspect-[16/10]"
              />
            </div>
          </div>
        </div>

        <BlossomDivider className="mt-24 sm:mt-32" />

        {/* Cele trei afirmații mari, cuvânt cu cuvânt la scroll */}
        <div className="mt-20 grid gap-14 sm:mt-24 lg:grid-cols-3 lg:gap-12">
          {site.pillars.map((p) => (
            <div key={p.title}>
              <h3 className="font-serif text-3xl text-ink sm:text-4xl">{p.title}</h3>
              <WordsReveal text={p.text} className="mt-5 text-lg leading-relaxed text-ink" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
