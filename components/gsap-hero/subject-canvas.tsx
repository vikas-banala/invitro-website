import React from "react";

export default function SubjectCanvas() {
  return (
    <svg className="big" viewBox="0 0 654 654">
      <circle id="circle" cx="326" cy="326" r="107.8" />
      
      <path className="st1" id="tissue-path" d="M327,150 C370,150 400,200 400,280 C400,360 370,410 327,410 C284,410 254,360 254,280 C254,200 284,150 327,150 Z" />
      <path id="mushroom-path" style={{ opacity: 0 }} d="M327,160 C380,160 410,210 410,290 C410,370 380,420 327,420 C274,420 244,370 244,290 C244,210 274,160 327,160 Z" />
      <path id="nanogel-path" style={{ opacity: 0 }} d="M327,140 C360,140 390,190 390,270 C390,350 360,400 327,400 C294,400 264,350 264,270 C264,190 294,140 327,140 Z" />
      <path id="oil-path" style={{ opacity: 0 }} d="M327,170 C390,170 420,220 420,300 C420,380 390,430 327,430 C264,430 234,380 234,300 C234,220 264,170 327,170 Z" />

      <g className="tissue-bones on">
        <path className="st5" d="M327,180 L327,380 M280,250 L370,250" />
        <circle className="st4" cx="327" cy="180" r="2.6" />
        <circle className="st4" cx="327" cy="380" r="2.6" />
        <circle className="st4" cx="280" cy="250" r="2.6" />
        <circle className="st4" cx="370" cy="250" r="2.6" />
      </g>
      <g className="mushroom-bones">
        <path className="st5" d="M327,190 L327,390 M270,260 L380,260" />
        <circle className="st4" cx="327" cy="190" r="2.6" />
        <circle className="st4" cx="327" cy="390" r="2.6" />
        <circle className="st4" cx="270" cy="260" r="2.6" />
        <circle className="st4" cx="380" cy="260" r="2.6" />
      </g>
      <g className="nanogel-bones">
        <path className="st5" d="M327,170 L327,370 M290,240 L360,240" />
        <circle className="st4" cx="327" cy="170" r="2.6" />
        <circle className="st4" cx="327" cy="370" r="2.6" />
        <circle className="st4" cx="290" cy="240" r="2.6" />
        <circle className="st4" cx="360" cy="240" r="2.6" />
      </g>
      <g className="oil-bones">
        <path className="st5" d="M327,200 L327,400 M260,270 L390,270" />
        <circle className="st4" cx="327" cy="200" r="2.6" />
        <circle className="st4" cx="327" cy="400" r="2.6" />
        <circle className="st4" cx="260" cy="270" r="2.6" />
        <circle className="st4" cx="390" cy="270" r="2.6" />
      </g>
    </svg>
  );
}
