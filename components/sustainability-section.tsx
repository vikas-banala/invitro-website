"use client";

import { useInView } from "@/lib/use-in-view";

const POINTS = [
  {
    title: "Controlled environments",
    copy: "Culture rooms and fruiting chambers replace open-field variability with measured light, humidity, and sterile air.",
  },
  {
    title: "Resource efficiency",
    copy: "Small volumes of media and substrate produce high-density biological material without expanding agricultural acreage.",
  },
  {
    title: "Reduced agricultural waste",
    copy: "Spent substrate and unused plant tissue are returned to compost streams wherever the process allows.",
  },
  {
    title: "Responsible sourcing",
    copy: "Starter cultures are documented, and wild collection is limited to verified, non-threatened accessions.",
  },
  {
    title: "Circular biological systems",
    copy: "Extract residues and biomass leftovers feed the next cultivation cycle whenever quality standards permit.",
  },
];

export function SustainabilitySection() {
  const { ref, visible } = useInView<HTMLElement>();

  return (
    <section
      ref={ref}
      id="sustainability"
      className={`content-section sustainability${visible ? " is-visible" : ""}`}
    >
      <div className="section-kicker">Sustainability</div>
      <h2>A laboratory that treats biology as a closed loop.</h2>
      <div className="sustain-grid">
        {POINTS.map((point) => (
          <article key={point.title}>
            <h3>{point.title}</h3>
            <p>{point.copy}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
