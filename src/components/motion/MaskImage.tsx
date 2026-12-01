"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { loadGsap } from "@/lib/gsap";
import type { VenueImage } from "@/config/images";
import { cn } from "@/lib/cn";

/**
 * Imagine care se dezvăluie cu mască, de jos în sus, iar în interior se mișcă
 * mai lent decât pagina (parallax). `depth` reglează cât de mult rămâne în urmă,
 * ca două-trei imagini alăturate să se miște diferit.
 */
export function MaskImage({
  image,
  sizes,
  depth = 1,
  className,
  imgClassName,
  priority = false,
}: {
  image: VenueImage;
  sizes: string;
  /** 0 = static, 1 = normal, 2 = mult parallax */
  depth?: number;
  className?: string;
  imgClassName?: string;
  priority?: boolean;
}) {
  const wrap = useRef<HTMLDivElement>(null);
  const inner = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let ctx: { revert: () => void } | undefined;
    let cancelled = false;

    void loadGsap().then(({ gsap }) => {
      if (cancelled) return;
      ctx = gsap.context(() => {
        gsap.fromTo(
          wrap.current,
          { clipPath: "inset(100% 0% 0% 0%)" },
          {
            clipPath: "inset(0% 0% 0% 0%)",
            duration: 1.3,
            ease: "power3.out",
            scrollTrigger: { trigger: wrap.current, start: "top 85%", once: true },
          },
        );
        gsap.fromTo(
          inner.current,
          { yPercent: -8 * depth },
          {
            yPercent: 8 * depth,
            ease: "none",
            scrollTrigger: { trigger: wrap.current, start: "top bottom", end: "bottom top", scrub: 0.8 },
          },
        );
      }, wrap);
    });

    return () => {
      cancelled = true;
      ctx?.revert();
    };
  }, [depth]);

  return (
    <div ref={wrap} className={cn("relative overflow-hidden", className)}>
      <div ref={inner} className="absolute inset-0 scale-[1.16] will-change-transform">
        <Image
          src={image.src}
          alt={image.alt}
          fill
          sizes={sizes}
          priority={priority}
          className={cn("object-cover", imgClassName)}
        />
      </div>
    </div>
  );
}
