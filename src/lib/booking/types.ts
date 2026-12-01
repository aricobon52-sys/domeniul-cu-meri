/**
 * Model de date generic pentru „cerere de ofertă + calendar de disponibilitate”.
 *
 * Intenționat nu conține nimic despre nunți sau despre Domeniul cu Meri:
 * vorbește doar despre resurse, zile, cereri și clienți. Ce e specific
 * locației stă în `src/config/booking.ts`, ca modelul să poată fi refolosit
 * pentru altă nișă fără să se atingă codul.
 */

/** Zi calendaristică, ISO `AAAA-LL-ZZ`. Fără oră, fără fus orar. */
export type IsoDate = string;

/** Un spațiu care poate fi rezervat (sală, foișor, teren). */
export type Resource = {
  id: string;
  name: string;
  /** Resursele care încă nu se pot rezerva rămân vizibile, dar nu selectabile. */
  bookable: boolean;
};

/** Starea unei zile pentru o resursă. */
export type DayState = "liber" | "optiune" | "ocupat";

/** O zi blocată: fie ocupată ferm, fie ținută ca opțiune până la un termen. */
export type Hold = {
  date: IsoDate;
  resourceId: string;
  state: Exclude<DayState, "liber">;
  /** De unde vine blocajul: din datele locației sau dintr-o cerere. */
  source: "seed" | "request";
  requestId?: string;
  note?: string;
};

/** Pașii prin care trece o cerere. Ordinea e cea din pâlnie. */
export const REQUEST_STATUSES = [
  "noua",
  "contactat",
  "vizita",
  "degustare",
  "confirmat",
  "pierdut",
] as const;

export type RequestStatus = (typeof REQUEST_STATUSES)[number];

/** Persoana care trimite cererea. */
export type Client = {
  name: string;
  phone: string;
  email: string;
};

/** Cererea propriu-zisă. */
export type BookingRequest = {
  id: string;
  createdAt: string;
  status: RequestStatus;
  client: Client;
  /** Tipul de eveniment, din configurare (`eventTypes`). */
  eventType: string;
  date: IsoDate;
  alternativeDate?: IsoDate;
  guests: number;
  resourceId: string;
  /** Id-uri din `services` (configurare). */
  services: string[];
  /** Id de interval din `budgetRanges`, opțional. */
  budget?: string;
  message?: string;
  /** Acordul GDPR, cu momentul în care a fost dat. */
  consentAt: string;
};

/** Ce vede calendarul pentru o zi. */
export type DayAvailability = {
  date: IsoDate;
  state: DayState;
  /** True pentru zilele din trecut, care nu se pot alege. */
  past: boolean;
};

/**
 * Depozitul de date. Implementarea locală scrie într-un fișier JSON;
 * pentru producție se poate pune Supabase în spatele aceleiași interfețe,
 * fără să se schimbe nimic în componente sau în acțiuni.
 */
export interface BookingStore {
  listHolds(): Promise<Hold[]>;
  listRequests(): Promise<BookingRequest[]>;
  createRequest(input: Omit<BookingRequest, "id" | "createdAt" | "status">): Promise<BookingRequest>;
}
