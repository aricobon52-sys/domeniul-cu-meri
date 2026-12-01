import type { Metadata, Viewport } from "next";
import "@fontsource-variable/cormorant-garamond";
import "@fontsource-variable/cormorant-garamond/wght-italic.css";
import "@fontsource-variable/manrope";
import "./globals.css";
import { SmoothScroll } from "@/components/motion/SmoothScroll";
import { BlossomCursor } from "@/components/motion/BlossomCursor";
import { DayToEvening } from "@/components/motion/DayToEvening";
import { site } from "@/config/site";
import { venueImages } from "@/config/images";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.domeniulcumeri.ro"),
  title: {
    default: `${site.name} — sală de evenimente în Râmnicu Vâlcea`,
    template: `%s · ${site.name}`,
  },
  description: site.description,
  keywords: [
    "sală evenimente Râmnicu Vâlcea",
    "nuntă Vâlcea",
    "locație nuntă Râmnicu Vâlcea",
    "botez Vâlcea",
    "sală nunți Bujoreni",
    "Oranjeria Domeniul cu Meri",
  ],
  // Demo privat: nu se indexează cât timp nu avem acordul proprietarilor.
  robots: { index: false, follow: false },
  openGraph: {
    type: "website",
    locale: "ro_RO",
    siteName: site.name,
    title: `${site.name} — ${site.claim}`,
    description: site.description,
  },
};

export const viewport: Viewport = {
  themeColor: "#fbf8f2",
};

/** Date structurate pentru SEO local (active când demo-ul devine public). */
function VenueJsonLd() {
  const data = {
    "@context": "https://schema.org",
    "@type": "EventVenue",
    name: site.name,
    description: site.description,
    url: "https://www.domeniulcumeri.ro",
    telephone: site.phones.map((p) => p.tel),
    address: {
      "@type": "PostalAddress",
      addressLocality: "Bujoreni",
      addressRegion: site.location.county,
      addressCountry: "RO",
    },
    areaServed: "Râmnicu Vâlcea",
    sameAs: [site.social.facebook, site.social.instagram, site.social.tiktok],
    image: venueImages.slice(0, 6).map((i) => `https://www.domeniulcumeri.ro${i.src}`),
    amenityFeature: [
      { "@type": "LocationFeatureSpecification", name: "Parcare pentru invitați", value: true },
      { "@type": "LocationFeatureSpecification", name: "Catering propriu", value: true },
      { "@type": "LocationFeatureSpecification", name: "Ceremonie în aer liber", value: true },
    ],
  };
  return (
    <script
      type="application/ld+json"
      // Conținut propriu, generat din site.ts — nu provine din input de utilizator.
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="ro">
      <body>
        <VenueJsonLd />
        <DayToEvening />
        <SmoothScroll />
        <BlossomCursor />
        {children}
      </body>
    </html>
  );
}
