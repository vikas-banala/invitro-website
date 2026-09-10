export default function NanoGelDropletIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 100 100" className={className} fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {/* Outer droplet */}
      <path d="M50 15 C80 50 80 85 50 85 C20 85 20 50 50 15 Z" fill="currentColor" fillOpacity="0.1" />
      {/* Inner grid / molecular structure */}
      <circle cx="50" cy="45" r="4" fill="currentColor" />
      <circle cx="40" cy="60" r="4" fill="currentColor" />
      <circle cx="60" cy="65" r="4" fill="currentColor" />
      <circle cx="50" cy="75" r="4" fill="currentColor" />
      {/* Connecting lines */}
      <path d="M50 45 L40 60 L60 65 Z" strokeWidth="2" />
      <path d="M40 60 L50 75 L60 65" strokeWidth="2" />
    </svg>
  )
}
