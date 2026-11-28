"use client";

import { CAPABILITY_BLOCKS } from "@/lib/biology";
import { BioIllustration } from "@/components/svg/bio-illustration";
import { useInView } from "@/lib/use-in-view";

export function CapabilitiesSection() {
  const { ref, visible } = useInView<HTMLElement>();

  return (
    <section
      ref={ref}
      id="capabilities"
      className={`content-section capabilities${visible ? " is-visible" : ""}`}
    >
      <div className="section-kicker">Capabilities</div>
      <h2>Four practices, one production loop.</h2>
      <div className="capability-grid">
        {CAPABILITY_BLOCKS.map((item) => (
          <article key={item.id} className="capability-card">
            <BioIllustration id={item.id} />
            <h3>{item.name}</h3>
            <p>{item.copy}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
