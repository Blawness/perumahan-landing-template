import { Amenities } from "@/components/sections/Amenities";
import { CtaForm } from "@/components/sections/CtaForm";
import { Faq } from "@/components/sections/Faq";
import { Gallery } from "@/components/sections/Gallery";
import { Hero } from "@/components/sections/Hero";
import { LocationHighlights } from "@/components/sections/LocationHighlights";
import { MortgageCalculator } from "@/components/sections/MortgageCalculator";
import { ProcessSteps } from "@/components/sections/ProcessSteps";
import { Testimonials } from "@/components/sections/Testimonials";
import { TrustMarquee } from "@/components/sections/TrustMarquee";
import { UnitTypes } from "@/components/sections/UnitTypes";

export default function Home(): React.ReactElement {
  return (
    <main>
      <Hero />
      <LocationHighlights />
      <UnitTypes />
      <MortgageCalculator />
      <Gallery />
      <Amenities />
      <Testimonials />
      <ProcessSteps />
      <Faq />
      <TrustMarquee />
      <CtaForm />
    </main>
  );
}
