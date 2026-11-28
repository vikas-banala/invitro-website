'use client';

import { useState } from 'react';
import DivisionPageLayout, { triggerEnquiry } from '@/components/division-page-layout';
import ProductCard from '@/components/product-card';
import {
  MUSHROOM_PRODUCTS,
  MUSHROOM_SPECIES_DETAILS,
  type MushroomSpecies,
} from '@/lib/catalog-data';

const FILTERS = ['All', 'Gourmet', 'Medicinal', 'Liquid Spawn'];

export default function MushroomCultivationPage() {
  const [activeFilter, setActiveFilter] = useState('All');
  const [selectedSpecies, setSelectedSpecies] = useState<MushroomSpecies | null>(null);

  const filteredProducts =
    activeFilter === 'All'
      ? MUSHROOM_PRODUCTS
      : MUSHROOM_PRODUCTS.filter((p) => p.category === activeFilter);

  return (
    <DivisionPageLayout
      eyebrow="Division 01 · Mycology & Liquid Spawn"
      title="Mushroom Cultivation"
      vision="India's leading producer of premium medicinal mushrooms and mushroom-based nutraceuticals."
      chips={['Sports Nutrition', 'Immune Support', 'Anti-aging & Vitality']}
      stats={[
        { value: '15', label: 'Cultivated Strains & Spawn' },
        { value: '+60%', label: 'Faster Liquid Colonization' },
        { value: '8', label: 'Standardized Species Profiles' },
        { value: '0%', label: 'Grain Contamination Vector' },
        { value: 'Year-Round', label: 'Controlled Fruiting Chambers' },
      ]}
    >
      {/* Featured Banner: Mushroom Liquid Spawn */}
      <section className="py-14 bg-invitro-white">
        <div className="container mx-auto px-6 max-w-5xl">
          <div className="bg-invitro-green text-invitro-white rounded-xl p-8 md:p-10 grid grid-cols-1 md:grid-cols-3 gap-8 items-center border border-invitro-amber/40 shadow-lg">
            <div className="md:col-span-2">
              <span className="inline-block px-3 py-1 rounded text-xs font-bold uppercase tracking-wider bg-invitro-amber text-invitro-charcoal mb-3">
                Special Laboratory Innovation
              </span>
              <h2 className="text-2xl md:text-3xl font-bold mb-3">
                Mushroom Liquid Spawn (All Varieties)
              </h2>
              <p className="text-invitro-white/85 leading-relaxed mb-5">
                Developed in proprietary liquid media under continuous micro-aeration, our pure,
                pathogen-free liquid inoculant <strong>accelerates colonization by up to 60%</strong>{' '}
                and <strong>eliminates grain contamination</strong> across Oyster, Shiitake, Enoki,
                Ganoderma, Lion&apos;s Mane, and Cordyceps strains.
              </p>
              <button
                type="button"
                onClick={() => triggerEnquiry('Mushroom Liquid Spawn (All Varieties)')}
                className="px-6 py-2.5 rounded bg-invitro-amber text-invitro-charcoal font-bold text-sm hover:bg-white transition-colors"
              >
                Enquire About Liquid Spawn
              </button>
            </div>
            <div className="grid grid-cols-2 gap-3">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/images/catalog/image15.jpeg"
                alt="Mushroom Liquid Spawn Flask 1"
                className="rounded-lg aspect-[3/4] object-cover border border-invitro-white/20"
              />
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/images/catalog/image16.jpeg"
                alt="Mushroom Liquid Spawn Flask 2"
                className="rounded-lg aspect-[3/4] object-cover border border-invitro-white/20"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 15-Product Strain Catalogue */}
      <section className="py-16 bg-white border-y border-invitro-sage/20">
        <div className="container mx-auto px-6">
          <h2 className="text-3xl font-bold text-invitro-charcoal mb-3 text-center">
            Strain &amp; Spawn Catalogue
          </h2>
          <p className="text-center text-invitro-charcoal/75 mb-8">
            15 gourmet and medicinal fungal cultivars plus master liquid spawn.
          </p>

          <div className="flex flex-wrap justify-center gap-2 mb-10">
            {FILTERS.map((filter) => (
              <button
                key={filter}
                type="button"
                onClick={() => setActiveFilter(filter)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                  activeFilter === filter
                    ? 'bg-invitro-amber text-invitro-charcoal font-bold'
                    : 'bg-invitro-white text-invitro-charcoal border border-invitro-sage/30 hover:border-invitro-green'
                }`}
              >
                {filter}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* 8 Species Technical Profiles */}
      <section className="py-16 bg-invitro-white">
        <div className="container mx-auto px-6">
          <h2 className="text-3xl font-bold text-invitro-charcoal mb-3 text-center">
            Species Cultivation &amp; Compound Profiles
          </h2>
          <p className="text-center text-invitro-charcoal/75 mb-10">
            Select any species to view full morphology, active compounds, and growing parameters.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {MUSHROOM_SPECIES_DETAILS.map((sp) => (
              <button
                key={sp.id}
                type="button"
                onClick={() => setSelectedSpecies(sp)}
                className="text-left bg-white border border-invitro-sage/30 rounded-lg overflow-hidden hover:border-invitro-amber transition-colors flex flex-col group"
              >
                <div className="aspect-square w-full overflow-hidden bg-invitro-sage/10">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={sp.image}
                    alt={sp.name}
                    loading="lazy"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <div className="p-4 flex-1 flex flex-col">
                  <h3 className="text-lg font-bold text-invitro-green">{sp.name}</h3>
                  <p className="text-xs italic text-invitro-sage mb-3">
                    {sp.commonAndScientific}
                  </p>
                  <div className="mt-auto pt-3 border-t border-invitro-sage/15 flex items-center justify-between text-xs text-invitro-charcoal/80">
                    <span>{sp.temperature}</span>
                    <span className="font-semibold text-invitro-amber">View Details →</span>
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Species Detail Modal */}
      {selectedSpecies && (
        <div
          className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="species-modal-title"
          onClick={() => setSelectedSpecies(null)}
        >
          <div
            className="bg-invitro-white text-invitro-charcoal rounded-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl border border-invitro-sage/30"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative h-64 bg-invitro-charcoal">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={selectedSpecies.image}
                alt={selectedSpecies.name}
                className="w-full h-full object-cover"
              />
              <button
                type="button"
                aria-label="Close modal"
                onClick={() => setSelectedSpecies(null)}
                className="absolute top-3 right-3 w-9 h-9 rounded-full bg-invitro-charcoal/80 text-white flex items-center justify-center hover:bg-invitro-amber hover:text-invitro-charcoal transition-colors"
              >
                ✕
              </button>
            </div>

            <div className="p-6 md:p-8 space-y-5">
              <div>
                <h3 id="species-modal-title" className="text-2xl font-bold text-invitro-green">
                  {selectedSpecies.name}
                </h3>
                <p className="text-sm italic text-invitro-sage">
                  {selectedSpecies.commonAndScientific}
                </p>
              </div>

              {/* Growing Conditions Icon Row */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 bg-white p-4 rounded-lg border border-invitro-sage/25">
                <div className="flex items-center gap-2.5">
                  <svg viewBox="0 0 24 24" className="w-5 h-5 text-invitro-amber shrink-0" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M14 14.76V3.5a2.5 2.5 0 0 0-5 0v11.26a4.5 4.5 0 1 0 5 0z" />
                  </svg>
                  <div>
                    <div className="text-[11px] uppercase tracking-wider text-invitro-sage">Temperature</div>
                    <div className="text-xs font-semibold">{selectedSpecies.temperature}</div>
                  </div>
                </div>
                <div className="flex items-center gap-2.5">
                  <svg viewBox="0 0 24 24" className="w-5 h-5 text-invitro-amber shrink-0" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0z" />
                  </svg>
                  <div>
                    <div className="text-[11px] uppercase tracking-wider text-invitro-sage">Humidity</div>
                    <div className="text-xs font-semibold">{selectedSpecies.humidity}</div>
                  </div>
                </div>
                <div className="flex items-center gap-2.5">
                  <svg viewBox="0 0 24 24" className="w-5 h-5 text-invitro-amber shrink-0" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" />
                  </svg>
                  <div>
                    <div className="text-[11px] uppercase tracking-wider text-invitro-sage">Substrate</div>
                    <div className="text-xs font-semibold">{selectedSpecies.substrate}</div>
                  </div>
                </div>
              </div>

              <div className="space-y-3 text-sm">
                <div>
                  <span className="font-semibold text-invitro-green">Appearance: </span>
                  <span className="text-invitro-charcoal/85">{selectedSpecies.appearance}</span>
                </div>
                <div>
                  <span className="font-semibold text-invitro-green">Wellness &amp; Functional Profile: </span>
                  <span className="text-invitro-charcoal/85">{selectedSpecies.medicinalProperties}</span>
                </div>
                <div>
                  <span className="font-semibold text-invitro-green">Active Compounds: </span>
                  <span className="text-invitro-charcoal/85">{selectedSpecies.activeCompounds}</span>
                </div>
              </div>

              <div className="pt-2 flex gap-3">
                <button
                  type="button"
                  onClick={() => {
                    const name = selectedSpecies.name;
                    setSelectedSpecies(null);
                    triggerEnquiry(name);
                  }}
                  className="flex-1 py-2.5 px-4 rounded bg-invitro-green text-white font-semibold text-sm hover:bg-invitro-amber hover:text-invitro-charcoal transition-colors"
                >
                  Enquire About {selectedSpecies.name}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </DivisionPageLayout>
  );
}
