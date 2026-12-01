/**
 * Toate imaginile site-ului, într-un singur loc. Componentele citesc DOAR de aici.
 *
 * ⚠️  Poze folosite doar pentru demo privat, până la acordul proprietarilor.
 *     Sursa: domeniulcumeri.ro (fotografiile aparțin Domeniul cu Meri).
 *     Pagina este marcată noindex/nofollow cât timp demo-ul nu e aprobat.
 *
 * Fișierele sunt generate cu `node scripts/optimize-images.mjs`
 * (max 2400px pe latura lungă, .webp, blurDataURL inclus).
 */

export type ImageTag = "nunta" | "botez" | "decor" | "meniu" | "exterior" | "oranjeria";
export type ImageSource = "domeniulcumeri.ro" | "higgsfield";

export type VenueImage = {
  /** Identificator stabil, folosit de `img()` */
  name: string;
  src: string;
  alt: string;
  tag: ImageTag;
  source: ImageSource;
  width: number;
  height: number;
  blurDataURL: string;
};

export const venueImages: VenueImage[] = [
  {
    name: "exterior-apus-domeniu",
    src: "/images/venue/exterior-apus-domeniu.webp",
    alt: "Domeniul cu Meri la apus, cu aleea de acces și dealurile Vâlcii în fundal",
    tag: "exterior",
    source: "domeniulcumeri.ro",
    width: 1086,
    height: 1448,
    blurDataURL:
      "data:image/webp;base64,UklGRoIAAABXRUJQVlA4IHYAAACwAwCdASoOABMAPu1iqU2ppaOiMAgBMB2JYgCdABD/qyJttsOIwAD9lSaWIp/jWSZEwjX94N7lanGIiFlH8GOaBa6RcjpnkTfjJO8oYreyLD29jQ6D5Rrn+msD0RHtHzQwBM0r33zpZ2mby+puMtdjUOxvwAAA",
  },
  {
    name: "oranjeria-interior-zi",
    src: "/images/venue/oranjeria-interior-zi.webp",
    alt: "Oranjeria ziua: mese imperiale sub acoperișul de sticlă, scaune aurii și verdeață",
    tag: "oranjeria",
    source: "domeniulcumeri.ro",
    width: 1600,
    height: 2400,
    blurDataURL:
      "data:image/webp;base64,UklGRowAAABXRUJQVlA4IIAAAADwAwCdASoOABUAPu1iqU2ppaOiMAgBMB2JZQC7AB59eXzm8ZT5R6AAAP5VcoPF8DGTm+PChLvwFopSciOtuGHVbntoLScsETqyYeI4EN6D4DOXHL5bofzAYY5bBopC9f/unor3k7Ui7+xugIQ9DzYZqVUMvuq4QW+hAwoyK68AAA==",
  },
  {
    name: "oranjeria-seara-arcade",
    src: "/images/venue/oranjeria-seara-arcade.webp",
    alt: "Oranjeria seara: arcadele luminate și candelabrele deasupra meselor cu decor roșu",
    tag: "oranjeria",
    source: "domeniulcumeri.ro",
    width: 1920,
    height: 2400,
    blurDataURL:
      "data:image/webp;base64,UklGRp4AAABXRUJQVlA4IJIAAACQBACdASoOABIAPu1iqU2ppaOiMAgBMB2JYgCdMoMlyYABVvnN4t2NVo2jGgAA/vDe+x4GtF3S35joa4sZ6DYcejXGZWLKNzqr/NAb4YuWSVDaXfSvD7eaiBIlq/5bqpANZtIHztFUBUo8o9wO/EdW5yO31ECOt4RY1QmYy+ZitA5SMYVHJOPFC7/6fv4pxoAAAA==",
  },
  {
    name: "oranjeria-acoperis-sticla",
    src: "/images/venue/oranjeria-acoperis-sticla.webp",
    alt: "Acoperișul de sticlă al Oranjeriei cu cer albastru și mese rotunde pregătite",
    tag: "oranjeria",
    source: "domeniulcumeri.ro",
    width: 1086,
    height: 1448,
    blurDataURL:
      "data:image/webp;base64,UklGRqQAAABXRUJQVlA4IJgAAACwBACdASoOABMAPu1iqU2ppaOiMAgBMB2JagCdMoRwJoArjtq8ofzeg8DbrvIoAP1nI8EQl25+Ccj/5eJtPUkNWAGNS6bgu/48W3CsC6yc75ZwtULkFCtVipS2N7K9x7W4p8SC83czF15T6bMSf/CcLOsByPNL14hbII2+CzaNx8/36ByR+vGWVstHrA2YEezAeBqiVhyAAA==",
  },
  {
    name: "nunta-mese-lungi-lumanari",
    src: "/images/venue/nunta-mese-lungi-lumanari.webp",
    alt: "Mese lungi cu lumânări și aranjamente roșii, sub arcadele Oranjeriei, seara",
    tag: "nunta",
    source: "domeniulcumeri.ro",
    width: 1800,
    height: 2400,
    blurDataURL:
      "data:image/webp;base64,UklGRqIAAABXRUJQVlA4IJYAAAAQBACdASoOABMAPu1iqU2ppaOiMAgBMB2JbACdMoR8eCP/Lba/en36LAD+hq6fNBfn+ZfS532n1m5YIMSjCwgPHExadccJ2yyTxSjkWu/TabbtXUsw3D8gL7jxNPdGbrwS/vuRH9vjUFeYabN57d8Ey08+d6m2JsGTpUS0gXKmUG2kcL8xK7XMvlEdEbjHyDFzPuIwAAA=",
  },
  {
    name: "nunta-cuplu-silueta",
    src: "/images/venue/nunta-cuplu-silueta.webp",
    alt: "Siluete de invitați în lumina caldă a Oranjeriei, în timpul petrecerii",
    tag: "nunta",
    source: "domeniulcumeri.ro",
    width: 1086,
    height: 1448,
    blurDataURL:
      "data:image/webp;base64,UklGRqwAAABXRUJQVlA4IKAAAAAwBACdASoOABMAPu1iqU2ppaOiMAgBMB2JbACdMoADEJcTsTt9iC7JmmAA/ryKZffff5yVEW8FS8QIMS/VCeCFa5c1EWS4Sk2HExqLrRNd3VJJoo4+rU4dP5Hxr7OSF8unk3qt2Re5Y2bCTwlNwm3whIiuK0VpREnv2Sev8/tRlLfr+hBzJuIThj9X+OxrocZH8FReC6Oc5iGOi6rN/CAA",
  },
  {
    name: "exterior-artificii-noapte",
    src: "/images/venue/exterior-artificii-noapte.webp",
    alt: "Artificii deasupra domeniului, noaptea, la finalul petrecerii",
    tag: "exterior",
    source: "domeniulcumeri.ro",
    width: 1066,
    height: 1600,
    blurDataURL:
      "data:image/webp;base64,UklGRlwAAABXRUJQVlA4IFAAAADQAwCdASoOABUAPu1kqU2ppaQiMAgBMB2JYwAAW+tAvg+NDcnDRaAA/vQZuqnqqHbDOLq039/MvP7uV8LLySxfP4taZZhkO2U6C/lCO0PgAA==",
  },
  {
    name: "decor-sfesnice-flori-roz",
    src: "/images/venue/decor-sfesnice-flori-roz.webp",
    alt: "Sfeșnice înalte de sticlă cu aranjamente florale roz și albe, pe masa de nuntă",
    tag: "decor",
    source: "domeniulcumeri.ro",
    width: 1600,
    height: 2400,
    blurDataURL:
      "data:image/webp;base64,UklGRpwAAABXRUJQVlA4IJAAAADQAwCdASoOABUAPu1iqU2ppaOiMAgBMB2JZACdABxhAot+576NTkgA3OIWZT1JIgEhCmdAPzqYbb3FPs08QFE3F0cnmv7gsGlWGv9rxLu6I/6WeGQOHN7YYecv1eZXToC6n4SV6vHv5xPJkSFkmdNYT3mt15ZAneme9LpYrilyvPcRQ3CRBDNn7bc5KSesSAA=",
  },
  {
    name: "decor-mese-trandafiri-rosii",
    src: "/images/venue/decor-mese-trandafiri-rosii.webp",
    alt: "Mese rotunde cu față albă și aranjamente de trandafiri roșii, scaune aurii",
    tag: "decor",
    source: "domeniulcumeri.ro",
    width: 1800,
    height: 2400,
    blurDataURL:
      "data:image/webp;base64,UklGRqQAAABXRUJQVlA4IJgAAACQBACdASoOABMAPu1iqU2ppaOiMAgBMB2JbACdMoR3AdEBAyh1K5YYOfh7twAA/peMjB4l53dx1hK1YYFJRYZncKEnT1AAzLW8xi7nfA1ZGaEtMdHcLsrS/b69creNraGxDCPFlfvGohPvl5qijfaTuJLWrUMk8b/Pm65AR06Aw4BUklzancInBNAkCmK5EcUKbc6m7vSwAA==",
  },
  {
    name: "decor-arcada-oglinda-rosu",
    src: "/images/venue/decor-arcada-oglinda-rosu.webp",
    alt: "Arcadă cu oglindă și aranjament floral roșu cu lumânări, la intrarea în sală",
    tag: "decor",
    source: "domeniulcumeri.ro",
    width: 1800,
    height: 2400,
    blurDataURL:
      "data:image/webp;base64,UklGRpAAAABXRUJQVlA4IIQAAABwBACdASoOABMAPu1iqU2ppaOiMAgBMB2JbACdMoRwACai8UnkuAMUUFM9AAD+12ApvScsgV6Hg/8M/xy6CU2KJaJehu8jQdMyD3ibM+OxBYf/nHI0PeGrfuwpYjioqak0bBJer8k9SoorDwFF7bcXBYstYxpSOelyRfoqNHsoCG/EwAA=",
  },
  {
    name: "meniu-bufet-aperitive",
    src: "/images/venue/meniu-bufet-aperitive.webp",
    alt: "Bufet de aperitive cu platouri de brânzeturi, struguri, măsline și grisine",
    tag: "meniu",
    source: "domeniulcumeri.ro",
    width: 1600,
    height: 2400,
    blurDataURL:
      "data:image/webp;base64,UklGRqAAAABXRUJQVlA4IJQAAADQAwCdASoOABUAPu1iqU2ppaOiMAgBMB2JbACdIMgA+JtXiM4vskAAzgtjkcYjoGUljAx7aA682fMEeHBGNi5WE+gB+2kWt/xE3QaMdeOgu3t+Np0RQqWdUfOtDWdiwWlJYM/4qN1MHLA4XeJb7k2zhbozde3WxjL5hh+u7XVFJFlgJBhcDw7XJVVw/ec68CE7QQAA",
  },
  {
    name: "meniu-fel-principal",
    src: "/images/venue/meniu-fel-principal.webp",
    alt: "Fel principal servit pe farfurie cu bordură aurie: mușchiuleț cu sos și legume",
    tag: "meniu",
    source: "domeniulcumeri.ro",
    width: 1800,
    height: 2400,
    blurDataURL:
      "data:image/webp;base64,UklGRpgAAABXRUJQVlA4IIwAAAAQBACdASoOABMAPu1iqU2ppaOiMAgBMB2JagCdL1yVhEcLPvodnwkVyAD+k8x83N3dVgKyFEdNbJ+DwiGSnq70jY858CWOz55u87V1rZEvRDiw1Rs/HpuwteHO3F1O8tOWs+iXjAMt7uKGUN052EkuWmoB2j7KHnIQBZXgJvpET7o8xl3BCXsO6IF0AA==",
  },
  {
    name: "meniu-masa-servita",
    src: "/images/venue/meniu-masa-servita.webp",
    alt: "Masă servită cu antreuri, pahare de cristal și aranjament floral roșu",
    tag: "meniu",
    source: "domeniulcumeri.ro",
    width: 1920,
    height: 2400,
    blurDataURL:
      "data:image/webp;base64,UklGRogAAABXRUJQVlA4IHwAAABQBACdASoOABIAPu1iqU2ppaOiMAgBMB2JZACdMoADgcHRilfYHn/fnzDAAP7c7+czkppLs4MXWVbfvy8YYFarK920Ijvip7coFlYqTpFgXd+FTpqfHfEkN2iaJGQSFhgJ62bU3qz6/rE7jihiysiMAtOz5NHiZZ/axXQA",
  },
  {
    name: "botez-candy-bar",
    src: "/images/venue/botez-candy-bar.webp",
    alt: "Candy bar cu turn de macarons, prăjituri și decor în tonuri de roz",
    tag: "botez",
    source: "domeniulcumeri.ro",
    width: 1600,
    height: 2400,
    blurDataURL:
      "data:image/webp;base64,UklGRpQAAABXRUJQVlA4IIgAAACwAwCdASoOABUAPu1iqU2ppaOiMAgBMB2JZAC7ABgNQTqlK4E17AD7cpkwZKV9yEKMhu08Yyl+rt4GMujHlEF4hYcvgCJMhsffC5vzSb7Rft90ymf5ayaPDUX6x/Zi58mOuObgRThyKez/ov0M/2+MHTm8Y69gsgIDpfDtwfOov2fMlPQxvUAA",
  },
];

/** Caută o imagine după nume. Aruncă la build dacă numele e greșit. */
export function img(name: string): VenueImage {
  const found = venueImages.find((i) => i.name === name);
  if (!found) throw new Error(`Imagine inexistentă în images.ts: ${name}`);
  return found;
}

/** Etichetele galeriei, în ordinea afișării. */
export const galleryFilters: { tag: ImageTag | "toate"; label: string }[] = [
  { tag: "toate", label: "Toate" },
  { tag: "nunta", label: "Nuntă" },
  { tag: "oranjeria", label: "Oranjeria" },
  { tag: "decor", label: "Decor" },
  { tag: "meniu", label: "Meniu" },
  { tag: "botez", label: "Botez" },
  { tag: "exterior", label: "Exterior" },
];

/** Pozițiile-cheie din pagină. */
export const keyImages = {
  hero: img("exterior-apus-domeniu"),
  orangeryArch: img("oranjeria-seara-arcade"),
  orangeryDay: img("oranjeria-interior-zi"),
  about: [img("oranjeria-acoperis-sticla"), img("decor-sfesnice-flori-roz"), img("nunta-mese-lungi-lumanari")],
  events: {
    nunti: img("nunta-mese-lungi-lumanari"),
    botezuri: img("botez-candy-bar"),
    cununii: img("exterior-apus-domeniu"),
    aniversari: img("decor-mese-trandafiri-rosii"),
    corporate: img("oranjeria-interior-zi"),
  },
  finale: img("exterior-artificii-noapte"),
} as const;

/** Logo-ul locației (din materialele lor). */
export const logo = {
  src: "/images/venue/logo-domeniul-cu-meri.webp",
  alt: "Logo Domeniul cu Meri",
  width: 1000,
  height: 206,
} as const;
