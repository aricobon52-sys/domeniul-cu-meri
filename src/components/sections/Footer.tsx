import { AppleMark } from "@/components/brand/BlossomMark";
import { site } from "@/config/site";

const AN = new Date().getFullYear();

const SOCIAL = [
  { href: site.social.facebook, label: "Facebook" },
  { href: site.social.instagram, label: "Instagram" },
  { href: site.social.tiktok, label: "TikTok" },
];

export function Footer() {
  return (
    <footer data-tone="light" className="evening-tail relative overflow-hidden pt-20 sm:pt-28">
      <div className="mx-auto max-w-[90rem] px-5 sm:px-8">
        <div className="flex flex-col gap-10 border-b border-cream/12 pb-14 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="max-w-[34ch] font-serif text-2xl italic text-cream/80 sm:text-3xl">
              {site.cta.title}
            </p>
            <p className="mt-4 max-w-[42ch] text-cream/60">{site.cta.text}</p>
          </div>

          <ul className="flex flex-wrap gap-x-7 gap-y-3">
            {SOCIAL.map((s) => (
              <li key={s.label}>
                <a
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group relative text-sm font-semibold uppercase tracking-[0.18em] text-cream/75 transition-colors hover:text-cream"
                >
                  {s.label}
                  <span className="absolute -bottom-1 left-0 h-px w-full origin-right scale-x-0 bg-current transition-transform duration-500 ease-[var(--ease-silk)] group-hover:origin-left group-hover:scale-x-100" />
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="flex items-center justify-between gap-6 py-10 text-xs uppercase tracking-[0.2em] text-cream/45">
          <p>© {AN} {site.name}</p>
          <p>{site.location.area}</p>
        </div>
      </div>

      {/* Numele foarte mare, cu mărul desenat cu linie fină */}
      <div className="relative flex items-end justify-center gap-[2vw] px-4 pb-[clamp(1rem,3vw,3rem)]">
        <AppleMark className="mb-[1.5vw] size-[clamp(2.5rem,6vw,7rem)] shrink-0 text-gold-400/70" />
        <p
          aria-hidden
          className="select-none whitespace-nowrap font-serif text-[clamp(3rem,13.5vw,17rem)] leading-[0.78] text-cream/12"
        >
          Domeniul cu Meri
        </p>
      </div>
    </footer>
  );
}
