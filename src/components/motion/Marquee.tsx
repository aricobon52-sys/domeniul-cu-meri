/**
 * Bandă lentă cu tipurile de evenimente, în serif italic.
 * Două piste identice, una după alta, ca bucla să fie continuă.
 * Separatorul e un punct simplu, nu floarea completă: banda apare de două ori
 * în pagină, iar floarea ar fi adăugat câteva sute de noduri în DOM degeaba.
 */
function Track({ items }: { items: readonly string[] }) {
  const run = [...items, ...items];
  return (
    <div className="marquee__track flex shrink-0 items-center gap-10 pr-10">
      {run.map((t, i) => (
        <span key={i} className="flex shrink-0 items-center gap-10">
          <span className="font-serif text-[clamp(1.75rem,4vw,3.25rem)] italic leading-none">{t}</span>
          <span aria-hidden className="size-1.5 shrink-0 rounded-full bg-current opacity-50" />
        </span>
      ))}
    </div>
  );
}

export function Marquee({ items, tone = "dark" }: { items: readonly string[]; tone?: "dark" | "light" }) {
  const color = tone === "dark" ? "text-ink/85" : "text-cream/85";
  return (
    <div className={`marquee relative flex overflow-hidden border-y border-current/10 py-7 ${color}`} aria-hidden>
      <Track items={items} />
      <Track items={items} />
    </div>
  );
}
