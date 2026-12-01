import { Eyebrow } from "@/components/ui/Typography";
import { site } from "@/config/site";

/** Întrebări frecvente — <details> nativ, deci merge și fără JavaScript. */
export function Faq() {
  return (
    <section id="faq" data-tone="light" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-[90rem] px-5 sm:px-8">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-4">
            <Eyebrow className="text-gold-400">Întrebări frecvente</Eyebrow>
            <h2 className="mt-6 max-w-[16ch] font-serif text-[clamp(2rem,4.5vw,3.5rem)] leading-[1.05]">
              Ce ne întreabă cel mai des
            </h2>
          </div>

          <div className="lg:col-span-8">
            <ul>
              {site.faq.map((f) => (
                <li key={f.q}>
                  <details className="group border-b border-cream/15">
                    <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-6 text-left [&::-webkit-details-marker]:hidden">
                      <span className="font-serif text-xl text-cream sm:text-2xl">{f.q}</span>
                      <span
                        aria-hidden
                        className="grid size-9 shrink-0 place-items-center rounded-full border border-cream/25 transition-transform duration-500 ease-[var(--ease-silk)] group-open:rotate-45"
                      >
                        <svg viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth={1.6}>
                          <path d="M12 5v14M5 12h14" strokeLinecap="round" />
                        </svg>
                      </span>
                    </summary>
                    <p className="max-w-[62ch] pb-7 text-cream/75">{f.a}</p>
                  </details>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
