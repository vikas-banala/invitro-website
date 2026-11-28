export default function OilBottleXray({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 100 100" className={className} fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      {/* Callouts */}
      <path d="M40 20 L20 15 M60 50 L85 50 M45 80 L20 85" stroke="#87A987" strokeDasharray="2 2" />
      
      {/* Bottle Wireframe */}
      <path d="M40 20 L60 20 L60 30 L70 40 L70 90 L30 90 L30 40 L40 30 Z" stroke="#1A4331" strokeWidth="2" strokeDasharray="5 3" />
      
      {/* Inner Droplets / Compound Extraction visualization */}
      <path d="M50 35 C40 50 60 50 50 70 C40 90 60 90 50 35" stroke="#D99B58" fill="rgba(217, 155, 88, 0.2)" strokeWidth="2" />
      <circle cx="50" cy="80" r="3" fill="#D99B58" />
      <circle cx="45" cy="70" r="2" fill="#D99B58" />
      <circle cx="55" cy="65" r="2.5" fill="#D99B58" />
      
      {/* Sprig X-ray */}
      <path d="M70 30 Q50 60 35 90" stroke="#87A987" strokeWidth="2" />
      <circle cx="65" cy="40" r="3" fill="none" stroke="#1A4331" />
      <circle cx="55" cy="55" r="3" fill="none" stroke="#1A4331" />
      <circle cx="45" cy="70" r="3" fill="none" stroke="#1A4331" />
    </svg>
  )
}
