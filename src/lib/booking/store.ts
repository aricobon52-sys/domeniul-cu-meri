import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { randomUUID } from "node:crypto";
import type {
  BookingRequest, BookingStore, Hold, IsoDate, ManualHold, RequestStatus,
} from "./types";
import { booking, seedHolds } from "@/config/booking";

/**
 * Depozit local, pentru demo: datele se scriu într-un fișier JSON sub `.data/`.
 *
 * Dacă sistemul de fișiere nu e scriptibil (de exemplu pe un hosting
 * serverless), cade elegant pe memorie: demo-ul funcționează în continuare
 * în aceeași sesiune, doar că datele nu supraviețuiesc unei reporniri.
 *
 * Pentru producție se scrie un alt obiect care respectă `BookingStore`
 * (Supabase, Postgres, orice) și se schimbă doar linia de export de jos.
 */

const FILE = path.join(process.cwd(), ".data", "db.json");

type Db = { requests: BookingRequest[]; manualHolds: ManualHold[] };

let memory: Db | null = null;
let fileWritable = true;

async function read(): Promise<Db> {
  if (memory) return memory;
  try {
    memory = JSON.parse(await readFile(FILE, "utf8")) as Db;
    memory.requests ??= [];
    memory.manualHolds ??= [];
  } catch {
    memory = { requests: [], manualHolds: [] };
  }
  return memory;
}

async function write(db: Db) {
  memory = db;
  if (!fileWritable) return;
  try {
    await mkdir(path.dirname(FILE), { recursive: true });
    await writeFile(FILE, JSON.stringify(db, null, 2), "utf8");
  } catch {
    // Hosting fără scriere pe disc: rămânem pe memorie și nu mai încercăm.
    fileWritable = false;
  }
}

export const localStore: BookingStore = {
  async listRequests() {
    const db = await read();
    return [...db.requests].sort((a, b) => b.createdAt.localeCompare(a.createdAt));
  },

  async getRequest(id) {
    const db = await read();
    return db.requests.find((r) => r.id === id) ?? null;
  },

  /**
   * Zilele blocate, rezolvate: o zi apare o singură dată.
   * Ordinea de prioritate e seed → cereri → blocaje manuale, deci proprietarul
   * are ultimul cuvânt și poate elibera inclusiv o zi din datele de pornire.
   */
  async listHolds() {
    const db = await read();
    const byDate = new Map<IsoDate, Hold>();

    for (const h of seedHolds) byDate.set(h.date, h);

    for (const r of db.requests) {
      if (r.status === "pierdut") continue;
      byDate.set(r.date, {
        date: r.date,
        resourceId: booking.availabilityResourceId,
        state: r.status === "confirmat" ? "ocupat" : "optiune",
        source: "request",
        requestId: r.id,
      });
    }

    for (const m of db.manualHolds) {
      if (m.state === null) byDate.delete(m.date);
      else {
        byDate.set(m.date, {
          date: m.date,
          resourceId: m.resourceId,
          state: m.state,
          source: "manual",
          note: m.note,
        });
      }
    }

    return [...byDate.values()];
  },

  async createRequest(input) {
    const db = await read();
    const now = new Date().toISOString();
    const row: BookingRequest = {
      ...input,
      id: randomUUID(),
      createdAt: now,
      status: "noua",
      notes: [],
      history: [{ at: now, from: null, to: "noua" }],
    };
    await write({ ...db, requests: [...db.requests, row] });
    return row;
  },

  async setStatus(id, status: RequestStatus) {
    const db = await read();
    const row = db.requests.find((r) => r.id === id);
    if (!row) return null;
    if (row.status === status) return row;
    const updated: BookingRequest = {
      ...row,
      status,
      history: [...row.history, { at: new Date().toISOString(), from: row.status, to: status }],
    };
    await write({ ...db, requests: db.requests.map((r) => (r.id === id ? updated : r)) });
    return updated;
  },

  async addNote(id, text) {
    const db = await read();
    const row = db.requests.find((r) => r.id === id);
    if (!row) return null;
    const updated: BookingRequest = {
      ...row,
      notes: [...row.notes, { id: randomUUID(), at: new Date().toISOString(), text }],
    };
    await write({ ...db, requests: db.requests.map((r) => (r.id === id ? updated : r)) });
    return updated;
  },

  async listManualHolds() {
    const db = await read();
    return [...db.manualHolds];
  },

  async setManualHold(date, state, note) {
    const db = await read();
    const rest = db.manualHolds.filter((m) => m.date !== date);
    const next: ManualHold = {
      date,
      resourceId: booking.availabilityResourceId,
      state,
      note,
      updatedAt: new Date().toISOString(),
    };
    await write({ ...db, manualHolds: [...rest, next] });
  },
};

export const store: BookingStore = localStore;
