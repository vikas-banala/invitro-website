"use client";

import { PROCESS_STEPS } from "@/lib/biology";
import { useInView } from "@/lib/use-in-view";

export function ProcessSection() {
  const { ref, visible } = useInView<HTMLElement>();

  return (
    <section
      ref={ref}
      id="research"
      className={`content-section process${visible ? " is-visible" : ""}`}
    >
      <div className="section-kicker">Research</div>
      <h2>From selected line to applied material.</h2>
      <ol className="process-track">
        {PROCESS_STEPS.map((step, index) => (
          <li key={step} style={{ transitionDelay: `${index * 70}ms` }}>
            <span className="process-index">{String(index + 1).padStart(2, "0")}</span>
            <span className="process-name">{step}</span>
          </li>
        ))}
      </ol>
    </section>
  );
}
