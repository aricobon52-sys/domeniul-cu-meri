import type { SVGProps } from "react";

const PETAL = "M0 -3 C -10 -9 -13 -24 0 -31 C 13 -24 10 -9 0 -3Z";

/** Rotunjit, ca serverul și clientul să serializeze identic (altfel React semnalează nepotrivire la hidratare). */
const round = (n: number) => Math.round(n * 1000) / 1000;

type Props = SVGProps<SVGSVGElement> & {
  /** „fill”: floare plină; „line”: doar contur (separatoare, loader) */
  variant?: "fill" | "line";
};

/** Floarea de măr — motivul grafic al brandului. */
export function BlossomMark({ variant = "fill", ...props }: Props) {
  const line = variant === "line";
  return (
    <svg viewBox="-36 -36 72 72" aria-hidden {...props}>
      <g>
        {[0, 72, 144, 216, 288].map((a) => (
          <path
            key={a}
            d={PETAL}
            transform={`rotate(${a})`}
            pathLength={1}
            fill={line ? "none" : "var(--color-blossom)"}
            stroke={line ? "currentColor" : "var(--color-cherry-300)"}
            strokeWidth={line ? 1.4 : 0.8}
            strokeOpacity={line ? 1 : 0.55}
            className="blossom-petal"
          />
        ))}
      </g>
      {[0, 40, 80, 120, 160, 200, 240, 280, 320].map((a) => (
        <circle
          key={a}
          cx={round(Math.sin((a * Math.PI) / 180) * 7)}
          cy={round(-Math.cos((a * Math.PI) / 180) * 7)}
          r={1.3}
          fill="var(--color-gold-500)"
          className="blossom-stamen"
        />
      ))}
      <circle r={3.6} fill="var(--color-gold-400)" className="blossom-core" />
    </svg>
  );
}

/** Mărul — pentru favicon, footer și accente. */
export function AppleMark(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 64 64" aria-hidden fill="none" stroke="currentColor" strokeWidth={1.4} {...props}>
      <path d="M32 20c-4-4-14-5-18 3-5 10 0 27 9 30 4 1 6-1 9-1s5 2 9 1c9-3 14-20 9-30-4-8-14-7-18-3Z" />
      <path d="M32 20c0-5 1-9 4-12" strokeLinecap="round" />
      <path d="M35 13c4-4 10-4 12-2-3 4-8 5-12 2Z" fill="currentColor" fillOpacity={0.15} />
    </svg>
  );
}
