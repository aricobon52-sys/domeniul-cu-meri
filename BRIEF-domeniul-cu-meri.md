# Brief proiect: Domeniul cu Meri — site + sistem de cereri pentru evenimente

> Pune acest fișier în rădăcina proiectului și spune-i lui Claude Code:
> „Citește BRIEF-domeniul-cu-meri.md și propune-mi un plan înainte să scrii cod.”

## 1. Context

Construim un **demo** (pitch) pentru o sală de evenimente reală din Vâlcea, ca să le-l prezentăm.
Este a doua nișă din sistemul meu reutilizabil pentru afaceri mici (prima: service auto — Bob Parts).
Tiparul acestei nișe: **cerere de ofertă + calendar de date disponibile** (nu rezervare pe slot orar).

Site actual: https://www.domeniulcumeri.ro (Wix, o singură pagină, doar buton „Sună acum”).

## 2. Ce știm despre locație (din site-ul actual)

- **Nume:** Domeniul cu Meri
- **Locație:** Bujoreni, Râmnicu Vâlcea — „chiar după Muzeul Satului”; înconjurat de natură și livadă, parcare pentru invitați
- **Prezentare:** cel mai nou complex de evenimente din Râmnicu Vâlcea
- **Evenimente:** nunți (mari sau intime), botezuri, aniversări/petreceri private, petreceri corporate, ceremonii în aer liber / cununii civile pe domeniu
- **Spații:**
  - **Oranjeria** — sala principală, luminoasă, acoperiș de sticlă, arcade elegante
  - **În curând:** un hambar și două foișoare
- **Servicii:** catering propriu cu meniu personalizat după degustare; organizare „de la prima discuție până la ultimul dans”; cazare în apropiere pentru invitații veniți de departe; vizite la locație cu programare
- **Contact:** 0741 242 307 (principal), plus 0741 242 306 și 0741 242 308
- **Social:** facebook.com/domeniulcumeri · instagram.com/domeniulcumeri · tiktok.com/@domeniulcumeri
- **Atmosferă din poze:** lumânări, trandafiri roșii, candelabre de cristal, candy bar, bufet de aperitive, artificii, apus

**Lipsesc (folosește placeholder-e clar marcate `[DE COMPLETAT]`):** capacitatea pe spații, prețuri/pachete, adresa exactă, email, detalii cazare, recenzii.

## 3. Obiectiv

Un site care să-i facă pe proprietari să spună „wow” în primele 5 secunde și care să le arate că
**pierd clienți** fără un formular de cerere și un calendar de disponibilitate.

## 4. Direcție vizuală

- **Stare:** romantic, cald, premium, natural — „nuntă în livadă, sub sticlă”
- **Paletă:** crem / ivoire, verde-salvie (livada), auriu cald (lumânări), accent roșu-vișiniu (trandafiri, mere)
- **Tipografie:** serif elegant pentru titluri (de ex. Cormorant Garamond / Playfair Display) + sans-serif curat pentru text (Inter / Manrope); diacritice românești corecte
- **Motiv grafic:** mărul / floarea de măr — folosit discret (separatoare, loader, favicon)
- **Animații (cu măsură, fluide):**
  - hero pe tot ecranul cu video sau imagine la apus + text care apare literă cu literă
  - scroll lin (Lenis), secțiuni care apar la scroll, parallax pe imagini
  - petale de flori de măr care cad ușor în hero (canvas, subtil, dezactivat pe `prefers-reduced-motion`)
  - galerie tip masonry cu lightbox
  - cursor personalizat discret pe desktop
- **Mobil întâi:** majoritatea mirilor caută de pe telefon. Buton fix „Verifică data” jos pe mobil.

## 5. Structura site-ului

1. **Hero** — „Povestea voastră începe în livadă” (sau similar) + butoane „Verifică disponibilitatea” și „Programează o vizită”
2. **Despre domeniu** — natura, livada, cel mai nou complex din Vâlcea, aproape de oraș
3. **Spațiile** — Oranjeria (card mare) + Hambarul și Foișoarele cu badge „În curând”
4. **Evenimente** — carduri: Nunți, Botezuri, Cununii în aer liber, Aniversări, Corporate
5. **Experiența completă** — catering cu degustare, organizare, cazare, parcare (iconițe + text scurt)
6. **Cum decurge** — timeline: Vizită → Degustare → Planificare → Ziua cea mare
7. **Galerie** — filtrabilă (Nuntă / Botez / Decor / Meniu)
8. **Recenzii** — carusel (placeholder-e până primim recenzii reale)
9. **Calendar de disponibilitate** — lună cu zile libere / ocupate / „aproape ocupat”
10. **Formular de cerere ofertă** (vezi secțiunea 6)
11. **Întrebări frecvente**
12. **Locație** — hartă + indicații („după Muzeul Satului”) + toate telefoanele, explicate
13. **Footer** — social, contact, an

## 6. Sistemul (partea care se vinde)

### Formular cerere ofertă (în pași, nu un formular lung)
1. Tip eveniment
2. Data dorită (cu disponibilitatea vizibilă) + dată alternativă
3. Număr estimat de invitați
4. Spațiu preferat (Oranjeria / în aer liber / nu știu încă)
5. Servicii dorite (catering, cazare invitați, ceremonie pe domeniu, decor)
6. Buget orientativ (interval, opțional)
7. Nume, telefon, email, mesaj, acord GDPR

La trimitere: mesaj de confirmare frumos + email către client și către locație.

### Panou admin pentru proprietari
- Listă de cereri cu statusuri: **Nouă → Contactat → Vizită programată → Degustare → Confirmat / Pierdut**
- Calendar: blochează / eliberează date, marchează o dată „opțiune” (rezervată temporar)
- Fișa clientului: notițe, istoric, data evenimentului, număr invitați
- Statistici simple: cereri pe lună, rata de conversie, cele mai cerute luni

### Reutilizabil
Ține modelul de date generic (resurse, disponibilitate, cereri, statusuri, clienți), ca să poată fi
refolosit pentru alte nișe. Ce e specific sălii de evenimente stă în configurare, nu în cod.

## 7. Tehnic (propunere — Claude Code poate sugera altceva)

- Next.js (App Router) + TypeScript + Tailwind CSS
- Framer Motion și/sau GSAP + Lenis pentru animații
- Supabase (bază de date + autentificare admin) sau, pentru demo, date locale mock
- Imagini optimizate (next/image), Lighthouse ≥ 90 pe mobil
- SEO local: titluri și meta pentru „sală evenimente Râmnicu Vâlcea”, „nuntă Vâlcea”, date structurate `EventVenue`
- Accesibilitate: contrast, focus vizibil, respectă `prefers-reduced-motion`
- Română ca limbă principală, structură pregătită pentru engleză

## 8. Imagini

Nu copia pozele de pe site-ul lor. Pentru demo folosește imagini stock libere (Unsplash/Pexels:
nunți în aer liber, livadă, mese decorate, seră/oranjerie) cu un fișier `images.ts` unde se pot
înlocui ușor cu pozele lor după ce ne dau acordul.

## 9. Ordinea de lucru

1. Plan + structura proiectului
2. Sistemul de design (culori, fonturi, componente)
3. Pagina publică, secțiune cu secțiune
4. Formularul de cerere + calendarul
5. Panoul admin
6. Finisare animații, test pe mobil, performanță
