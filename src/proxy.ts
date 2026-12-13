import { NextResponse, type NextRequest } from "next/server";

/**
 * Poarta panoului de administrare.
 *
 * Verificarea din layout venea prea târziu: pagina începe să curgă spre browser
 * înainte ca redirectarea să se aplice, deci scheletul panoului pleca oricum.
 * Aici oprim cererea înainte de orice randare.
 *
 * Nu e singura verificare, și nici cea autoritativă — layout-ul și fiecare
 * acțiune de server verifică din nou, fiindcă acțiunile se pot apela direct.
 */

const COOKIE = "dcm_admin";

async function expectedToken(password: string) {
  const data = new TextEncoder().encode(`dcm:${password}`);
  const digest = await crypto.subtle.digest("SHA-256", data);
  return [...new Uint8Array(digest)].map((b) => b.toString(16).padStart(2, "0")).join("");
}

/** Comparație în timp constant, ca să nu se poată ghici token-ul octet cu octet. */
function sameToken(a: string, b: string) {
  if (a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i++) diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return diff === 0;
}

export async function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  if (pathname === "/admin/login") return NextResponse.next();

  const password = process.env.ADMIN_PASSWORD;
  const got = request.cookies.get(COOKIE)?.value;

  if (password && got && sameToken(got, await expectedToken(password))) {
    return NextResponse.next();
  }

  const url = request.nextUrl.clone();
  url.pathname = "/admin/login";
  url.search = "";
  return NextResponse.redirect(url);
}

export const config = {
  matcher: "/admin/:path*",
};
