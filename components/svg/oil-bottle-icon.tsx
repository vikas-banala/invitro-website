export default function OilBottleIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 100 100" className={className} fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {/* Sprig */}
      <path d="M75 35 Q60 55 45 80" />
      <circle cx="70" cy="45" r="3" fill="currentColor" />
      <circle cx="62" cy="55" r="3" fill="currentColor" />
      <circle cx="55" cy="65" r="3" fill="currentColor" />
      {/* Droplet */}
      <path d="M30 35 C25 45 35 50 35 45 C35 40 30 35 30 35" fill="currentColor" />
      {/* Bottle */}
      <path d="M40 20 L60 20 L60 28 L65 38 L65 85 L35 85 L35 38 L40 28 Z" fill="currentColor" fillOpacity="0.1" />
      {/* Label */}
      <path d="M40 45 L60 45 L60 75 L40 75 Z" />
      <path d="M45 55 L55 55 M45 60 L55 60 M45 65 L50 65" strokeWidth="2" />
    </svg>
  )
}
