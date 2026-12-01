"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { loadGsap } from "@/lib/gsap";
import dynamic from "next/dynamic";
import { RevealText } from "@/components/motion/RevealText";
import { Button } from "@/components/ui/Button";
const FallingPetals = dynamic(
  () => import("@/components/motion/FallingPetals").then((m) => m.FallingPetals),
  { ssr: false },
);

import { keyImages } from "@/config/images";
import { site } from "@/config/site";

/**
 * Hero: fotografia reală a domeniului la apus, pe tot ecranul.
 * Zoom lent continuu + parallax la scroll + un voal care se închide spre crem,
 * ca trecerea către secțiunea „Despre” să fie fără cusătură.
 */
export function Hero() {
  const root = useRef<HTMLElement>(null);
  const media = useRef<HTMLDivElement>(null);
  const veil = useRef<HTMLDivElement>(null);
  const content = useRef<HTMLDivElement>(null);
  const hero = keyImages.hero;

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    // Construim animațiile abia după încărcare. GSAP scrie stiluri inline pe
    // blocul de text, iar dacă o face în timpul hidratării, textul hero-ului
    // se repictează și devine un candidat LCP târziu.
    let ctx: { revert: () => void } | undefined;
    let cancelled = false;

    const build = () => {
      void loadGsap().then(({ gsap }) => {
        if (cancelled) return;
        ctx = gsap.context(() => {
          // Zoom foarte lent, continuu — „respirația” imaginii
          gsap.fromTo(media.current, { scale: 1.08 }, { scale: 1.2, duration: 18, ease: "none", repeat: -1, yoyo: true });

          const tl = gsap.timeline({
            scrollTrigger: { trigger: root.current, start: "top top", end: "bottom top", scrub: 0.6 },
          });
          // imaginea rămâne în urmă (parallax), textul urcă mai repede
          tl.to(media.current, { yPercent: 18, ease: "none" }, 0)
            .to(content.current, { yPercent: -28, opacity: 0, ease: "none" }, 0)
            .to(veil.current, { opacity: 1, ease: "none" }, 0);
        }, root);
      });
    };

    if (document.readyState === "complete") build();
    else window.addEventListener("load", build, { once: true });

    return () => {
      cancelled = true;
      window.removeEventListener("load", build);
      ctx?.revert();
    };
  }, []);

  return (
    <section ref={root} id="top" className="relative h-svh overflow-hidden">
      <div ref={media} className="absolute inset-0 will-change-transform">
        <Image
          src={hero.src}
          alt={hero.alt}
          fill
          priority
          sizes="100vw"
          placeholder="blur"
          blurDataURL={hero.blurDataURL}
          className="object-cover object-[center_42%]"
        />
      </div>

      {/* Scrim pentru contrastul textului peste fotografie:
          un strat vertical (jos + sus) și unul dinspre stânga, unde stă titlul. */}
      <div
        aria-hidden
        className="absolute inset-0 bg-[linear-gradient(to_top,rgba(24,18,16,0.80)_0%,rgba(24,18,16,0.44)_32%,rgba(24,18,16,0.20)_58%,rgba(24,18,16,0.52)_100%)]"
      />
      <div
        aria-hidden
        className="absolute inset-0 bg-[linear-gradient(to_right,rgba(24,18,16,0.74)_0%,rgba(24,18,16,0.46)_32%,rgba(24,18,16,0.10)_62%,transparent_80%)]"
      />

      <FallingPetals className="pointer-events-none absolute inset-0 size-full" density={1} />

      {/* Voalul care se închide spre crem la scroll */}
      <div ref={veil} aria-hidden className="absolute inset-0 bg-paper opacity-0" />

      <div ref={content} className="relative z-10 flex h-full items-end pb-24 sm:pb-28 lg:items-center lg:pb-0">
        <div className="mx-auto w-full max-w-[90rem] px-5 sm:px-8">
          <p className="mb-5 text-xs font-semibold uppercase tracking-[0.34em] text-paper/80">
            {site.location.area}
          </p>

          <RevealText
            text={site.tagline}
            as="h1"
            delay={0.08}
            stagger={0.016}
            className="max-w-[16ch] font-serif text-[clamp(2.75rem,9vw,7.5rem)] leading-[0.95] text-paper"
          />

          <p className="mt-7 max-w-[46ch] text-pretty text-base text-paper/85 sm:text-lg">
            {site.claim}. Nunți, botezuri și petreceri în Oranjerie — sub acoperiș de sticlă,
            înconjurați de livadă.
          </p>

          <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:gap-4">
            <Button href="#cerere" variant="gold">Verifică disponibilitatea</Button>
            <Button href="#contact" variant="ghost-light">Programează o vizită</Button>
          </div>
        </div>
      </div>

      <div aria-hidden className="absolute inset-x-0 bottom-0 z-10 hidden justify-center pb-8 lg:flex">
        <span className="h-14 w-px origin-top animate-[scrollhint_2.4s_var(--ease-silk)_infinite] bg-gradient-to-b from-paper/70 to-transparent" />
      </div>
    </section>
  );
}
