import SiteHeader from '@/components/site-header';
import HeroSection from '@/components/hero-section';
import AboutSection from '@/components/about-section';
import CapabilitiesSection from '@/components/capabilities-section';
import ProcessSection from '@/components/process-section';
import ProductsSection from '@/components/products-section';
import SustainabilitySection from '@/components/sustainability-section';
import ContactSection from '@/components/contact-section';
import SiteFooter from '@/components/site-footer';

export const metadata = {
  metadataBase: new URL('https://invitrolifesciences.com'),
  title: 'INVITRO | Plant Science, Mycology & Natural Compounds',
  description: 'Pioneering controlled cultivation, nano-formulation, and extraction technology to develop high-value biological materials.',
  openGraph: {
    title: 'INVITRO | Plant Science, Mycology & Natural Compounds',
    description: 'Pioneering controlled cultivation, nano-formulation, and extraction technology.',
    url: 'https://invitrolifesciences.com',
    siteName: 'INVITRO',
    type: 'website',
  },
};

export default function Home() {
  return (
    <main className="min-h-screen bg-invitro-white selection:bg-invitro-sage selection:text-invitro-white">
      <SiteHeader />
      <HeroSection />
      
      {/* Keyboard accessible list for capabilities fallback */}
      <div className="sr-only">
        <h2>Our Core Capabilities</h2>
        <ul>
          <li>Plant Tissue Culture</li>
          <li>Mushroom Cultivation</li>
          <li>Value Compound Extraction</li>
          <li>Nano Gel + Extracts</li>
        </ul>
      </div>

      <AboutSection />
      <CapabilitiesSection />
      <ProcessSection />
      <ProductsSection />
      <SustainabilitySection />
      <ContactSection />
      <SiteFooter />
    </main>
  );
}
