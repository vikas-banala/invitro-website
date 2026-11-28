import React from "react";
export default function OrbitFrame() {
  return (
    <svg className="frame" viewBox="0 0 654.4 654.4" width="654.4" height="654.4" style={{ position: "absolute", zIndex: 0 }}>
      <path className="arc arc-tl" d="M257.6,16.3C137.6,43.1,43.1,137.6,16.3,257.6"/>
      <path className="arc arc-tr" d="M638.1,257.6c-26.8-120-121.3-214.5-241.3-241.3"/>
      <path className="arc arc-bl" d="M16.3,396.8c26.8,120,121.2,214.5,241.3,241.3"/>
      <g className="dots">
        {/* Placeholder dots */}
      </g>
    </svg>
  );
}
