"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { loadGsap, type GsapMatchMedia } from "@/lib/gsap";
import { Eyebrow } from "@/components/ui/Typography";
import { keyImages } from "@/config/images";
import { site } from "@/config/site";

/**
 * Secțiune fixată cu scroll orizontal: pe desktop pagina se oprește, iar
 * cardurile trec lateral. Pe mobil rămâne o listă care se derulează cu degetul
 * (fără pin), pentru că fixarea pe telefon se bate cap în cap cu scroll-ul nativ.
 */
export function Evenimente() {
  const section = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let mm: GsapMatchMedia | undefined;
    let cancelled = false;

    void loadGsap().then(({ gsap }) => {
      if (cancelled) return;
      mm = gsap.matchMedia();
      mm.add("(min-width: 1024px)", () => {
        const el = track.current!;
        const distance = () => el.scrollWidth - window.innerWidth + 64;

        const tween = gsap.to(el, {
          x: () => -distance(),
          ease: "none",
          scrollTrigger: {
            trigger: section.current,
            start: "top top",
            end: () => `+=${distance()}`,
            scrub: 0.7,
            pin: true,
            anticipatePin: 1,
            invalidateOnRefresh: true,
          },
        });

        // parallax în interiorul fiecărui card
        const imgs = gsap.utils.toArray<HTMLElement>(".ev-card__img");
        imgs.forEach((img) => {
          gsap.fromTo(img, { xPercent: -8 }, {
            xPercent: 8, ease: "none",
            scrollTrigger: { trigger: section.current, start: "top top", end: () => `+=${distance()}`, scrub: 0.7 },
          });
        });

        return () => tween.kill();
      });
    });

    return () => {
      cancelled = true;
      mm?.revert();
    };
  }, []);

  return (
    <section ref={section} id="evenimente" className="relative overflow-hidden py-20 lg:h-svh lg:py-0">
      <div className="mx-auto flex h-full max-w-[90rem] flex-col justify-center px-5 sm:px-8">
        <div className="lg:pt-10">
          <Eyebrow>Evenimente</Eyebrow>
          <h2 className="mt-6 max-w-[22ch] font-serif text-[clamp(2rem,4.5vw,3.5rem)] leading-[1.05] text-ink">
            Pentru fiecare fel de sărbătoare
          </h2>
        </div>

        <div
          ref={track}
          className="mt-10 flex gap-5 overflow-x-auto pb-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden lg:mt-14 lg:overflow-visible lg:pb-0"
        >
          {site.events.map((e) => {
            const image = keyImages.events[e.key as keyof typeof keyImages.events];
            return (
              <article
                key={e.key}
                className="group relative aspect-[3/4] w-[78vw] shrink-0 overflow-hidden rounded-t-[12rem] sm:w-[58vw] lg:aspect-[4/5] lg:w-[30rem]"
              >
                <div className="ev-card__img absolute inset-0 scale-[1.18]">
                  <Image
                    src={image.src}
                    alt={image.alt}
                    fill
                    sizes="(max-width: 1024px) 78vw, 30rem"
                    className="object-cover"
                  />
                </div>
                <div
                  aria-hidden
                  className="absolute inset-0 bg-[linear-gradient(to_top,rgba(22,16,14,0.82)_0%,rgba(22,16,14,0.30)_45%,transparent_72%)]"
                />
                <div className="absolute inset-x-0 bottom-0 p-8 sm:p-10">
                  <h3 className="font-serif text-4xl text-paper sm:text-5xl">{e.title}</h3>
                  <p className="mt-3 max-w-[34ch] text-sm text-paper/85 sm:text-base">{e.text}</p>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
