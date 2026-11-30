import Hero from "@/components/modules/homepage/Hero";
import HowItWorksSection from "@/components/modules/homepage/HowItWorksSection";
import SpecialtiesSection from "@/components/modules/homepage/SpecialtiesSection";
import TrustAndCtaSection from "@/components/modules/homepage/TrustAndCtaSection";

export default function HomePage() {
  return (
    <>
      <Hero />
      <SpecialtiesSection />
      <HowItWorksSection />
      <TrustAndCtaSection />
    </>
  );
}
