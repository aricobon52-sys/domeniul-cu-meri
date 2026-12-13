"use client";

import { useEffect, useRef } from "react";

/**
 * Petale de flori de măr care cad pe 3 planuri de adâncime.
 * - planul îndepărtat: mici, lente, transparente
 * - planul din față: mari, ușor estompate (ca o fotografie cu adâncime de câmp)
 * Sprite-urile se desenează o singură dată (blur inclus), apoi doar se copiază.
 * Se oprește când nu e pe ecran și nu rulează deloc la prefers-reduced-motion.
 */

type Layer = { scale: number; speed: number; alpha: number; blur: number; share: number };
const LAYERS: Layer[] = [
  { scale: 0.45, speed: 0.35, alpha: 0.55, blur: 0, share: 0.5 },
  { scale: 0.8, speed: 0.6, alpha: 0.85, blur: 0, share: 0.35 },
  { scale: 1.5, speed: 1.0, alpha: 0.9, blur: 3, share: 0.15 },
];

type Petal = {
  x: number; y: number; layer: number;
  rot: number; vr: number; sway: number; phase: number; flip: number; vy: number;
};

function makeSprite(layer: Layer, dpr: number, hue: number) {
  const size = Math.ceil(34 * layer.scale * dpr) + layer.blur * 6 * dpr;
  const c = document.createElement("canvas");
  c.width = c.height = size;
  const ctx = c.getContext("2d")!;
  ctx.translate(size / 2, size / 2);
  ctx.scale(layer.scale * dpr, layer.scale * dpr);
  if (layer.blur) ctx.filter = `blur(${layer.blur}px)`;
  const g = ctx.createLinearGradient(0, -14, 0, 14);
  g.addColorStop(0, `hsla(${hue}, 70%, 97%, 1)`);
  g.addColorStop(0.65, `hsla(${hue}, 65%, 88%, 1)`);
  g.addColorStop(1, `hsla(${hue - 4}, 55%, 76%, 1)`);
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.moveTo(0, 13);
  ctx.bezierCurveTo(-11, 6, -12, -9, -2, -14);
  ctx.quadraticCurveTo(0, -11, 2, -14);
  ctx.bezierCurveTo(12, -9, 11, 6, 0, 13);
  ctx.fill();
  return c;
}

export function FallingPetals({ density = 1, className }: { density?: number; className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = canvas.getContext("2d")!;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const sprites = LAYERS.map((l) => [makeSprite(l, dpr, 350), makeSprite(l, dpr, 8)]);
    let w = 0, h = 0, petals: Petal[] = [], raf = 0, visible = true, last = performance.now();

    const spawn = (p: Partial<Petal> = {}): Petal => {
      const r = Math.random();
      const layer = r < LAYERS[0].share ? 0 : r < LAYERS[0].share + LAYERS[1].share ? 1 : 2;
      return {
        x: Math.random() * w, y: -40 - Math.random() * h * 0.2, layer,
        rot: Math.random() * Math.PI * 2, vr: (Math.random() - 0.5) * 0.02,
        sway: 18 + Math.random() * 30, phase: Math.random() * Math.PI * 2,
        flip: Math.random() * Math.PI * 2, vy: 0.5 + Math.random() * 0.6, ...p,
      };
    };

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      w = rect.width; h = rect.height;
      canvas.width = w * dpr; canvas.height = h * dpr;
      const mobile = w < 640;
      const count = Math.round(Math.min(mobile ? 18 : 42, (w * h) / 26000) * density);
      petals = Array.from({ length: count }, () => spawn({ y: Math.random() * h }));
    };

    const frame = (now: number) => {
      const dt = Math.min((now - last) / 16.67, 3);
      last = now;
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      for (const p of petals) {
        const L = LAYERS[p.layer];
        p.phase += 0.012 * dt;
        p.flip += 0.03 * dt;
        p.rot += p.vr * dt;
        p.y += p.vy * L.speed * dt * 1.3;
        const x = p.x + Math.sin(p.phase) * p.sway * L.scale;
        if (p.y > h + 40) Object.assign(p, spawn());
        const sprite = sprites[p.layer][p.flip % 2 > 1 ? 1 : 0];
        ctx.save();
        ctx.globalAlpha = L.alpha;
        ctx.translate(x * dpr, p.y * dpr);
        ctx.rotate(p.rot + Math.sin(p.phase) * 0.6);
        ctx.scale(1, 0.35 + Math.abs(Math.cos(p.flip)) * 0.65); // „se întoarce” în aer
        ctx.drawImage(sprite, -sprite.width / 2, -sprite.height / 2);
        ctx.restore();
      }
      if (visible) raf = requestAnimationFrame(frame);
    };

    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      cancelAnimationFrame(raf);
      if (visible) { last = performance.now(); raf = requestAnimationFrame(frame); }
    });

    const ro = new ResizeObserver(resize);

    // Pornim abia după încărcare: altfel animația concurează cu prima pictare.
    let started = false;
    const start = () => {
      if (started) return;
      started = true;
      resize();
      io.observe(canvas);
      ro.observe(canvas);
    };
    if (document.readyState === "complete") start();
    else window.addEventListener("load", start, { once: true });

    return () => {
      window.removeEventListener("load", start);
      cancelAnimationFrame(raf);
      io.disconnect();
      ro.disconnect();
    };
  }, [density]);

  return <canvas ref={ref} aria-hidden className={className ?? "pointer-events-none absolute inset-0 size-full"} />;
}
