export default function TissueCultureIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 100 100" className={className} fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {/* Test tube */}
      <path d="M35 20 L35 70 C35 82 65 82 65 70 L65 20" />
      <path d="M30 20 L70 20" />
      <path d="M35 30 L65 30" strokeWidth="1" strokeDasharray="2 4" />
      {/* Roots */}
      <path d="M50 75 Q42 82 50 85 Q58 80 50 75" />
      <path d="M50 75 L50 50" />
      {/* Leaves */}
      <path d="M50 60 Q38 45 50 35 Q55 50 50 60" fill="currentColor" fillOpacity="0.2" />
      <path d="M50 50 Q60 40 50 30 Q45 40 50 50" fill="currentColor" fillOpacity="0.2" />
    </svg>
  )
}
