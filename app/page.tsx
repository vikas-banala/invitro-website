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
      <main className="min-h-screen bg-invitro-white selection:bg-invitro-sage selection:text-invitro-white">
        <HeroSection />

        {/* Keyboard accessible list for capabilities fallback */}
        <div className="sr-only">
          <h2>Our Core Capabilities</h2>
          <ul>
            <li>Plant Tissue Culture</li>
            <li>Mushroom Cultivation</li>
            <li>Botanical Oils</li>
            <li>Nano Gel + Extracts</li>
          </ul>
        </div>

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
