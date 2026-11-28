'use client';

import { useState } from 'react';
import DivisionPageLayout from '@/components/division-page-layout';
import ProductCard from '@/components/product-card';
import { PTC_PRODUCTS, PTC_PROTOCOLS } from '@/lib/catalog-data';

const PROTOCOL_TABS = Object.keys(PTC_PROTOCOLS);
const CATALOG_FILTERS = ['All', 'Ornamental Foliage', 'Orchids', 'Agro/Fruit Crops', 'Specialty'];

export default function PlantTissueCulturePage() {
  const [activeTab, setActiveTab] = useState(PROTOCOL_TABS[0]);
  const [activeFilter, setActiveFilter] = useState('All');

  const filteredProducts =
    activeFilter === 'All'
      ? PTC_PRODUCTS
      : PTC_PRODUCTS.filter((p) => p.category === activeFilter);

  const activeProtocol = PTC_PROTOCOLS[activeTab];

  return (
    <DivisionPageLayout
      eyebrow="Division 03 · Micro-Propagation"
      title="Plant Tissue Culture"
      vision="South Asia's center of excellence in commercial plant micro-propagation, supplying genetically superior, 100% disease-free botanical clones."
      stats={[
        { value: '74+', label: 'Standardized Protocols' },
        { value: '20M', label: 'Plantlets / Year' },
        { value: '12', label: 'Laminar Flow Workstations' },
        { value: '200,000', label: 'Culture Bottles' },
        { value: 'ISO Class 5', label: 'Cleanroom Laboratory' },
      ]}
    >
      {/* What is PTC */}
      <section className="py-16 bg-invitro-white">
        <div className="container mx-auto px-6 max-w-4xl">
          <h2 className="text-3xl font-bold text-invitro-green mb-6">
            What is Plant Tissue Culture?
          </h2>
          <div className="space-y-4 text-invitro-charcoal/85 leading-relaxed">
            <p>
              Plant Tissue Culture (PTC), or in-vitro micro-propagation, cultures plant cells, tissues,
              or organs (explants) under sterile, aseptic conditions on a defined nutrient medium
              containing essential macro/micronutrients, vitamins, carbon sources (sucrose), and plant
              growth regulators (auxins and cytokinins).
            </p>
            <p>
              The biological foundation rests upon <strong>cellular totipotency</strong>—the
              capability of an individual plant cell to regenerate into an entire, true-to-type fertile
              plant under controlled cleanroom photoperiods.
            </p>
          </div>
        </div>
      </section>

      {/* Comparison Table */}
      <section className="py-16 bg-white border-y border-invitro-sage/20">
        <div className="container mx-auto px-6 max-w-4xl">
          <h2 className="text-3xl font-bold text-invitro-charcoal mb-8 text-center">
            Conventional vs. In-Vitro Propagation
          </h2>
          <div className="overflow-x-auto rounded-lg border border-invitro-sage/30">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-invitro-green text-invitro-white">
                  <th className="py-4 px-6 font-semibold">Parameter</th>
                  <th className="py-4 px-6 font-semibold">Conventional Propagation</th>
                  <th className="py-4 px-6 font-semibold text-invitro-amber">In-Vitro Micro-Propagation</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-invitro-sage/20 text-sm md:text-base">
                <tr>
                  <td className="py-4 px-6 font-semibold text-invitro-charcoal">Multiplication Rate</td>
                  <td className="py-4 px-6 text-invitro-charcoal/75">1:5 – 1:10 annually</td>
                  <td className="py-4 px-6 font-semibold text-invitro-green">1:1,000,000 a year</td>
                </tr>
                <tr className="bg-invitro-white/50">
                  <td className="py-4 px-6 font-semibold text-invitro-charcoal">Seasonality</td>
                  <td className="py-4 px-6 text-invitro-charcoal/75">Seasonal</td>
                  <td className="py-4 px-6 font-semibold text-invitro-green">Year-round</td>
                </tr>
                <tr>
                  <td className="py-4 px-6 font-semibold text-invitro-charcoal">Pathogens</td>
                  <td className="py-4 px-6 text-invitro-charcoal/75">Transmitted across generations</td>
                  <td className="py-4 px-6 font-semibold text-invitro-green">Pathogen-free (meristem tip isolation)</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Protocol Repository */}
      <section className="py-16 bg-invitro-white">
        <div className="container mx-auto px-6 max-w-5xl">
          <h2 className="text-3xl font-bold text-invitro-charcoal mb-3 text-center">
            Validated Protocol Repository (74+)
          </h2>
          <p className="text-center text-invitro-charcoal/75 mb-8">
            Proprietary in-vitro protocols across four major botanical sectors.
          </p>

          <div className="flex flex-wrap justify-center gap-2 mb-8">
            {PROTOCOL_TABS.map((tab) => (
              <button
                key={tab}
                type="button"
                onClick={() => setActiveTab(tab)}
                className={`px-4 py-2 rounded text-sm font-semibold transition-colors ${
                  activeTab === tab
                    ? 'bg-invitro-green text-invitro-white'
                    : 'bg-white text-invitro-charcoal border border-invitro-sage/30 hover:border-invitro-amber'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>

          <div className="bg-white border border-invitro-sage/30 rounded-lg p-6 md:p-8">
            <h3 className="text-xl font-bold text-invitro-green mb-1">{activeProtocol.title}</h3>
            <p className="text-sm text-invitro-charcoal/75 mb-6">{activeProtocol.subtitle}</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
              {activeProtocol.species.map((sp) => (
                <div
                  key={sp}
                  className="px-4 py-2.5 rounded bg-invitro-white border border-invitro-sage/20 text-sm font-medium text-invitro-charcoal"
                >
                  {sp}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 26-Product Catalogue */}
      <section className="py-16 bg-white border-t border-invitro-sage/20">
        <div className="container mx-auto px-6">
          <h2 className="text-3xl font-bold text-invitro-charcoal mb-3 text-center">
            Tissue Culture Catalogue
          </h2>
          <p className="text-center text-invitro-charcoal/75 mb-8">
            26 certified disease-free clonal cultivars and agro-crops.
          </p>

          <div className="flex flex-wrap justify-center gap-2 mb-10">
            {CATALOG_FILTERS.map((filter) => (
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
    </DivisionPageLayout>
  );
}
