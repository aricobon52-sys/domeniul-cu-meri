import { SiteNav } from "@/components/nav/SiteNav";
import { MobileCta } from "@/components/nav/MobileCta";
import { Hero } from "@/components/sections/Hero";

export default function Home() {
  return (
    <>
      <SiteNav />
      <main id="continut">
        <Hero />
      </main>
      <MobileCta />
    </>
  );
}
