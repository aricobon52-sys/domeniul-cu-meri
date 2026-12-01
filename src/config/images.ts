/**
 * Toate imaginile site-ului, într-un singur loc.
 * Pentru demo: fotografii stock libere (Unsplash/Pexels) — se completează la pasul 2.
 * După acordul proprietarilor, se înlocuiesc aici cu pozele lor; componentele nu se schimbă.
 *
 * Nu folosi pozele de pe domeniulcumeri.ro fără acord.
 */
export type SiteImage = { src: string; alt: string; credit?: string };

export const images = {
  hero: null as SiteImage | null,
  heroVideo: null as { src: string; poster: string } | null,
  orangery: null as SiteImage | null,
  gallery: [] as Array<SiteImage & { tag: "nunta" | "botez" | "decor" | "meniu" }>,
};
