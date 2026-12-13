import type { BookingRequest } from "@/lib/booking/types";

export type Stats = {
  total: number;
  noi: number;
  confirmate: number;
  pierdute: number;
  /** Confirmate din cele închise (confirmate + pierdute), în procente. */
  conversie: number | null;
  /** Câte cereri au sosit, pe ultimele luni. */
  peLuna: { key: string; count: number }[];
  /** Pentru ce luni se cer date, oricând ar fi sosit cererea. */
  luniCerute: { key: string; count: number }[];
};

const monthKey = (iso: string) => iso.slice(0, 7);

export function computeStats(requests: BookingRequest[], months = 6): Stats {
  const confirmate = requests.filter((r) => r.status === "confirmat").length;
  const pierdute = requests.filter((r) => r.status === "pierdut").length;
  const inchise = confirmate + pierdute;

  const sosite = new Map<string, number>();
  const now = new Date();
  for (let i = months - 1; i >= 0; i--) {
    const d = new Date(now.getFullYear(), now.getMonth() - i, 1);
    sosite.set(`${d.getFullYear()}-${`${d.getMonth() + 1}`.padStart(2, "0")}`, 0);
  }
  for (const r of requests) {
    const k = monthKey(r.createdAt);
    if (sosite.has(k)) sosite.set(k, (sosite.get(k) ?? 0) + 1);
  }

  const cerute = new Map<string, number>();
  for (const r of requests) {
    const k = monthKey(r.date);
    cerute.set(k, (cerute.get(k) ?? 0) + 1);
  }

  return {
    total: requests.length,
    noi: requests.filter((r) => r.status === "noua").length,
    confirmate,
    pierdute,
    conversie: inchise ? Math.round((confirmate / inchise) * 100) : null,
    peLuna: [...sosite.entries()].map(([key, count]) => ({ key, count })),
    luniCerute: [...cerute.entries()]
      .map(([key, count]) => ({ key, count }))
      .sort((a, b) => b.count - a.count || a.key.localeCompare(b.key))
      .slice(0, 5),
  };
}
