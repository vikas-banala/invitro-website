export default function NanoGelXray({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 100 100" className={className} fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      {/* Callouts */}
      <path d="M50 15 L50 5 M20 50 L5 50 M80 50 L95 50" stroke="#87A987" strokeDasharray="2 2" />
      
      {/* Exploded Outer Capsule */}
      <path d="M50 10 C90 50 90 90 50 90 C10 90 10 50 50 10 Z" stroke="#1A4331" strokeWidth="2" strokeDasharray="6 4" fill="rgba(135,169,135,0.05)" />
      
      {/* Inner Lattice Structure (X-Ray Matrix) */}
      <path d="M30 60 L50 30 L70 60 Z" stroke="#87A987" strokeWidth="2" fill="none" />
      <path d="M30 60 L50 80 L70 60" stroke="#87A987" strokeWidth="2" fill="none" />
      <path d="M50 30 L50 80" stroke="#87A987" strokeWidth="1" strokeDasharray="2 2" />
      <path d="M30 60 L70 60" stroke="#87A987" strokeWidth="1" strokeDasharray="2 2" />
      
      {/* Exploded Molecules */}
      <circle cx="50" cy="30" r="6" fill="#1A4331" />
      <circle cx="50" cy="30" r="2" fill="#F7F5F0" />
      
      <circle cx="30" cy="60" r="6" fill="#D99B58" />
      <circle cx="30" cy="60" r="2" fill="#F7F5F0" />
      
      <circle cx="70" cy="60" r="6" fill="#87A987" />
      <circle cx="70" cy="60" r="2" fill="#F7F5F0" />
      
      <circle cx="50" cy="80" r="6" fill="#2F3330" />
      <circle cx="50" cy="80" r="2" fill="#F7F5F0" />
    </svg>
  )
}
