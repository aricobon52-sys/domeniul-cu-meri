/**
 * Datele locației. Tot ce e specific clientului stă aici, nu în componente.
 * Câmpurile marcate [DE COMPLETAT] lipsesc din site-ul actual.
 */
export const site = {
  name: "Domeniul cu Meri",
  tagline: "Povestea voastră începe în livadă",
  description:
    "Cel mai nou complex de evenimente din Râmnicu Vâlcea: nunți, botezuri și petreceri în Oranjerie, sub acoperiș de sticlă, înconjurați de livadă.",
  location: {
    area: "Bujoreni, Râmnicu Vâlcea",
    directions: "Chiar după Muzeul Satului",
    address: "[DE COMPLETAT] adresa exactă",
  },
  phones: [
    { number: "0741 242 307", label: "Rezervări și oferte", primary: true },
    { number: "0741 242 306", label: "[DE COMPLETAT] rol" },
    { number: "0741 242 308", label: "[DE COMPLETAT] rol" },
  ],
  email: "[DE COMPLETAT]@domeniulcumeri.ro",
  social: {
    facebook: "https://facebook.com/domeniulcumeri",
    instagram: "https://instagram.com/domeniulcumeri",
    tiktok: "https://tiktok.com/@domeniulcumeri",
  },
} as const;
