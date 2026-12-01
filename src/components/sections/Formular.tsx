import { Eyebrow } from "@/components/ui/Typography";
import { RequestForm } from "@/components/booking/RequestForm";

export function Formular() {
  return (
    <section id="cerere" data-tone="light" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-[90rem] px-5 sm:px-8">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-4">
            <Eyebrow className="text-gold-400">Cerere de ofertă</Eyebrow>
            <h2 className="mt-6 max-w-[16ch] font-serif text-[clamp(2rem,4.5vw,3.5rem)] leading-[1.05]">
              Spuneți-ne despre ziua voastră
            </h2>
            <p className="mt-6 max-w-[42ch] text-cream/75">
              Patru pași scurți, nu un formular lung. Vă răspundem cu disponibilitatea
              pentru data aleasă și cu o propunere de meniu.
            </p>
            <p className="mt-6 max-w-[42ch] text-sm text-cream/50">
              Data aleasă rămâne ținută ca opțiune până vă contactăm.
            </p>
          </div>

          <div className="lg:col-span-8">
            <RequestForm />
          </div>
        </div>
      </div>
    </section>
  );
}
