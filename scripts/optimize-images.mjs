/**
 * Pipeline de imagini: redimensionează la max 2400px pe latura lungă, scrie .webp
 * și generează blurDataURL pentru fiecare poză. Rulează din nou când primim poze noi.
 *
 *   node scripts/optimize-images.mjs <folder-surse> <folder-iesire> <manifest.json>
 */
import sharp from "sharp";
import { mkdir, writeFile, readdir } from "node:fs/promises";
import path from "node:path";

const [srcDir, outDir, manifestPath] = process.argv.slice(2);
const MAX = 2400;

const MAP = [
  { id: "img-11", name: "exterior-apus-domeniu",       tag: "exterior",  alt: "Domeniul cu Meri la apus, cu aleea de acces și dealurile Vâlcii în fundal" },
  { id: "img-03", name: "oranjeria-interior-zi",       tag: "oranjeria", alt: "Oranjeria ziua: mese imperiale sub acoperișul de sticlă, scaune aurii și verdeață" },
  { id: "img-14", name: "oranjeria-seara-arcade",      tag: "oranjeria", alt: "Oranjeria seara: arcadele luminate și candelabrele deasupra meselor cu decor roșu" },
  { id: "img-07", name: "oranjeria-acoperis-sticla",   tag: "oranjeria", alt: "Acoperișul de sticlă al Oranjeriei cu cer albastru și mese rotunde pregătite" },
  { id: "img-12", name: "nunta-mese-lungi-lumanari",   tag: "nunta",     alt: "Mese lungi cu lumânări și aranjamente roșii, sub arcadele Oranjeriei, seara" },
  { id: "img-15", name: "nunta-cuplu-silueta",         tag: "nunta",     alt: "Siluete de invitați în lumina caldă a Oranjeriei, în timpul petrecerii" },
  { id: "img-08", name: "exterior-artificii-noapte",   tag: "exterior",  alt: "Artificii deasupra domeniului, noaptea, la finalul petrecerii" },
  { id: "img-04", name: "decor-sfesnice-flori-roz",    tag: "decor",     alt: "Sfeșnice înalte de sticlă cu aranjamente florale roz și albe, pe masa de nuntă" },
  { id: "img-06", name: "decor-mese-trandafiri-rosii", tag: "decor",     alt: "Mese rotunde cu față albă și aranjamente de trandafiri roșii, scaune aurii" },
  { id: "img-10", name: "decor-arcada-oglinda-rosu",   tag: "decor",     alt: "Arcadă cu oglindă și aranjament floral roșu cu lumânări, la intrarea în sală" },
  { id: "img-01", name: "meniu-bufet-aperitive",       tag: "meniu",     alt: "Bufet de aperitive cu platouri de brânzeturi, struguri, măsline și grisine" },
  { id: "img-02", name: "meniu-fel-principal",         tag: "meniu",     alt: "Fel principal servit pe farfurie cu bordură aurie: mușchiuleț cu sos și legume" },
  { id: "img-09", name: "meniu-masa-servita",          tag: "meniu",     alt: "Masă servită cu antreuri, pahare de cristal și aranjament floral roșu" },
  { id: "img-13", name: "botez-candy-bar",             tag: "botez",     alt: "Candy bar cu turn de macarons, prăjituri și decor în tonuri de roz" },
];

const files = await readdir(srcDir);

/**
 * Preferă varianta mărită (`<id>.up.<ext>`), dacă există — pozele mici de pe Wix
 * au fost trecute prin upscale Higgsfield. Altfel folosește originalul.
 */
const resolve = (id) => {
  const up = files.find((n) => n.startsWith(`${id}.up.`));
  if (up) return { path: path.join(srcDir, up), upscaled: true };
  const f = files.find((n) => n.startsWith(`${id}.`) && !n.includes(".up."));
  if (!f) throw new Error(`Lipsește sursa pentru ${id}`);
  return { path: path.join(srcDir, f), upscaled: false };
};

await mkdir(outDir, { recursive: true });
const manifest = [];

for (const m of MAP) {
  const { path: src, upscaled } = resolve(m.id);
  const out = path.join(outDir, `${m.name}.webp`);

  await sharp(src).rotate()
    .resize({ width: MAX, height: MAX, fit: "inside", withoutEnlargement: true })
    .webp({ quality: 85, effort: 5 })
    .toFile(out);

  const meta = await sharp(out).metadata();
  const blur = await sharp(src).rotate().resize(14).webp({ quality: 40 }).toBuffer();

  manifest.push({
    name: m.name, tag: m.tag, alt: m.alt,
    src: `/images/venue/${m.name}.webp`,
    width: meta.width, height: meta.height,
    upscaled,
    blurDataURL: `data:image/webp;base64,${blur.toString("base64")}`,
  });
  console.log(`${m.name.padEnd(30)} ${String(meta.width).padStart(4)}x${meta.height}${upscaled ? "  (upscale)" : ""}`);
}

await sharp(resolve("img-05").path).resize({ width: 1000, withoutEnlargement: true })
  .webp({ quality: 90 }).toFile(path.join(outDir, "logo-domeniul-cu-meri.webp"));

await writeFile(manifestPath, JSON.stringify(manifest, null, 2));
console.log("\nmanifest ->", manifestPath);
