import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { randomUUID } from "node:crypto";
import type { BookingRequest, BookingStore, Hold } from "./types";
import { booking, seedHolds } from "@/config/booking";

/**
 * Depozit local, pentru demo: cererile se scriu într-un fișier JSON sub `.data/`.
 *
 * Dacă sistemul de fișiere nu e scriptibil (de exemplu pe un hosting
 * serverless), cade elegant pe memorie: demo-ul funcționează în continuare
 * în aceeași sesiune, doar că datele nu supraviețuiesc unei reporniri.
 *
 * Pentru producție se scrie un alt obiect care respectă `BookingStore`
 * (Supabase, Postgres, orice) și se schimbă doar linia de export de jos.
 */

const FILE = path.join(process.cwd(), ".data", "requests.json");

let memory: BookingRequest[] | null = null;
let fileWritable = true;

async function readAll(): Promise<BookingRequest[]> {
  if (memory) return memory;
  try {
    const raw = await readFile(FILE, "utf8");
    memory = JSON.parse(raw) as BookingRequest[];
  } catch {
    memory = [];
  }
  return memory;
}

async function persist(rows: BookingRequest[]) {
  memory = rows;
  if (!fileWritable) return;
  try {
    await mkdir(path.dirname(FILE), { recursive: true });
    await writeFile(FILE, JSON.stringify(rows, null, 2), "utf8");
  } catch {
    // Hosting fără scriere pe disc: rămânem pe memorie și nu mai încercăm.
    fileWritable = false;
  }
}

export const localStore: BookingStore = {
  async listRequests() {
    return [...(await readAll())];
  },

  async listHolds() {
    const requests = await readAll();
    /** Fiecare cerere ține data dorită ca opțiune, până o confirmă locația. */
    const fromRequests: Hold[] = requests
      .filter((r) => r.status !== "pierdut")
      .map((r) => ({
        date: r.date,
        resourceId: booking.availabilityResourceId,
        state: r.status === "confirmat" ? "ocupat" : "optiune",
        source: "request",
        requestId: r.id,
      }));
    return [...seedHolds, ...fromRequests];
  },

  async createRequest(input) {
    const rows = await readAll();
    const row: BookingRequest = {
      ...input,
      id: randomUUID(),
      createdAt: new Date().toISOString(),
      status: "noua",
    };
    await persist([...rows, row]);
    return row;
  },
};

export const store: BookingStore = localStore;
