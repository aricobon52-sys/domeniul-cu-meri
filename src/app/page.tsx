import { SiteNav } from "@/components/nav/SiteNav";
import { MobileCta } from "@/components/nav/MobileCta";
import { Hero } from "@/components/sections/Hero";
import { Despre } from "@/components/sections/Despre";
import { Spatiile } from "@/components/sections/Spatiile";
import { Evenimente } from "@/components/sections/Evenimente";
import { Experienta } from "@/components/sections/Experienta";
import { CumDecurge } from "@/components/sections/CumDecurge";
import { Galerie } from "@/components/sections/Galerie";
import { Recenzii } from "@/components/sections/Recenzii";
import { Calendar } from "@/components/sections/Calendar";
import { Formular } from "@/components/sections/Formular";
import { Faq } from "@/components/sections/Faq";
import { Locatie } from "@/components/sections/Locatie";
import { Footer } from "@/components/sections/Footer";
import { Marquee } from "@/components/motion/Marquee";
import { BookingProvider } from "@/components/booking/BookingContext";
import { BlossomDivider } from "@/components/brand/BlossomDivider";
import { site } from "@/config/site";

const MARQUEE = site.events.map((e) => e.title);

export default function Home() {
  return (
    <>
      <SiteNav />

      <main id="continut">
        <Hero />
        <Despre />
        <Marquee items={MARQUEE} />
        <Spatiile />
        <Evenimente />
        <Experienta />

        <BlossomDivider />
        <CumDecurge />

        <Galerie />

        {/* Ziua devine seară: de aici fundalul e închis prin el însuși */}
        <div className="evening">
          <Marquee items={MARQUEE} tone="light" />

          <Recenzii />

          {/* Calendarul și formularul împart data aleasă */}
          <BookingProvider>
            <Calendar />
            <Formular />
          </BookingProvider>

          <BlossomDivider tone="light" />
          <Faq />
          <Locatie />
        </div>
      </main>

      <Footer />
      <MobileCta />
    </>
  );
}
