import { Amenities } from "@/components/sections/Amenities";
import { CtaForm } from "@/components/sections/CtaForm";
import { Gallery } from "@/components/sections/Gallery";
import { Hero } from "@/components/sections/Hero";
import { LocationHighlights } from "@/components/sections/LocationHighlights";
import { MortgageCalculator } from "@/components/sections/MortgageCalculator";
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
      <TrustMarquee />
      <CtaForm />
    </main>
  );
}
