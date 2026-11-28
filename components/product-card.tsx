'use client';

import { ProductItem } from '@/lib/catalog-data';
import { triggerEnquiry } from './division-page-layout';

interface ProductCardProps {
  product: ProductItem;
}

export default function ProductCard({ product }: ProductCardProps) {
  return (
    <div className="bg-white border border-invitro-sage/25 rounded-lg overflow-hidden flex flex-col hover:border-invitro-amber transition-colors shadow-sm">
      <div className="aspect-[4/3] w-full bg-invitro-sage/10 overflow-hidden relative">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={product.image}
          alt={product.name}
          loading="lazy"
          className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
        />
        {product.featured && (
          <span className="absolute top-3 left-3 px-2.5 py-1 text-xs font-bold uppercase tracking-wider rounded bg-invitro-amber text-invitro-charcoal">
            Special Innovation
          </span>
        )}
      </div>

      <div className="p-5 flex-1 flex flex-col">
        <h3 className="text-lg font-bold text-invitro-green leading-snug">
          {product.name}
        </h3>
        <p className="text-xs italic text-invitro-sage mt-0.5 mb-3">
          {product.scientificName}
        </p>
        <p className="text-sm text-invitro-charcoal/80 line-clamp-2 mb-4 flex-1">
          {product.description}
        </p>

        {product.tags && product.tags.length > 0 && (
          <div className="flex flex-wrap gap-1.5 mb-4">
            {product.tags.map((tag) => (
              <span
                key={tag}
                className="px-2 py-0.5 text-xs rounded bg-invitro-white border border-invitro-sage/30 text-invitro-charcoal"
              >
                {tag}
              </span>
            ))}
          </div>
        )}

        <button
          type="button"
          onClick={() => triggerEnquiry(product.name)}
          className="w-full py-2 px-4 rounded border border-invitro-green text-invitro-green font-semibold text-sm hover:bg-invitro-green hover:text-invitro-white transition-colors"
        >
          Enquire
        </button>
      </div>
    </div>
  );
}
