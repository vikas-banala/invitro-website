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

function BottleRenderer() {
  return (
    <g className="icon-bottle">
      <path
        fill="currentColor"
        d="M42 22h12v6l5 7v34c0 7-5 12-11 12s-11-5-11-12V35l5-7z"
        opacity="0.92"
      />
      <path {...stroke} stroke="#f6f1e8" d="M44 28h8" />
      <rect x="43" y="48" width="10" height="9" rx="1" fill="none" stroke="#f6f1e8" strokeWidth="1" />
      <text className="icon-brand" x="48" y="55" textAnchor="middle" fill="#f6f1e8">
        INVITRO
      </text>
      <path fill="none" stroke="#f6f1e8" strokeWidth="1" d="M41 40c6 3 14 3 20 0" />
    </g>
  );
}

function SprigRenderer() {
  return (
    <g className="icon-sprig">
      <path {...stroke} d="M68 34c6 5 10 13 10 22" />
      <path fill="currentColor" d="M70 44c4-3 8-2 10 1-3 4-7 5-10 2z" />
      <path fill="currentColor" d="M72 53c4-2 8-1 10 2-3 3-7 4-10 1z" />
    </g>
  );
}

function DropletRenderer() {
  return (
    <path
      className="icon-drop"
      {...stroke}
      fill="currentColor"
      d="M28 68c0 4 3 8 7 8s7-4 7-8-7-13-7-13-7 9-7 13z"
    />
  );
}

export function OilBottleIcon({ className }: IconProps) {
  return (
    <svg
      className={className}
      viewBox="0 0 96 96"
      role="img"
      aria-labelledby="oil-title oil-desc"
    >
      <title id="oil-title">Botanical oil bottle</title>
      <desc id="oil-desc">
        An amber oil bottle with a simple INVITRO label, a botanical sprig, and a small oil droplet.
      </desc>
      <BottleRenderer />
      <SprigRenderer />
      <DropletRenderer />
      <text className="icon-label" x="48" y="14" textAnchor="middle">
        BOTANICAL OILS
      </text>
    </svg>
  );
}
