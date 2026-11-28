export default function TissueCultureIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 100 100" className={className} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {/* Test tube back glass */}
      <path d="M35 20 L35 70 C35 82 65 82 65 70 L65 20" stroke="currentColor" strokeOpacity="0.3" />
      {/* Roots */}
      <path d="M50 80 Q45 85 40 82 M50 80 Q55 86 60 81 M50 75 Q42 79 48 83 M50 75 L50 45" stroke="#1A4331" />
      {/* Nutrient Gel Layer */}
      <path d="M36 65 Q50 62 64 65 L64 70 C64 80 36 80 36 70 Z" fill="#D99B58" fillOpacity="0.2" stroke="none" />
      {/* Leaves with fine linework */}
      <path d="M50 55 Q35 40 50 30 Q55 45 50 55" fill="#87A987" fillOpacity="0.4" stroke="#1A4331" />
      <path d="M50 55 Q45 42 50 35" stroke="#1A4331" strokeWidth="1" />
      <path d="M50 45 Q65 30 50 25 Q45 35 50 45" fill="#87A987" fillOpacity="0.2" stroke="#1A4331" />
      <path d="M50 45 Q55 35 50 30" stroke="#1A4331" strokeWidth="1" />
      {/* Test tube front glass */}
      <path d="M35 20 L35 70 C35 82 65 82 65 70 L65 20" stroke="#1A4331" strokeWidth="3" />
      <path d="M30 20 L70 20" stroke="#1A4331" strokeWidth="3" />
      {/* Cap/Seal */}
      <rect x="33" y="15" width="34" height="5" rx="2" fill="#2F3330" />
      {/* Glass Reflection */}
      <path d="M40 25 L40 60" stroke="#F7F5F0" strokeWidth="2" strokeOpacity="0.8" />
    </svg>
  )
}
