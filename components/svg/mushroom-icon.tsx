export default function MushroomIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 100 100" className={className} fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {/* Main mushroom cap */}
      <path d="M25 50 C25 25 75 25 75 50 Z" fill="currentColor" fillOpacity="0.1" />
      {/* Gills */}
      <path d="M35 50 L40 45 M50 50 L50 43 M65 50 L60 45" strokeWidth="2" />
      {/* Stem */}
      <path d="M42 50 L42 75 Q50 80 58 75 L58 50" fill="currentColor" fillOpacity="0.1" />
      {/* Small mushroom cap */}
      <path d="M65 65 C65 50 85 50 85 65 Z" fill="currentColor" fillOpacity="0.1" />
      {/* Small stem */}
      <path d="M72 65 L72 75 Q75 78 78 75 L78 65" />
      {/* Substrate/ground */}
      <path d="M20 78 Q50 85 80 78" />
    </svg>
  )
}
