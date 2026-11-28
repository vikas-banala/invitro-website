"use client";

import { useInView } from "@/lib/use-in-view";

export function AboutSection() {
  const { ref, visible } = useInView<HTMLElement>();

  return (
    <section
      ref={ref}
      id="about"
      className={`content-section${visible ? " is-visible" : ""}`}
    >
      <div className="section-kicker">About</div>
      <h2>One laboratory, five living disciplines.</h2>
      <p className="section-copy">
        INVITRO combines plant science, mycology, controlled cultivation,
        nano-formulation, and extraction technology to develop high-value
        biological materials. We work from sterile culture through harvest and
        refinement, so each batch can be traced to its starting line.
      </p>
    </section>
  );
}
