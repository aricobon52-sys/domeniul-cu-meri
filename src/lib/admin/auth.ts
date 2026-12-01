import { createHash, timingSafeEqual } from "node:crypto";
import { cookies } from "next/headers";

/**
 * Acces la panou printr-o singură parolă, ținută în `ADMIN_PASSWORD`.
 *
 * E destul pentru un demo cu un singur utilizator. Când locația va avea mai
 * mulți oameni, se înlocuiește cu autentificare adevărată (Supabase Auth sau
 * altceva) — paginile cer doar `requireAdmin()`, deci se schimbă un singur loc.
 */

const COOKIE = "dcm_admin";

export function adminPasswordSet() {
  return Boolean(process.env.ADMIN_PASSWORD);
}

function tokenFor(password: string) {
  return createHash("sha256").update(`dcm:${password}`).digest("hex");
}

function sameToken(a: string, b: string) {
  const bufA = Buffer.from(a, "utf8");
  const bufB = Buffer.from(b, "utf8");
  if (bufA.length !== bufB.length) return false;
  return timingSafeEqual(bufA, bufB);
}

export async function isAdmin() {
  const password = process.env.ADMIN_PASSWORD;
  if (!password) return false;
  const jar = await cookies();
  const got = jar.get(COOKIE)?.value;
  return Boolean(got && sameToken(got, tokenFor(password)));
}

/** Întoarce true dacă parola e bună și pune cookie-ul de sesiune. */
export async function signIn(password: string) {
  const expected = process.env.ADMIN_PASSWORD;
  if (!expected || !password || !sameToken(password, expected)) return false;
  const jar = await cookies();
  jar.set(COOKIE, tokenFor(expected), {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 60 * 60 * 12,
  });
  return true;
}

export async function signOut() {
  const jar = await cookies();
  jar.delete(COOKIE);
}
