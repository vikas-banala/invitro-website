export default function TissueCultureXray({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 100 100" className={className} fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      {/* Exploded Callout Lines */}
      <path d="M60 20 L80 15 M70 50 L90 50 M60 75 L80 85" stroke="#87A987" strokeDasharray="2 2" />
      <circle cx="80" cy="15" r="2" fill="#87A987" />
      <circle cx="90" cy="50" r="2" fill="#87A987" />
      <circle cx="80" cy="85" r="2" fill="#87A987" />
      
      {/* Outer Flask X-Ray (transparent blueish/greenish) */}
      <path d="M40 10 L40 60 C40 80 60 80 60 60 L60 10" stroke="#1A4331" strokeWidth="2" strokeDasharray="4 2" />
      
      {/* Inner Exploded Elements */}
      {/* DNA Helix / Roots detailed */}
      <path d="M50 85 Q45 80 50 75 T50 65 T50 55" stroke="#D99B58" strokeWidth="2" />
      <path d="M47 80 L53 78 M47 70 L53 68 M47 60 L53 58" stroke="#D99B58" strokeWidth="1" />
      
      {/* Exploded Leaves */}
      <path d="M50 55 Q30 35 50 20 Q55 40 50 55" fill="#87A987" fillOpacity="0.3" stroke="#1A4331" />
      <path d="M50 50 Q70 30 50 15 Q45 35 50 50" fill="#1A4331" fillOpacity="0.1" stroke="#1A4331" />
      <path d="M50 55 L50 15" stroke="#1A4331" strokeDasharray="1 3" />
      
      {/* Gel Layer wireframe */}
      <path d="M42 60 Q50 55 58 60 L58 65 C58 75 42 75 42 65 Z" stroke="#D99B58" fill="none" />
    </svg>
  )
}
