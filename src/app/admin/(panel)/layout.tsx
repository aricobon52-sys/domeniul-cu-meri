import Link from "next/link";
import { redirect } from "next/navigation";
import type { Metadata } from "next";
import { BlossomMark } from "@/components/brand/BlossomMark";
import { logoutAction } from "@/lib/admin/actions";
import { isAdmin } from "@/lib/admin/auth";
import { site } from "@/config/site";

export const metadata: Metadata = { title: "Panou" };

const LINKS = [
  { href: "/admin", label: "Privire de ansamblu" },
  { href: "/admin/cereri", label: "Cereri" },
  { href: "/admin/calendar", label: "Calendar" },
];

export default async function PanelLayout({ children }: LayoutProps<"/admin">) {
  // Fiecare pagină a panoului trece pe aici; acțiunile își verifică accesul separat.
  if (!(await isAdmin())) redirect("/admin/login");

  return (
    <div className="min-h-svh bg-cream">
      <header className="border-b border-ink/10 bg-paper">
        <div className="mx-auto flex max-w-[80rem] flex-col gap-3 px-5 py-4 sm:flex-row sm:items-center sm:justify-between sm:gap-4 sm:px-8">
          <Link href="/admin" className="flex items-center gap-3">
            <BlossomMark className="size-7" />
            <span className="font-serif text-lg text-ink">{site.name}</span>
            <span className="rounded-full border border-ink/15 px-2.5 py-0.5 text-[0.625rem] uppercase tracking-[0.18em] text-ink-soft">
              Panou
            </span>
          </Link>

          {/* Pe telefon bara de navigare se derulează lateral, ca să nu se rupă */}
          <nav
            aria-label="Secțiunile panoului"
            className="-mx-1 flex items-center gap-1 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            {LINKS.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                className="shrink-0 whitespace-nowrap rounded-full px-4 py-2 text-sm text-ink-soft transition-colors hover:bg-linen hover:text-ink"
              >
                {l.label}
              </Link>
            ))}
            <Link href="/" className="shrink-0 whitespace-nowrap rounded-full px-4 py-2 text-sm text-ink-soft transition-colors hover:bg-linen hover:text-ink">
              Vezi site-ul
            </Link>
            <form action={logoutAction} className="shrink-0">
              <button type="submit" className="whitespace-nowrap rounded-full px-4 py-2 text-sm text-ink-soft transition-colors hover:bg-linen hover:text-ink">
                Ieși
              </button>
            </form>
          </nav>
        </div>
      </header>

      <main className="mx-auto max-w-[80rem] px-5 py-10 sm:px-8 sm:py-14">{children}</main>
    </div>
  );
}
