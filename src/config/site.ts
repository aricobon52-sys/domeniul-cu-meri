/**
 * Datele locației. Tot ce e specific clientului stă aici, nu în componente.
 * Textul este preluat de pe domeniulcumeri.ro (noiembrie 2026).
 * Câmpurile marcate [DE COMPLETAT] lipsesc din site-ul actual.
 */
export const site = {
  name: "Domeniul cu Meri",
  tagline: "Povestea voastră începe în livadă",
  claim: "Cel mai nou complex de evenimente din Râmnicu Vâlcea",
  description:
    "Cel mai nou complex de evenimente din Râmnicu Vâlcea: nunți, botezuri și petreceri în Oranjerie, sub acoperiș de sticlă, înconjurați de livadă.",

  location: {
    area: "Bujoreni, Râmnicu Vâlcea",
    county: "Vâlcea",
    directions: "Chiar după Muzeul Satului",
    address: "[DE COMPLETAT] adresa exactă",
    mapsQuery: "Domeniul cu Meri, Bujoreni, Râmnicu Vâlcea",
  },

  phones: [
    { number: "0741 242 307", tel: "+40741242307", label: "Rezervări și oferte", primary: true },
    { number: "0741 242 306", tel: "+40741242306", label: "[DE COMPLETAT] rol" },
    { number: "0741 242 308", tel: "+40741242308", label: "[DE COMPLETAT] rol" },
  ],
  email: "[DE COMPLETAT]@domeniulcumeri.ro",

  social: {
    facebook: "https://facebook.com/domeniulcumeri",
    instagram: "https://instagram.com/domeniulcumeri",
    tiktok: "https://tiktok.com/@domeniulcumeri",
  },

  /** Despre domeniu — textul lor, cuvânt cu cuvânt. */
  about: {
    lead:
      "Domeniul cu Meri este cel mai nou complex de evenimente din Râmnicu Vâlcea, situat în Bujoreni, chiar după Muzeul Satului.",
    body:
      "Este înconjurat de natură și de livada domeniului, cu acces ușor din oraș și parcare pentru invitați.",
    orangery:
      "Inima complexului este Oranjeria, o sală luminoasă, cu acoperiș de sticlă și arcade elegante, gândită pentru nunți, botezuri și evenimente private sau corporate.",
    soon:
      "În curând, complexul se completează cu un hambar și două foișoare, pentru evenimente de dimensiuni și stiluri diferite.",
  },

  /** Cele trei afirmații mari, care apar cuvânt cu cuvânt la scroll. */
  pillars: [
    {
      title: "Totul într-un singur loc",
      text: "Cununia civilă sau ceremonia în aer liber, apoi petrecerea, fără ca invitații să se mute dintr-o locație în alta. Pentru cei veniți de departe există cazare în apropiere.",
    },
    {
      title: "Meniu creat pentru voi",
      text: "Mâncarea este pregătită de bucătăria noastră, iar meniul se personalizează împreună cu voi, după o degustare.",
    },
    {
      title: "O echipă cu experiență",
      text: "O echipă cu experiență în organizarea de evenimente, alături de voi de la prima discuție până la ultimul dans.",
    },
  ],

  /** Spațiile. Capacitățile lipsesc din site-ul lor. */
  spaces: [
    {
      name: "Oranjeria",
      status: "disponibil" as const,
      text: "Sala principală: luminoasă, cu acoperiș de sticlă și arcade elegante. Pentru nunți, botezuri și evenimente private sau corporate.",
      capacity: "[DE COMPLETAT] capacitate",
    },
    {
      name: "Hambarul",
      status: "curand" as const,
      text: "Un spațiu cu alt caracter, pentru evenimente de dimensiuni și stiluri diferite.",
      capacity: "[DE COMPLETAT] capacitate",
    },
    {
      name: "Foișoarele",
      status: "curand" as const,
      text: "Două foișoare în livadă, pentru ceremonii și momente mai intime.",
      capacity: "[DE COMPLETAT] capacitate",
    },
  ],

  /** Tipuri de evenimente — descrierile lor. */
  events: [
    { key: "nunti", title: "Nunți", text: "De la ceremonii ample la celebrări intime, transformăm fiecare nuntă într-o poveste de neuitat." },
    { key: "botezuri", title: "Botezuri", text: "O atmosferă caldă și memorabilă pentru ziua specială a copilului vostru." },
    { key: "cununii", title: "Cununii în aer liber", text: "Cununia civilă sau ceremonia pe domeniu, sub cerul liber, înconjurați de livadă." },
    { key: "aniversari", title: "Aniversări", text: "Celebrări private adaptate cerințelor voastre, în sală sau în aer liber." },
    { key: "corporate", title: "Corporate", text: "Petreceri corporate exclusive și evenimente de companie, organizate cap-coadă." },
  ],

  /** Experiența completă. */
  experience: [
    { icon: "plate" as const, title: "Catering propriu", text: "Bucătăria noastră, meniu personalizat după o degustare împreună cu voi." },
    { icon: "ring" as const, title: "Organizare completă", text: "Alături de voi de la prima discuție până la ultimul dans." },
    { icon: "bed" as const, title: "Cazare în apropiere", text: "Pentru invitații veniți de departe, cazare la mică distanță de domeniu." },
    { icon: "car" as const, title: "Parcare pentru invitați", text: "Parcare proprie și acces ușor din Râmnicu Vâlcea." },
  ],

  /** Cum decurge — pașii pe ramura de măr. */
  steps: [
    { title: "Vizită", text: "Programați o vizită și vedeți spațiile pe îndelete, cu echipa alături." },
    { title: "Degustare", text: "Gustați felurile și construim împreună meniul exact cum îl vreți." },
    { title: "Planificare", text: "Stabilim decorul, programul zilei și toate detaliile, pas cu pas." },
    { title: "Ziua cea mare", text: "Voi sărbătoriți. De restul ne ocupăm noi, până la ultimul dans." },
  ],

  /** Recenzii reale, de pe domeniulcumeri.ro/recenzii */
  testimonials: [
    {
      names: "Andreea & Ștefan",
      text: "O zi absolut magică. Oranjeria a arătat spectaculos sub lumina apusului, iar echipa a fost alături de noi în fiecare moment important.",
    },
    {
      names: "Ioana & Mihai",
      text: "Am ales Domeniul cu Meri pentru eleganța naturală a locației. A fost peste așteptările noastre, o experiență de vis pentru toți invitații.",
    },
    {
      names: "Elena & Radu",
      text: "Profesionalism și atenție la detalii. Domeniul cu Meri este locul perfect pentru o nuntă sofisticată și plină de viață.",
    },
  ],

  faq: [
    { q: "Câți invitați încap în Oranjerie?", a: "[DE COMPLETAT] capacitatea pe spații." },
    { q: "Cât costă un eveniment?", a: "[DE COMPLETAT] pachete și prețuri. Până atunci, sunați-ne și discutăm în funcție de dată și numărul de invitați." },
    { q: "Se poate face și cununia pe domeniu?", a: "Da. Cununia civilă sau ceremonia în aer liber au loc pe domeniu, iar petrecerea continuă în Oranjerie, fără ca invitații să se mute." },
    { q: "Cine se ocupă de mâncare?", a: "Bucătăria noastră. Meniul se personalizează împreună cu voi, după o degustare." },
    { q: "Aveți cazare?", a: "Există cazare în apropiere pentru invitații veniți de departe. [DE COMPLETAT] detalii și număr de locuri." },
    { q: "Se poate vizita locația?", a: "Da, cu programare. Sunați la 0741 242 307 și stabilim o oră." },
    { q: "Este parcare?", a: "Da, domeniul are parcare pentru invitați, cu acces ușor din Râmnicu Vâlcea." },
    { q: "Când se ocupă datele?", a: "Locurile pentru sezonul următor se ocupă rapid. Verificați data dorită și vă răspundem cu disponibilitatea." },
  ],

  cta: {
    title: "Rezervă-ți data acum",
    text: "Locurile pentru sezonul următor se ocupă rapid — sună-ne să discutăm despre ziua ta.",
  },
} as const;
