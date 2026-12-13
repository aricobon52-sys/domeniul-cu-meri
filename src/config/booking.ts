import type { Hold } from "@/lib/booking/types";

/**
 * Tot ce e specific Domeniului cu Meri pentru cereri și disponibilitate.
 * Modelul din `src/lib/booking/` nu știe nimic din ce scrie aici.
 *
 * La domeniu are loc un singur eveniment pe zi, așa că disponibilitatea se
 * ține pentru domeniu ca întreg (`availabilityResourceId`), nu pe fiecare sală.
 * Spațiul ales în formular e o preferință a clientului, nu o rezervare de sală.
 */
export const booking = {
  availabilityResourceId: "domeniu",

  /** Câte luni înainte se poate alege o dată. */
  monthsAhead: 15,

  /** Opțiunile pentru „Spațiu preferat”. */
  spaces: [
    { id: "oranjeria", label: "Oranjeria" },
    { id: "aer-liber", label: "În aer liber" },
    { id: "nedecis", label: "Nu știu încă" },
  ],

  eventTypes: [
    { id: "nunta", label: "Nuntă" },
    { id: "botez", label: "Botez" },
    { id: "cununie", label: "Cununie în aer liber" },
    { id: "aniversare", label: "Aniversare" },
    { id: "corporate", label: "Corporate" },
  ],

  services: [
    { id: "catering", label: "Catering" },
    { id: "cazare", label: "Cazare invitați" },
    { id: "ceremonie", label: "Ceremonie pe domeniu" },
    { id: "decor", label: "Decor" },
  ],

  budgetRanges: [
    { id: "sub-10k", label: "sub 10.000 €" },
    { id: "10-20k", label: "10.000 – 20.000 €" },
    { id: "20-35k", label: "20.000 – 35.000 €" },
    { id: "peste-35k", label: "peste 35.000 €" },
    { id: "nu-stiu", label: "Încă nu știm" },
  ],

  guests: { min: 10, max: 600 },

  /** E-mailul locației, unde ajunge cererea. */
  inboxEmail: "[DE COMPLETAT]@domeniulcumeri.ro",
} as const;

/**
 * Datele deja blocate. [DE COMPLETAT] — sunt plauzibile pentru demo,
 * nu vin din calendarul real al locației.
 */
const ocupat = [
  "2026-12-12", "2026-12-19", "2026-12-31",
  "2027-05-15", "2027-05-22",
  "2027-06-05", "2027-06-12", "2027-06-13", "2027-06-19", "2027-06-26",
  "2027-07-10", "2027-07-11", "2027-07-17",
  "2027-08-07", "2027-08-21",
  "2027-09-04", "2027-09-11", "2027-09-18",
];

const optiune = ["2026-12-05", "2027-05-29", "2027-07-03", "2027-08-28"];

export const seedHolds: Hold[] = [
  ...ocupat.map((date): Hold => ({
    date, resourceId: booking.availabilityResourceId, state: "ocupat", source: "seed",
  })),
  ...optiune.map((date): Hold => ({
    date, resourceId: booking.availabilityResourceId, state: "optiune", source: "seed",
  })),
];
