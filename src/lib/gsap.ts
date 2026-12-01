/**
 * GSAP și ScrollTrigger se încarcă la cerere, nu în pachetul inițial.
 * Toate animațiile legate de scroll pornesc oricum după încărcarea paginii,
 * așa că nimic nu are nevoie de ele mai devreme — iar ~70 KB scoși din
 * pachetul de pornire se văd direct în LCP pe mobil.
 */
import type { gsap as GsapNamespace } from "gsap";

/** Tipuri preluate doar la compilare — nu aduc nimic în pachet. */
export type GsapContext = ReturnType<typeof GsapNamespace.context>;
export type GsapMatchMedia = ReturnType<typeof GsapNamespace.matchMedia>;

export async function loadGsap() {
  const [{ gsap }, { ScrollTrigger }] = await Promise.all([
    import("gsap"),
    import("gsap/ScrollTrigger"),
  ]);
  gsap.registerPlugin(ScrollTrigger);
  return { gsap, ScrollTrigger };
}
