import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

export function Eyebrow({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <p className={cn("flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.32em] text-gold-700", className)}>
      <span aria-hidden className="h-px w-8 bg-current" />
      {children}
    </p>
  );
}

export function Badge({
  children,
  tone = "gold",
}: {
  children: ReactNode;
  /** „-seara”: variantele pentru fundalul închis, unde tonurile de zi n-au contrast */
  tone?: "gold" | "sage" | "cherry" | "gold-seara";
}) {
  const tones = {
    gold: "border-gold-500/40 bg-gold-200/40 text-gold-700",
    "gold-seara": "border-gold-400/45 bg-gold-400/15 text-gold-200",
    sage: "border-sage-500/40 bg-sage-100 text-sage-700",
    cherry: "border-cherry-300/50 bg-blossom/60 text-cherry-700",
  };
  return (
    <span className={cn("inline-flex items-center gap-2 rounded-full border px-3.5 py-1 text-[0.6875rem] font-semibold uppercase tracking-[0.2em]", tones[tone])}>
      <span aria-hidden className="size-1.5 rounded-full bg-current" />
      {children}
    </span>
  );
}
