import type { BioId } from "@/lib/biology";

const ink = "#1b3d2f";
const paper = "#f6f1e8";

function OrbitField() {
  return (
    <g className="center-orbits" fill="none" stroke={ink} strokeOpacity="0.28">
      <ellipse cx="200" cy="200" rx="196" ry="196" strokeDasharray="1.5 10" />
      <ellipse cx="200" cy="200" rx="176" ry="176" strokeDasharray="1 8" />
      <ellipse cx="200" cy="200" rx="154" ry="154" strokeDasharray="0.8 12" />
      {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => {
        const r = 196;
        const a = (deg * Math.PI) / 180;
        return (
          <circle
            key={deg}
            cx={200 + Math.cos(a) * r}
            cy={200 + Math.sin(a) * r}
            r="5"
            fill="none"
            stroke={ink}
            strokeOpacity="0.35"
          />
        );
      })}
    </g>
  );
}

function Label({
  x,
  y,
  title,
  subtitle,
  anchor = "start",
}: {
  x: number | string;
  y: number | string;
  title: string;
  subtitle?: string;
  anchor?: "start" | "end" | "middle";
}) {
  return (
    <text
      x={x}
      y={y}
      textAnchor={anchor}
      fill={ink}
      fontSize="7.5"
      letterSpacing="0.14em"
    >
      {title}
      {subtitle ? (
        <tspan x={x} dy="11" letterSpacing="0.04em" fontSize="6.5" fill={ink} fillOpacity="0.7">
          {subtitle}
        </tspan>
      ) : null}
    </text>
  );
}

function PlantFoliageRenderer() {
  return (
    <g className="center-plant-foliage">
      <path
        fill={ink}
        d="M200 86c-10 18-8 36 2 48 6-16 8-32-2-48z"
      />
      <path fill={ink} d="M186 118c-28-8-46 6-54 24 26-2 46 6 54-24z" />
      <path fill={ink} d="M214 112c26-10 48 4 58 24-28 0-46 8-58-24z" />
      <path fill={ink} d="M178 156c-32-4-52 16-58 36 30-4 50 6 58-36z" />
      <path fill={ink} d="M222 150c30-8 54 12 62 34-32-2-50 8-62-34z" />
      <path fill={ink} d="M182 196c-30 2-48 24-50 44 28-8 46-2 50-44z" />
      <path fill={ink} d="M218 192c30 0 50 22 54 44-30-10-48-4-54-44z" />
      <path fill={ink} d="M200 108v132" stroke={paper} strokeWidth="1.1" strokeDasharray="2 5" />
    </g>
  );
}

function PlantVeinRenderer() {
  return (
    <g fill="none" stroke={paper} strokeWidth="0.9" strokeDasharray="1.6 4" strokeLinecap="round">
      <path d="M200 132c-14-4-24-2-34 8" />
      <path d="M200 128c16-6 28-2 38 10" />
      <path d="M200 168c-18 0-32 8-40 20" />
      <path d="M200 164c20-2 36 8 44 20" />
      <path d="M200 206c-16 4-28 16-32 28" />
      <path d="M200 202c18 2 30 16 34 28" />
      {[132, 164, 196, 228].map((y) => (
        <circle key={y} cx="200" cy={y} r="1.6" fill={paper} stroke="none" />
      ))}
    </g>
  );
}

function PlantRootRenderer() {
  return (
    <g fill="none" stroke={ink} strokeWidth="1.6" strokeLinecap="round">
      <path d="M200 240c-8 18-22 32-38 42" />
      <path d="M200 240c6 22 8 38 4 52" />
      <path d="M200 240c12 16 28 28 42 36" />
      <path d="M188 262c-10 10-12 22-10 32" />
      <path d="M212 258c10 12 8 24 2 34" />
      <path d="M176 278c-8 8-18 12-28 14" />
      <path d="M224 274c10 6 20 8 30 8" />
      <path d="M200 252c-4 14 2 26 10 34" />
    </g>
  );
}

export function PlantCenterDiagram() {
  return (
    <svg viewBox="0 0 400 400" className="center-diagram" role="img" aria-labelledby="plant-center-title">
      <title id="plant-center-title">Plant tissue culture anatomy</title>
      <desc>
        A cultured plant with leaves, stem, vascular linework, photosynthetic tissue, and a branching root system.
      </desc>
      <OrbitField />
      <g transform="translate(0 8)">
        <PlantFoliageRenderer />
        <PlantVeinRenderer />
        <PlantRootRenderer />
      </g>
      <Label x="292" y="108" title="FOLIUM" subtitle="(leaves)" />
      <line x1="248" y1="118" x2="286" y2="108" stroke={ink} strokeWidth="0.7" />
      <Label x="18" y="168" title="SYSTEMA VASCULARE" subtitle="(vascular system)" />
      <line x1="108" y1="176" x2="188" y2="176" stroke={ink} strokeWidth="0.7" />
      <Label x="292" y="176" title="CAULIS" subtitle="(stem)" />
      <line x1="214" y1="176" x2="286" y2="176" stroke={ink} strokeWidth="0.7" />
      <Label x="18" y="250" title="CHLOROPLASTA" subtitle="(photosynthetic tissue)" />
      <Label x="292" y="292" title="RADIX" subtitle="(roots)" />
      <line x1="232" y1="278" x2="286" y2="292" stroke={ink} strokeWidth="0.7" />
    </svg>
  );
}

function OilBottleRenderer() {
  return (
    <g className="center-oil-bottle">
      <rect x="176" y="56" width="48" height="22" rx="3" fill={ink} />
      <rect x="186" y="46" width="28" height="14" rx="7" fill={ink} />
      <path d="M184 78h32l18 22v148c0 18-14 32-34 32s-34-14-34-32V100l18-22z" fill={ink} />
      <path
        d="M200 78v24"
        stroke={paper}
        strokeWidth="1"
        strokeDasharray="2 4"
      />
      <ellipse cx="200" cy="118" rx="28" ry="8" fill="none" stroke={paper} strokeWidth="0.9" strokeDasharray="2 4" />
      <ellipse cx="200" cy="176" rx="30" ry="9" fill="none" stroke={paper} strokeWidth="0.9" strokeDasharray="2 4" />
      <path d="M170 210c20 10 40 10 60 0" fill="none" stroke={paper} strokeWidth="0.9" strokeDasharray="2 4" />
      <circle cx="200" cy="168" r="3" fill={paper} />
      <path
        d="M200 168c0 10 8 18 8 28 0 8-4 14-8 14s-8-6-8-14c0-10 8-18 8-28z"
        fill={paper}
        fillOpacity="0.85"
      />
      <circle cx="200" cy="214" r="3" fill={paper} />
    </g>
  );
}

export function OilCenterDiagram() {
  return (
    <svg viewBox="0 0 400 400" className="center-diagram" role="img" aria-labelledby="oil-center-title">
      <title id="oil-center-title">Botanical oil vial</title>
      <desc>
        A laboratory dropper bottle of botanical oil with a hanging droplet, glass body, and aroma annotations.
      </desc>
      <OrbitField />
      <OilBottleRenderer />
      <Label x="18" y="92" title="OLEUM ESSENTIALE" />
      <line x1="96" y1="92" x2="176" y2="92" stroke={ink} strokeWidth="0.7" />
      <Label x="18" y="176" title="VITRUM" />
      <line x1="64" y1="176" x2="168" y2="176" stroke={ink} strokeWidth="0.7" />
      <Label x="18" y="248" title="AROMA" />
      <line x1="64" y1="248" x2="168" y2="214" stroke={ink} strokeWidth="0.7" />
      <Label x="292" y="176" title="GUTTA" />
      <line x1="232" y1="176" x2="286" y2="176" stroke={ink} strokeWidth="0.7" />
      <Label x="292" y="220" title="PIPETTA" />
      <line x1="210" y1="210" x2="286" y2="220" stroke={ink} strokeWidth="0.7" />
    </svg>
  );
}

function NanoMeshRenderer() {
  const nodes = [
    [200, 118],
    [168, 136],
    [232, 136],
    [148, 176],
    [200, 168],
    [252, 176],
    [160, 216],
    [200, 228],
    [240, 216],
    [180, 260],
    [220, 260],
    [200, 292],
  ] as const;
  const links: Array<[number, number]> = [
    [0, 1],
    [0, 2],
    [1, 3],
    [1, 4],
    [2, 4],
    [2, 5],
    [3, 6],
    [4, 6],
    [4, 7],
    [4, 8],
    [5, 8],
    [6, 9],
    [7, 9],
    [7, 10],
    [8, 10],
    [9, 11],
    [10, 11],
    [3, 4],
    [5, 4],
    [6, 7],
    [8, 7],
  ];
  return (
    <g className="center-nano-mesh">
      <circle cx="200" cy="200" r="92" fill={ink} />
      <circle cx="200" cy="200" r="92" fill="none" stroke={ink} strokeWidth="10" />
      {links.map(([a, b]) => (
        <line
          key={`${a}-${b}`}
          x1={nodes[a][0]}
          y1={nodes[a][1]}
          x2={nodes[b][0]}
          y2={nodes[b][1]}
          stroke={paper}
          strokeWidth="0.9"
          strokeOpacity="0.85"
        />
      ))}
      {nodes.map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r={i === 4 ? 3.2 : 2.2} fill={paper} />
      ))}
    </g>
  );
}

export function NanoCenterDiagram() {
  return (
    <svg viewBox="0 0 400 400" className="center-diagram" role="img" aria-labelledby="nano-center-title">
      <title id="nano-center-title">Nano gel petri matrix</title>
      <desc>
        A petri dish of nano gel with a molecular lattice, rim, and dispersed particles in a gelatin matrix.
      </desc>
      <OrbitField />
      <NanoMeshRenderer />
      <Label x="18" y="128" title="GELUM NANO" subtitle="(nano gel)" />
      <Label x="292" y="128" title="DISCUS PETRI" subtitle="(petri dish)" />
      <line x1="248" y1="140" x2="286" y2="128" stroke={ink} strokeWidth="0.7" />
      <Label x="292" y="200" title="PARTICULAE NANO" subtitle="(nano particles)" />
      <line x1="248" y1="200" x2="286" y2="200" stroke={ink} strokeWidth="0.7" />
      <Label x="18" y="268" title="MARGO" subtitle="(rim)" />
      <line x1="64" y1="268" x2="128" y2="240" stroke={ink} strokeWidth="0.7" />
      <Label x="292" y="276" title="MATRIX GELATINA" subtitle="(gel matrix)" />
      <line x1="248" y1="260" x2="286" y2="276" stroke={ink} strokeWidth="0.7" />
    </svg>
  );
}

function MushroomBodyRenderer() {
  return (
    <g className="center-mushroom">
      <path
        fill={ink}
        d="M118 168c8-64 40-96 82-96s74 32 82 96c-28 8-136 8-164 0z"
      />
      <path
        d="M128 168c18 10 44 16 72 16s54-6 72-16"
        fill="none"
        stroke={paper}
        strokeWidth="1"
        strokeDasharray="2 4"
      />
      {[140, 156, 172, 188, 204, 220, 236, 252].map((x) => (
        <path
          key={x}
          d={`M${x} 168c0 8 2 14 0 18`}
          fill="none"
          stroke={paper}
          strokeWidth="0.8"
          strokeDasharray="1.5 3"
        />
      ))}
      <path
        fill={ink}
        d="M176 176c-4 36-2 70 4 96 16 8 24 8 40 0 6-26 8-60 4-96-14 6-34 6-48 0z"
      />
      <g fill="none" stroke={paper} strokeWidth="0.9" strokeDasharray="2 4">
        <path d="M188 188c-4 20 0 48 6 72" />
        <path d="M200 184c0 28 0 52 2 80" />
        <path d="M214 188c4 22 2 50-4 72" />
      </g>
      <g fill={ink}>
        <path d="M148 272c-10 16-8 28 4 34 8-12 14-22 10-34z" />
        <path d="M168 276c-8 18-4 32 8 36 6-14 10-24 4-36z" />
        <path d="M200 280c-6 20 2 34 14 34 2-16 0-28-8-34z" />
        <path d="M226 276c-4 18 6 32 16 34 0-14-4-26-10-34z" />
        <path d="M248 272c-2 16 8 28 18 30-4-12-8-22-12-30z" />
        <path d="M186 292c-12 12-8 24 6 28 6-10 8-20 2-28z" />
        <path d="M214 294c-8 14 0 26 12 26 2-12-2-20-8-26z" />
      </g>
    </g>
  );
}

export function MushroomCenterDiagram() {
  return (
    <svg viewBox="0 0 400 400" className="center-diagram" role="img" aria-labelledby="mushroom-center-title">
      <title id="mushroom-center-title">Mushroom cultivation anatomy</title>
      <desc>
        A cultivated mushroom with cap, gills, stem, mycelium, and a branching hyphal system.
      </desc>
      <OrbitField />
      <MushroomBodyRenderer />
      <Label x="292" y="96" title="PILEUS" subtitle="(cap)" />
      <line x1="248" y1="120" x2="286" y2="96" stroke={ink} strokeWidth="0.7" />
      <Label x="18" y="176" title="HYMENIUM" subtitle="(gills)" />
      <line x1="96" y1="176" x2="140" y2="168" stroke={ink} strokeWidth="0.7" />
      <Label x="292" y="220" title="STIPES" subtitle="(stem)" />
      <line x1="228" y1="220" x2="286" y2="220" stroke={ink} strokeWidth="0.7" />
      <Label x="18" y="308" title="MYCELIUM" subtitle="(mycelium)" />
      <line x1="96" y1="308" x2="168" y2="292" stroke={ink} strokeWidth="0.7" />
      <Label x="268" y="332" title="SYSTEMA HYPHALE" subtitle="(hyphal system)" />
      <line x1="236" y1="300" x2="268" y2="320" stroke={ink} strokeWidth="0.7" />
    </svg>
  );
}

export function CenterBioDiagram({ id }: { id: BioId }) {
  switch (id) {
    case "tissue":
      return <PlantCenterDiagram />;
    case "mushroom":
      return <MushroomCenterDiagram />;
    case "oil":
      return <OilCenterDiagram />;
    case "nano":
      return <NanoCenterDiagram />;
    default:
      return null;
  }
}
