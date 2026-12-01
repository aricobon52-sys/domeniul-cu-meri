import { connection } from "next/server";
import { redirect } from "next/navigation";
import type { Metadata } from "next";
import { BlossomMark } from "@/components/brand/BlossomMark";
import { LoginForm } from "@/components/admin/LoginForm";
import { isAdmin, adminPasswordSet } from "@/lib/admin/auth";
import { site } from "@/config/site";

export const metadata: Metadata = { title: "Panou" };

/**
 * Panoul nu are shell static de arătat: totul ține de sesiune și de starea
 * de acum, deci pagina se randează la cerere, nu se prerandează.
 */
export const instant = false;

export default async function LoginPage() {
  // Depinde de cookie și de mediul serverului, deci nu se prerandează.
  await connection();
  if (await isAdmin()) redirect("/admin");
  const configurat = adminPasswordSet();

  return (
    <main className="grid min-h-svh place-items-center bg-cream px-5 py-16">
      <div className="w-full max-w-sm">
        <div className="flex items-center gap-3">
          <BlossomMark className="size-9" />
          <div>
            <p className="font-serif text-xl text-ink">{site.name}</p>
            <p className="text-xs uppercase tracking-[0.2em] text-ink-soft">Panou de administrare</p>
          </div>
        </div>

        {configurat ? (
          <LoginForm />
        ) : (
          <p className="mt-8 rounded-xl border border-gold-500/40 bg-gold-200/40 px-4 py-4 text-sm text-ink">
            Panoul nu are parolă setată. Copiați <code className="font-mono">.env.example</code> în{" "}
            <code className="font-mono">.env.local</code>, puneți o valoare la{" "}
            <code className="font-mono">ADMIN_PASSWORD</code> și reporniți serverul.
          </p>
        )}
      </div>
    </main>
  );
}
