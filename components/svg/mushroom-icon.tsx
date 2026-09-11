export default function MushroomIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 100 100" className={className} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {/* Substrate/ground */}
      <path d="M25 80 Q50 85 75 80 Q70 88 50 88 Q30 88 25 80" fill="#2F3330" fillOpacity="0.1" stroke="#1A4331" strokeWidth="3" />
      <circle cx="35" cy="84" r="1" fill="#1A4331" />
      <circle cx="65" cy="83" r="1.5" fill="#1A4331" />
      <circle cx="50" cy="85" r="1" fill="#1A4331" />

      {/* Small mushroom left */}
      <path d="M30 65 L30 80 Q32 82 34 80 L34 65" fill="#F7F5F0" stroke="#1A4331" strokeWidth="2" />
      <path d="M22 65 C22 55 42 55 42 65 Z" fill="#D99B58" fillOpacity="0.8" stroke="#1A4331" strokeWidth="2" />
      <path d="M28 65 L30 62 M32 65 L32 61 M36 65 L34 62" stroke="#1A4331" strokeWidth="1" />

      {/* Main mushroom center */}
      <path d="M42 50 L42 82 Q50 86 58 82 L58 50" fill="#F7F5F0" stroke="#1A4331" strokeWidth="3" />
      {/* Gills */}
      <path d="M35 50 L42 43 M45 50 L48 40 M55 50 L52 40 M65 50 L58 43" stroke="#1A4331" strokeWidth="1.5" />
      <path d="M25 50 C25 20 75 20 75 50 Z" fill="#87A987" fillOpacity="0.9" stroke="#1A4331" strokeWidth="3" />
      {/* Spots */}
      <circle cx="40" cy="35" r="4" fill="#F7F5F0" stroke="none" />
      <circle cx="55" cy="30" r="3" fill="#F7F5F0" stroke="none" />
      <circle cx="65" cy="42" r="2.5" fill="#F7F5F0" stroke="none" />
      <circle cx="32" cy="44" r="2" fill="#F7F5F0" stroke="none" />
      <circle cx="50" cy="40" r="5" fill="#F7F5F0" stroke="none" />

      {/* Medium mushroom right */}
      <path d="M68 60 L65 80 Q70 82 72 80 L72 60" fill="#F7F5F0" stroke="#1A4331" strokeWidth="2" />
      <path d="M60 60 C60 45 80 45 80 60 Z" fill="#D99B58" fillOpacity="0.9" stroke="#1A4331" strokeWidth="2" />
      <path d="M63 60 L66 57 M69 60 L68 55 M75 60 L72 57" stroke="#1A4331" strokeWidth="1" />
    </svg>
  )
}
