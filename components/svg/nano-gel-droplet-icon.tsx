export default function NanoGelDropletIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 100 100" className={className} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {/* Outer droplet / gel capsule */}
      <path d="M50 15 C85 50 85 85 50 85 C15 85 15 50 50 15 Z" fill="#87A987" fillOpacity="0.2" stroke="#1A4331" strokeWidth="3" />
      {/* Inner droplet layer */}
      <path d="M50 25 C75 55 75 78 50 78 C25 78 25 55 50 25 Z" fill="#D99B58" fillOpacity="0.1" stroke="#1A4331" strokeWidth="1.5" strokeDasharray="4 4" />
      
      {/* Molecular nodes */}
      {/* Top Node */}
      <circle cx="50" cy="40" r="6" fill="#1A4331" />
      <circle cx="50" cy="40" r="2" fill="#F7F5F0" stroke="none" />
      
      {/* Left Node */}
      <circle cx="35" cy="62" r="7" fill="#87A987" stroke="#1A4331" strokeWidth="2" />
      <circle cx="35" cy="62" r="2" fill="#1A4331" stroke="none" />
      
      {/* Right Node */}
      <circle cx="65" cy="62" r="5" fill="#D99B58" stroke="#1A4331" strokeWidth="2" />
      <circle cx="65" cy="62" r="1.5" fill="#1A4331" stroke="none" />
      
      {/* Bottom Node */}
      <circle cx="50" cy="72" r="4" fill="#2F3330" />
      
      {/* Molecular bonds (connecting lines) */}
      <path d="M45 45 L38 57" stroke="#1A4331" strokeWidth="3" />
      <path d="M55 45 L62 58" stroke="#1A4331" strokeWidth="2" />
      <path d="M41 65 L46 69" stroke="#1A4331" strokeWidth="2" />
      <path d="M54 69 L60 65" stroke="#1A4331" strokeWidth="1.5" />
      <path d="M39 62 L60 62" stroke="#1A4331" strokeWidth="1" strokeDasharray="2 2" />

      {/* Gel highlights */}
      <path d="M30 55 C25 65 30 75 40 80" stroke="#F7F5F0" strokeWidth="3" strokeOpacity="0.8" />
      <path d="M60 25 C65 30 70 35 72 45" stroke="#F7F5F0" strokeWidth="2" strokeOpacity="0.6" />
    </svg>
  )
}
