import { HeroSection } from "./HeroSection";
import { ProductsSection } from "./ProductsSection";
import { ModulesSection } from "./ModulesSection";
import { AboutSection } from "./AboutSection";
import { FeaturesSection } from "./FeaturesSection";
import { ContactSection } from "./ContactSection";
import { ContactInquiryForm } from "./ContactInquiryForm";

export function LandingPage() {
  return (
    <>
      <HeroSection />
      <ProductsSection />
      <ModulesSection />
      <AboutSection />
      <FeaturesSection />
      <ContactSection />
      <ContactInquiryForm />
    </>
  );
}
