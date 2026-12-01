import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";
import { cn } from "@/lib/cn";

type Variant = "primary" | "gold" | "ghost" | "ghost-light" | "link";

const base =
  "group relative inline-flex items-center justify-center gap-3 overflow-hidden rounded-full font-sans text-[0.8125rem] font-semibold uppercase tracking-[0.18em] transition-colors duration-500 ease-[var(--ease-silk)]";

const variants: Record<Variant, string> = {
  primary: "h-14 px-8 bg-cherry-500 text-paper hover:bg-cherry-700",
  gold: "h-14 px-8 bg-gold-400 text-night hover:bg-gold-200",
  ghost: "h-14 px-8 border border-ink/25 text-ink hover:border-ink",
  "ghost-light": "h-14 px-8 border border-paper/40 text-paper hover:border-paper backdrop-blur-sm",
  link: "h-auto rounded-none px-0 text-cherry-500",
};

type Props = {
  variant?: Variant;
  children: ReactNode;
  className?: string;
} & ({ href: string } & Omit<ComponentProps<typeof Link>, "href" | "className">
  | ({ href?: undefined } & ComponentProps<"button">));

/** Buton cu „luciu” care trece peste el la hover (ca lumina pe sticla Oranjeriei). */
export function Button({ variant = "primary", className, children, ...rest }: Props) {
  const inner = (
    <>
      {variant !== "link" && (
        <span
          aria-hidden
          className="absolute inset-y-0 -left-1/2 w-1/3 -skew-x-12 bg-gradient-to-r from-transparent via-white/25 to-transparent transition-transform duration-[900ms] ease-[var(--ease-silk)] group-hover:translate-x-[450%]"
        />
      )}
      <span className="relative">{children}</span>
      {variant === "link" && (
        <span
          aria-hidden
          className="absolute -bottom-1 left-0 h-px w-full origin-right scale-x-0 bg-current transition-transform duration-500 ease-[var(--ease-silk)] group-hover:origin-left group-hover:scale-x-100"
        />
      )}
    </>
  );

  if ("href" in rest && rest.href) {
    const { href, ...linkProps } = rest;
    return (
      <Link href={href} className={cn(base, variants[variant], className)} {...linkProps}>
        {inner}
      </Link>
    );
  }
  return (
    <button className={cn(base, variants[variant], className)} {...(rest as ComponentProps<"button">)}>
      {inner}
    </button>
  );
}
