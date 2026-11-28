type IconProps = {
  className?: string;
};

const stroke = {
  fill: "none" as const,
  stroke: "currentColor",
  strokeWidth: 1.2,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
};

function DropletShellRenderer() {
  return (
    <g className="icon-drop">
      <path
        fill="currentColor"
        opacity="0.18"
        d="M48 16c0 0-21 28-21 44a21 21 0 0 0 42 0C69 44 48 16 48 16z"
      />
      <path
        {...stroke}
        d="M48 16c0 0-21 28-21 44a21 21 0 0 0 42 0C69 44 48 16 48 16z"
      />
      <path {...stroke} d="M35 52c5 9 13 13 22 8" />
      <path {...stroke} d="M39 43c7 2 13 1 18-5" />
    </g>
  );
}

function MoleculeRenderer() {
  return (
    <g className="icon-molecule">
      <circle cx="48" cy="52" r="2.4" fill="currentColor" />
      <circle cx="39" cy="58" r="1.7" fill="currentColor" />
      <circle cx="57" cy="60" r="1.7" fill="currentColor" />
      <circle cx="54" cy="43" r="1.5" fill="currentColor" />
      <circle cx="43" cy="41" r="1.3" fill="currentColor" />
      <circle cx="48" cy="64" r="1.2" fill="currentColor" />
      <path {...stroke} d="M48 52l-9 6M48 52l9 8M48 52l6-9M48 52l-5-11M48 52v12" />
    </g>
  );
}

export function NanoGelDropletIcon({ className }: IconProps) {
  return (
    <svg
      className={className}
      viewBox="0 0 96 96"
      role="img"
      aria-labelledby="nano-title nano-desc"
    >
      <title id="nano-title">Nano gel molecular droplet</title>
      <desc id="nano-desc">
        A scientific droplet with inner molecular dots, gel-like structure, and connecting lines.
      </desc>
      <DropletShellRenderer />
      <MoleculeRenderer />
      <text className="icon-label" x="48" y="92" textAnchor="middle">
        NANO GEL + EXTRACTS
      </text>
    </svg>
  );
}
