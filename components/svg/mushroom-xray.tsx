export default function MushroomXray({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 100 100" className={className} fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      {/* Callouts */}
      <path d="M35 30 L15 20 M65 30 L85 20 M50 70 L80 80" stroke="#87A987" strokeDasharray="2 2" />
      
      {/* Cap wireframe */}
      <path d="M20 45 C20 10 80 10 80 45 Z" stroke="#1A4331" strokeWidth="2" fill="none" />
      
      {/* Spore / Gills X-ray structure */}
      <path d="M30 45 L40 25 M40 45 L45 20 M50 45 L50 15 M60 45 L55 20 M70 45 L60 25" stroke="#D99B58" strokeWidth="1" />
      <circle cx="45" cy="35" r="1.5" fill="#D99B58" />
      <circle cx="55" cy="35" r="1.5" fill="#D99B58" />
      <circle cx="50" cy="25" r="1.5" fill="#D99B58" />
      
      {/* Stem wireframe */}
      <path d="M42 45 L42 80 Q50 90 58 80 L58 45" stroke="#1A4331" strokeDasharray="4 4" />
      <path d="M50 45 L50 80" stroke="#87A987" strokeWidth="1" />
      
      {/* Mycelium Network (Roots) */}
      <path d="M42 80 Q30 85 20 95 M45 82 Q40 90 45 95 M58 80 Q70 85 80 95 M55 82 Q60 90 55 95" stroke="#D99B58" strokeWidth="1.5" />
    </svg>
  )
}
