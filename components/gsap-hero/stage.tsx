import React from "react";
import OrbitFrame from "./orbit-frame";
import SubjectCanvas from "./subject-canvas";
import Node from "./node";
import Callouts from "./callouts";
import TextPanel from "./text-panel";
import { SLUGS } from "../../lib/hero/subjects";

interface StageProps {
  activeSubject: string;
  setActiveSubject?: (subject: string) => void;
}

export default function Stage({ activeSubject }: StageProps) {
  return (
    <div className="drag-container">
      <OrbitFrame />
      
      <div className="circle-bg" />
      <div className="circle-anim-1 hidden" />
      <div className="circle-anim-2 hidden" />
      <div className="circle-anim-3 hidden" />
      
      {SLUGS.map((slug) => (
        <Node key={slug} slug={slug} activeSubject={activeSubject} />
      ))}
      
      <SubjectCanvas />
      
      {SLUGS.map((slug) => (
        <Callouts key={slug} slug={slug} activeSubject={activeSubject} />
      ))}
      
      {SLUGS.map((slug) => (
        <TextPanel key={slug} slug={slug} activeSubject={activeSubject} />
      ))}
    </div>
  );
}
