/**
 * Ilustrație originală: Oranjeria la căderea serii — arcade de sticlă luminate
 * cald, ghirlande de lumini, livada în siluetă. Ține locul fotografiilor până
 * primim pozele locației și funcționează fără nicio imagine externă.
 */
export function OrangeryArt({ className }: { className?: string }) {
  const arches = [0, 1, 2, 3, 4];
  const W = 1600, H = 900, archW = 190, gap = 26, x0 = (W - (archW * 5 + gap * 4)) / 2, base = 760, top = 330;

  return (
    <svg viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="xMidYMid slice" className={className} aria-hidden>
      <defs>
        <linearGradient id="oa-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#2b2433" />
          <stop offset="0.45" stopColor="#6b3f4b" />
          <stop offset="0.8" stopColor="#c97c62" />
          <stop offset="1" stopColor="#e9b37f" />
        </linearGradient>
        <radialGradient id="oa-glow" cx="0.5" cy="0.75" r="0.7">
          <stop offset="0" stopColor="#ffe3a6" />
          <stop offset="0.5" stopColor="#f0b866" />
          <stop offset="1" stopColor="#a8643b" />
        </radialGradient>
        <radialGradient id="oa-halo" cx="0.5" cy="0.62" r="0.5">
          <stop offset="0" stopColor="#ffd998" stopOpacity="0.55" />
          <stop offset="1" stopColor="#ffd998" stopOpacity="0" />
        </radialGradient>
        <filter id="oa-blur"><feGaussianBlur stdDeviation="6" /></filter>
      </defs>

      <rect width={W} height={H} fill="url(#oa-sky)" />
      <circle cx="1240" cy="560" r="70" fill="#ffd9a0" opacity="0.5" filter="url(#oa-blur)" />
      <ellipse cx={W / 2} cy="560" rx="720" ry="360" fill="url(#oa-halo)" />

      {/* Livada în siluetă */}
      <g fill="#1f2420">
        {Array.from({ length: 16 }, (_, i) => {
          const cx = i * 110 - 20 + (i % 2) * 30;
          const r = 70 + ((i * 37) % 40);
          const cy = 700 - ((i * 53) % 60);
          return (
            <g key={i}>
              <rect x={cx - 5} y={cy} width="10" height={H - cy} />
              <circle cx={cx} cy={cy - r * 0.4} r={r} />
              <circle cx={cx - r * 0.6} cy={cy - r * 0.1} r={r * 0.7} />
              <circle cx={cx + r * 0.6} cy={cy - r * 0.15} r={r * 0.75} />
            </g>
          );
        })}
      </g>

      {/* Clădirea */}
      <rect x={x0 - 40} y={top + 40} width={archW * 5 + gap * 4 + 80} height={base - top - 40} fill="#2a2a26" />
      <path d={`M${x0 - 60} ${top + 44} L${W / 2} ${top - 90} L${x0 + archW * 5 + gap * 4 + 60} ${top + 44} Z`} fill="#3a3a33" />
      <path d={`M${x0 - 30} ${top + 36} L${W / 2} ${top - 70} L${x0 + archW * 5 + gap * 4 + 30} ${top + 36} Z`} fill="url(#oa-glow)" opacity="0.75" />

      {arches.map((i) => {
        const x = x0 + i * (archW + gap);
        const r = archW / 2;
        const d = `M${x} ${base} V${top + r + 40} A${r} ${r} 0 0 1 ${x + archW} ${top + r + 40} V${base} Z`;
        return (
          <g key={i}>
            <path d={d} fill="url(#oa-glow)" />
            {/* rame */}
            <g stroke="#2a2a26" strokeWidth="6" fill="none">
              <path d={d} strokeWidth="10" />
              <line x1={x + r} y1={top + 40} x2={x + r} y2={base} />
              <line x1={x} y1={top + r + 140} x2={x + archW} y2={top + r + 140} />
              <line x1={x} y1={top + r + 270} x2={x + archW} y2={top + r + 270} />
            </g>
            {/* candelabru */}
            <g opacity="0.9">
              <line x1={x + r} y1={top + 70} x2={x + r} y2={top + 150} stroke="#5a4426" strokeWidth="2" />
              <circle cx={x + r} cy={top + 165} r="16" fill="#fff6dc" filter="url(#oa-blur)" />
              <circle cx={x + r} cy={top + 165} r="5" fill="#fff" />
            </g>
          </g>
        );
      })}

      {/* Ghirlandă de lumini */}
      {[0, 1].map((row) => (
        <g key={row}>
          <path
            d={`M0 ${250 + row * 70} Q ${W / 4} ${330 + row * 60} ${W / 2} ${260 + row * 70} T ${W} ${250 + row * 70}`}
            stroke="#1f1b1a" strokeWidth="1.5" fill="none" opacity="0.7"
          />
          {Array.from({ length: 26 }, (_, i) => {
            const t = i / 25;
            const x = t * W;
            const y = 250 + row * 70 + Math.sin(t * Math.PI * 2) * 38 * (row ? 0.8 : 1) + 22;
            return (
              <g key={i}>
                <circle cx={x} cy={y} r="9" fill="#ffd27a" opacity="0.45" filter="url(#oa-blur)" />
                <circle cx={x} cy={y} r="2.6" fill="#fff4d6" />
              </g>
            );
          })}
        </g>
      ))}

      <rect y={base} width={W} height={H - base} fill="#1b1f1b" />
      <ellipse cx={W / 2} cy={base + 10} rx="620" ry="40" fill="#f0b866" opacity="0.18" filter="url(#oa-blur)" />
    </svg>
  );
}
