import DivisionPageLayout from '@/components/division-page-layout';
import ProductCard from '@/components/product-card';
import { ESSENTIAL_OILS } from '@/lib/catalog-data';

const VALUE_ADDED_ITEMS = [
  {
    title: 'Standardized Dry Powders',
    detail: 'Spray-dried and vacuum-dried botanical powders standardized to defined active biomarker percentages.',
  },
  {
    title: 'Botanical Pastes & Oleoresins',
    detail: 'Concentrated viscous extracts and oleoresins for food, beverage, and nutraceutical manufacturing.',
  },
  {
    title: 'Custom Functional Blends',
    detail: 'Synergistic multi-herb and mushroom extract blends tailored for targeted health and wellness lines.',
  },
  {
    title: 'Proprietary Formulations',
    detail: 'Turnkey pharmaceutical-grade and cosmetic-grade active complexes with full analytical dossiers.',
  },
];

export default function ExtractionPage() {
  return (
    <DivisionPageLayout
      eyebrow="Division 02 · Botanical & Biological Extraction"
      title="Value Compound Extraction"
      vision="Dual-technology extraction infrastructure delivering pharmaceutical-grade, food-grade, and nutraceutical-grade extracts with full analytical traceability."
      stats={[
        { value: '$9.5B', label: 'Global Market (2024)' },
        { value: '7–8%', label: 'Projected CAGR to 2030' },
        { value: '2 × 0.5T', label: 'Solvent Extraction Units' },
        { value: '2 × 1.0T', label: 'Steam Distillation Units' },
        { value: '20+', label: 'Value-Added Products' },
      ]}
    >
      {/* Intro & Market Context */}
      <section className="py-16 bg-invitro-white">
        <div className="container mx-auto px-6 max-w-4xl">
          <h2 className="text-3xl font-bold text-invitro-green mb-6">
            Dual-Technology Botanical Extraction Facility
          </h2>
          <div className="space-y-4 text-invitro-charcoal/85 leading-relaxed">
            <p>
              INVITRO integrates conventional solvent extraction, advanced Supercritical Fluid
              Extraction (SFE), and large-scale steam distillation alongside a dedicated
              value-addition wing for essential oils, dry powders, pastes, blends, and proprietary
              formulations.
            </p>
            <p>
              Valued at approximately <strong>USD 9.5 billion (2024)</strong> and projected to grow
              at <strong>7–8% CAGR through 2030</strong>, the global botanical extracts sector is
              accelerating across pharmaceuticals, nutraceuticals, cosmetics, and food &amp;
              beverage. Positioned within India&apos;s biodiversity of over 45,000 plant species,
              our facility processes medicinal herbs, aromatic plants, functional mushrooms, marine
              biomass, and agricultural by-products.
            </p>
          </div>
        </div>
      </section>

      {/* Three Technology Cards */}
      <section className="py-16 bg-white border-y border-invitro-sage/20">
        <div className="container mx-auto px-6 max-w-6xl">
          <h2 className="text-3xl font-bold text-invitro-charcoal mb-10 text-center">
            Extraction Technologies
          </h2>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Solvent Extraction */}
            <div className="bg-invitro-white border border-invitro-sage/30 rounded-lg p-7 flex flex-col">
              <span className="text-xs font-bold uppercase tracking-wider text-invitro-amber mb-2">
                2 × 0.5-Tonne Batch Units
              </span>
              <h3 className="text-xl font-bold text-invitro-green mb-3">
                Solvent Extraction
              </h3>
              <p className="text-sm text-invitro-charcoal/80 mb-5 leading-relaxed">
                Maceration and percolation of pulverised botanical material, followed by bag
                filtration, centrifugal separation, and reduced-pressure rotary evaporation to yield
                oleoresins and viscous extracts.
              </p>
              <div className="mt-auto pt-4 border-t border-invitro-sage/20">
                <div className="text-xs font-semibold uppercase tracking-wider text-invitro-charcoal mb-2">
                  Approved Solvents
                </div>
                <ul className="space-y-1.5 text-sm text-invitro-charcoal/85">
                  <li>• Ethanol (96% &amp; 70%)</li>
                  <li>• Hexane (non-polar lipophilic actives)</li>
                  <li>• Ethyl Acetate</li>
                  <li>• Water (aqueous extraction)</li>
                  <li>• Methanol (laboratory / R&amp;D scale only)</li>
                </ul>
              </div>
            </div>

            {/* Supercritical CO2 */}
            <div className="bg-invitro-green text-invitro-white border border-invitro-amber/50 rounded-lg p-7 flex flex-col shadow-md">
              <span className="text-xs font-bold uppercase tracking-wider text-invitro-amber mb-2">
                Above 73.8 bar &amp; 31.1°C
              </span>
              <h3 className="text-xl font-bold mb-3">
                Supercritical CO₂ Extraction (SFE)
              </h3>
              <p className="text-sm text-invitro-white/85 mb-5 leading-relaxed">
                Solvent-residue-free extraction combining liquid-like density and gas-like
                diffusivity for thermolabile, oxidation-sensitive bioactives with automated pressure,
                co-solvent injection, and multi-stage fractionation.
              </p>
              <div className="mt-auto pt-4 border-t border-invitro-white/15">
                <div className="text-xs font-semibold uppercase tracking-wider text-invitro-amber mb-2">
                  Key SFE Products
                </div>
                <ul className="space-y-1.5 text-sm text-invitro-white/90">
                  <li>• CO₂ spice extracts (pepper, ginger, turmeric)</li>
                  <li>• Functional mushroom extracts (Reishi, Lion&apos;s Mane, Chaga)</li>
                  <li>• Hemp / cannabis extracts</li>
                  <li>• Lycopene (tomato) &amp; Astaxanthin (marine)</li>
                  <li>• Specialty essential fatty acid concentrates</li>
                </ul>
              </div>
            </div>

            {/* Steam Distillation */}
            <div className="bg-invitro-white border border-invitro-sage/30 rounded-lg p-7 flex flex-col">
              <span className="text-xs font-bold uppercase tracking-wider text-invitro-amber mb-2">
                2 × 1.0-Tonne Units
              </span>
              <h3 className="text-xl font-bold text-invitro-green mb-3">
                Steam Distillation
              </h3>
              <p className="text-sm text-invitro-charcoal/80 mb-5 leading-relaxed">
                Steam passed through aromatic herbs and spices vaporises volatile aromatic
                compounds, which are condensed and separated cleanly via Florentine flasks.
              </p>
              <div className="mt-auto pt-4 border-t border-invitro-sage/20">
                <div className="text-xs font-semibold uppercase tracking-wider text-invitro-charcoal mb-2">
                  Output Grades
                </div>
                <ul className="space-y-1.5 text-sm text-invitro-charcoal/85">
                  <li>• Food-grade aromatic oils</li>
                  <li>• Pharmaceutical-grade botanical essences</li>
                  <li>• Export-quality standardized terpenes</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Quality & Traceability Strip */}
      <section className="py-10 bg-invitro-charcoal text-invitro-white">
        <div className="container mx-auto px-6 max-w-5xl flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <div className="text-xs font-bold uppercase tracking-widest text-invitro-amber mb-1">
              On-Site QA / QC Analytical Suite
            </div>
            <p className="text-sm md:text-base text-invitro-white/85">
              Full raw-material-to-finished-extract traceability via <strong>HPLC</strong>,{' '}
              <strong>Gas Chromatography (GC)</strong>, and <strong>Mass Spectrometry</strong>,
              aligned with ISO 22000, GMP, and FSSAI standards.
            </p>
          </div>
          <div className="flex gap-3 shrink-0">
            {['HPLC', 'GC', 'Mass Spec'].map((badge) => (
              <span
                key={badge}
                className="px-3.5 py-1.5 rounded border border-invitro-amber/50 text-invitro-amber text-xs font-bold uppercase tracking-wider"
              >
                {badge}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* 8 Essential Oils Catalogue */}
      <section className="py-16 bg-invitro-white">
        <div className="container mx-auto px-6">
          <h2 className="text-3xl font-bold text-invitro-charcoal mb-3 text-center">
            Essential Oil Catalogue
          </h2>
          <p className="text-center text-invitro-charcoal/75 mb-10">
            8 steam-distilled pure botanical aromatic essences with verified key marker compounds.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {ESSENTIAL_OILS.map((oil) => (
              <ProductCard key={oil.id} product={oil} />
            ))}
          </div>
        </div>
      </section>

      {/* Value-Added Line */}
      <section className="py-16 bg-white border-t border-invitro-sage/20">
        <div className="container mx-auto px-6 max-w-5xl">
          <h2 className="text-3xl font-bold text-invitro-charcoal mb-3 text-center">
            Value-Added Product Line
          </h2>
          <p className="text-center text-invitro-charcoal/75 mb-10">
            20+ downstream formats engineered for nutraceutical, cosmetic, and food &amp; beverage
            formulators.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {VALUE_ADDED_ITEMS.map((item) => (
              <div
                key={item.title}
                className="p-6 rounded-lg bg-invitro-white border border-invitro-sage/25"
              >
                <h3 className="text-lg font-bold text-invitro-green mb-2">{item.title}</h3>
                <p className="text-sm text-invitro-charcoal/80 leading-relaxed">{item.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </DivisionPageLayout>
  );
}
