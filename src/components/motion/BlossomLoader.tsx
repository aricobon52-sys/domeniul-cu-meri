"use client";

import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";
import { BlossomMark } from "@/components/brand/BlossomMark";

/**
 * Loader de max. ~1,1 s: floarea se desenează din contur, apoi cortina se ridică.
 * Apare o singură dată pe sesiune; sare peste la prefers-reduced-motion.
 */
export function BlossomLoader() {
  const [show, setShow] = useState(true);

  useEffect(() => {
    const seen = sessionStorage.getItem("dcm-loader");
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!seen && !reduced) sessionStorage.setItem("dcm-loader", "1");
    const t = setTimeout(() => setShow(false), seen || reduced ? 0 : 1100);
    return () => clearTimeout(t);
  }, []);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          key="loader"
          aria-hidden
          className="fixed inset-0 z-[90] grid place-items-center bg-paper"
          exit={{ clipPath: "inset(0 0 100% 0)" }}
          initial={{ clipPath: "inset(0 0 0% 0)" }}
          transition={{ duration: 0.9, ease: [0.65, 0, 0.35, 1] }}
        >
          <div className="flex flex-col items-center gap-5 text-cherry-500">
            <BlossomMark variant="line" className="loader-draw size-20" />
            <span className="font-serif text-lg italic tracking-wide text-ink-soft">Domeniul cu Meri</span>
          </div>
          <style>{`
            .loader-draw .blossom-petal { stroke-dasharray: 1; stroke-dashoffset: 1; animation: draw .8s var(--ease-petal) forwards; }
            .loader-draw .blossom-petal:nth-child(2) { animation-delay: .08s } .loader-draw .blossom-petal:nth-child(3) { animation-delay: .16s }
            .loader-draw .blossom-petal:nth-child(4) { animation-delay: .24s } .loader-draw .blossom-petal:nth-child(5) { animation-delay: .32s }
            .loader-draw .blossom-stamen, .loader-draw .blossom-core { opacity: 0; animation: pop .4s .6s forwards; }
            @keyframes draw { to { stroke-dashoffset: 0 } } @keyframes pop { to { opacity: 1 } }
          `}</style>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
