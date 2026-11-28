import React from "react";
export default function Node({ slug, activeSubject }: { slug: string, activeSubject: string }) {
  return (
    <>
      <div className={`magnet-label magnet-label-${slug} ${activeSubject === slug ? "active" : ""}`} data-id={`${slug}-min`}>
        <div className={`block block-drag ${slug} ${activeSubject === slug ? "active" : ""}`} data-id={`${slug}-min`}>
          <svg viewBox="0 0 76 76" width="76" height="76">
            <circle className="circle-second-block" cx="38" cy="38" r="37" />
            <circle className={`${slug}-min`} cx="38" cy="38" r="10" />
          </svg>
        </div>
      </div>
      <div className={`drag-text drag-text-${slug}`}>
        <span>drag a subject <span>drag to<br/>the center</span></span>
      </div>
      <div className={`magnet-btn magnet-btn-${slug}`} data-id={`${slug}-min`}>
        <svg viewBox="0 0 76 76" width="76" height="76">
          <circle className="circle-first-block" cx="38" cy="38" r="37" />
        </svg>
      </div>
    </>
  );
}
