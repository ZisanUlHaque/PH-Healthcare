import ClinicalCareSection from "@/components/modules/homepage/ClinicalCareSection";
import Hero from "@/components/modules/homepage/Hero";
import HowItWorksSection from "@/components/modules/homepage/HowItWorksSection";
import SpecialtiesSection from "@/components/modules/homepage/SpecialtiesSection";
import TestimonialsSection from "@/components/modules/homepage/TestimonialsSection";
import TrustAndCtaSection from "@/components/modules/homepage/TrustAndCtaSection";

export default function HomePage() {
  return (
    <>
      <Hero />
      <SpecialtiesSection />
      <ClinicalCareSection />
      <HowItWorksSection />
      <TestimonialsSection />
      <TrustAndCtaSection />
    </>
  );
}
