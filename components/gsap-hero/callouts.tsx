import React from "react";
import { SUBJECTS } from "../../lib/hero/subjects";
export default function Callouts({ slug, activeSubject }: { slug: string, activeSubject: string }) {
  const active = activeSubject === slug;
  return (
    <div className={`sign-container sign-${slug} ${active ? "active" : ""}`}>
      {SUBJECTS[slug as keyof typeof SUBJECTS].labels.map((lbl, i) => (
        <React.Fragment key={i}>
          <div className={`sign sign-${i + 1}`}>
            <div className="text-sign" data-direction={lbl.direction}>{lbl.text}</div>
          </div>
          <canvas className="line" width="654.4" height="654.4" data-end-x={lbl.endX} data-end-y={lbl.endY} />
        </React.Fragment>
      ))}
    </div>
  );
}
