import React, { useEffect, useRef } from "react";
import { SUBJECTS } from "../../lib/hero/subjects";

export default function TextPanel({ slug, activeSubject }: { slug: string, activeSubject: string }) {
  const active = activeSubject === slug;
  const subj = SUBJECTS[slug as keyof typeof SUBJECTS];
  const titleRef = useRef<HTMLDivElement>(null);
  
  useEffect(() => {
    if (active && titleRef.current) {
      let i = 0;
      const t = subj.title;
      titleRef.current.textContent = "";
      titleRef.current.parentElement?.classList.add("typing");
      const id = setInterval(() => {
        titleRef.current!.textContent = t.slice(0, ++i);
        if (i >= t.length) {
          clearInterval(id);
          titleRef.current!.parentElement?.classList.remove("typing");
        }
      }, 50);
      return () => clearInterval(id);
    }
  }, [active, subj.title]);

  return (
    <div className={`text ${slug}-text ${active ? "active" : ""}`}>
      <h2><div className="show" ref={titleRef}>{active ? "" : subj.title}</div></h2>
      <p className={active ? "active" : ""}>{subj.copy}</p>
    </div>
  );
}
