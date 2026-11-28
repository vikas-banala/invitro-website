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

function TissueVesselRenderer() {
  return (
    <g className="icon-vessel">
      <path
        fill="currentColor"
        opacity="0.16"
        d="M39 32h18l4 8v28c0 8-5.5 14-13 14s-13-6-13-14V40l4-8z"
      />
      <rect x="36" y="20" width="24" height="8" rx="1" {...stroke} />
      <path {...stroke} d="M42 28v4" />
      <path {...stroke} d="M54 28v4" />
      <path
        {...stroke}
        d="M39 32h18l4 8v28c0 8-5.5 14-13 14s-13-6-13-14V40l4-8z"
      />
      <path {...stroke} d="M34 48h28" />
      <path {...stroke} d="M36 56c8 3 16 3 24 0" opacity="0.7" />
    </g>
  );
}

function TissuePlantRenderer() {
  return (
    <g className="icon-plant">
      <path d="M48 70V36" {...stroke} />
      <path
        fill="currentColor"
        d="M48 46c-9-3-14-11-14-16 8 1 13 8 14 16z"
      />
      <path
        fill="currentColor"
        d="M48 42c8-2 15-9 16-15-9 2-14 8-16 15z"
      />
      <path
        fill="currentColor"
        d="M48 38c-5-8-4-16 2-20 1 8 2 14-2 20z"
      />
      <path {...stroke} d="M48 46c-6-2-10-8-10-12" />
      <path {...stroke} d="M48 42c6-1 11-7 12-12" />
    </g>
  );
}

function TissueRootsRenderer() {
  return (
    <g className="icon-roots">
      <path {...stroke} d="M48 70c-5 6-9 10-13 13" />
      <path {...stroke} d="M48 70c1 8 5 12 10 15" />
      <path {...stroke} d="M48 70c4 5 2 10-3 14" />
      <path {...stroke} d="M48 72c-2 6 1 10 4 12" />
    </g>
  );
}

export function TissueCultureIcon({ className }: IconProps) {
  return (
    <svg
      className={className}
      viewBox="0 0 96 96"
      role="img"
      aria-labelledby="tissue-title tissue-desc"
    >
      <title id="tissue-title">Plant tissue culture vessel</title>
      <desc id="tissue-desc">
        A culture flask holding a plant cutting with visible roots and fine botanical linework.
      </desc>
      <TissueVesselRenderer />
      <TissuePlantRenderer />
      <TissueRootsRenderer />
      <text className="icon-label" x="48" y="14" textAnchor="middle">
        PLANT TISSUE CULTURE
      </text>
    </svg>
  );
}
