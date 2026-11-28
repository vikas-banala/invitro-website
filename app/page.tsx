import { AboutSection } from "@/components/about-section";
import { CapabilitiesSection } from "@/components/capabilities-section";
import { ContactSection } from "@/components/contact-section";
import { HeroSection } from "@/components/hero-section";
import { ProcessSection } from "@/components/process-section";
import { ProductsSection } from "@/components/products-section";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { SustainabilitySection } from "@/components/sustainability-section";

export default function Home() {
  return (
    <>
      <a className="skip-link" href="#about">
        Skip to content
      </a>
      <SiteHeader />
      <main>
        <HeroSection />
        <AboutSection />
        <CapabilitiesSection />
        <ProcessSection />
        <ProductsSection />
        <SustainabilitySection />
        <ContactSection />
      </main>
      <SiteFooter />
    </>
  );
}
