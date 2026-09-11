export default function OilBottleIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 100 100" className={className} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {/* Botanical Sprig Background */}
      <path d="M80 30 Q65 55 50 85" stroke="#87A987" strokeWidth="3" />
      <path d="M70 45 Q75 40 80 40 Q82 45 70 45" fill="#87A987" stroke="#1A4331" />
      <path d="M62 55 Q67 50 72 50 Q74 55 62 55" fill="#87A987" stroke="#1A4331" />
      <path d="M55 68 Q60 63 65 63 Q67 68 55 68" fill="#87A987" stroke="#1A4331" />
      <path d="M75 35 Q70 30 65 30 Q63 35 75 35" fill="#87A987" stroke="#1A4331" />

      {/* Amber Bottle */}
      <path d="M40 25 L60 25 L60 35 L68 45 L68 85 L32 85 L32 45 L40 35 Z" fill="#D99B58" fillOpacity="0.9" stroke="#1A4331" strokeWidth="3" />
      {/* Bottle neck ridges */}
      <path d="M40 28 L60 28 M40 32 L60 32" stroke="#1A4331" strokeWidth="2" />
      {/* Cap */}
      <rect x="38" y="15" width="24" height="10" rx="1" fill="#2F3330" />
      {/* Label */}
      <path d="M35 50 L65 50 L65 75 L35 75 Z" fill="#F7F5F0" stroke="#1A4331" strokeWidth="2" />
      <path d="M42 58 L58 58 M42 63 L58 63 M42 68 L50 68" stroke="#1A4331" strokeWidth="2" />
      {/* Bottle glass reflection */}
      <path d="M37 48 L37 80" stroke="#F7F5F0" strokeWidth="2" strokeOpacity="0.6" />

      {/* Droplet falling */}
      <path d="M25 40 C20 50 30 55 30 50 C30 45 25 40 25 40" fill="#D99B58" stroke="#1A4331" strokeWidth="1.5" />
      <path d="M26 48 Q25 50 28 50" stroke="#F7F5F0" strokeWidth="1" />
    </svg>
  )
}
