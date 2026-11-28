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

function SubstrateRenderer() {
  return (
    <g className="icon-substrate">
      <path
        fill="currentColor"
        opacity="0.18"
        d="M18 78c8-9 18-13 30-13s22 4 30 13v4H18z"
      />
      <path {...stroke} d="M18 78c8-9 18-13 30-13s22 4 30 13" />
      <path {...stroke} d="M22 82c6 3 16 5 26 5s20-2 26-5" />
    </g>
  );
}

function MushroomClusterRenderer() {
  return (
    <g className="icon-mushroom">
      <path fill="currentColor" d="M22 58c1-10 7-16 14-16s12 6 13 16c-8 2-18 2-27 0z" />
      <path {...stroke} d="M33 62v16" />
      <path {...stroke} d="M26 58c3 2 6 3 9 3s7-1 10-3" />
      <path {...stroke} d="M29 58v3M33 58v4M37 58v3M41 58v2" />

      <path fill="currentColor" d="M34 50c2-14 8-22 16-22s14 8 16 22c-10 3-22 3-32 0z" />
      <path {...stroke} d="M48 54v24" />
      <path {...stroke} d="M38 51c3 3 7 5 12 5s9-2 12-5" />
      <path {...stroke} d="M41 51v4M45 51v5M49 51v5M53 51v5M57 51v4" />

      <path fill="currentColor" d="M54 61c1-9 6-14 12-14s11 5 12 14c-7 2-16 2-24 0z" />
      <path {...stroke} d="M64 64v14" />
      <path {...stroke} d="M57 61c2 2 5 3 9 3s7-1 9-3" />
      <path {...stroke} d="M60 61v3M64 61v4M68 61v3M72 61v2" />
    </g>
  );
}

export function MushroomIcon({ className }: IconProps) {
  return (
    <svg
      className={className}
      viewBox="0 0 96 96"
      role="img"
      aria-labelledby="mushroom-title mushroom-desc"
    >
      <title id="mushroom-title">Mushroom cultivation cluster</title>
      <desc id="mushroom-desc">
        Three mushrooms with visible gills growing from a curved cultivation substrate.
      </desc>
      <SubstrateRenderer />
      <MushroomClusterRenderer />
      <text className="icon-label" x="48" y="14" textAnchor="middle">
        MUSHROOM CULTIVATION
      </text>
    </svg>
  );
}
