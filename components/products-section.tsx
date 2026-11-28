"use client";

import { PRODUCTS } from "@/lib/biology";
import { useInView } from "@/lib/use-in-view";

export function ProductsSection() {
  const { ref, visible } = useInView<HTMLElement>();

  return (
    <section
      ref={ref}
      id="products"
      className={`content-section products${visible ? " is-visible" : ""}`}
    >
      <div className="section-kicker">Products</div>
      <h2>Materials for partners, not prescriptions.</h2>
      <p className="section-copy">
        INVITRO supplies biological ingredients and intermediates. We do not
        market medicines or make therapeutic claims.
      </p>
      <ul className="product-list">
        {PRODUCTS.map((product) => (
          <li key={product.name}>
            <h3>{product.name}</h3>
            <p>{product.copy}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
