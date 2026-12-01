import { BlossomMark } from "./BlossomMark";
import { cn } from "@/lib/cn";

/** Separator: linie fină — floare — linie fină. */
export function BlossomDivider({ className, tone = "dark" }: { className?: string; tone?: "dark" | "light" }) {
  const line = tone === "dark" ? "from-transparent to-gold-500/60" : "from-transparent to-gold-200/50";
  return (
    <div className={cn("flex items-center justify-center gap-5", className)} aria-hidden>
      <span className={cn("h-px w-24 bg-gradient-to-r sm:w-40", line)} />
      <BlossomMark className="size-7 shrink-0" />
      <span className={cn("h-px w-24 bg-gradient-to-l sm:w-40", line)} />
    </div>
  );
}
