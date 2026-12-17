import React from "react";

export type ServiceArtName = "consultancy" | "product" | "engineering" | "cloud";

const TINTS: Record<ServiceArtName, string> = {
  consultancy: "bg-tint-sage",
  product: "bg-tint-sand",
  engineering: "bg-tint-mist",
  cloud: "bg-tint-clay",
};

const panel = "fill-surface stroke-ink/15";
const bar = "fill-ink/15";

/** An architecture plan with one route chosen. */
const Consultancy = () => (
  <>
    <path d="M140 56V80M60 104V80H220V104M140 80V104" className="stroke-ink/25" />
    <path d="M140 56V80H220V104" pathLength={1} className="art-draw stroke-primary" strokeWidth={2.5} />
    <rect x={104} y={26} width={72} height={30} rx={6} className={panel} />
    <rect x={118} y={38} width={44} height={6} rx={3} className="fill-ink/40" />
    {[60, 140, 220].map((x) => (
      <React.Fragment key={x}>
        <rect x={x - 32} y={104} width={64} height={30} rx={6} className={x === 220 ? "fill-primary" : panel} />
        {x !== 220 && <rect x={x - 18} y={116} width={36} height={6} rx={3} className={bar} />}
      </React.Fragment>
    ))}
    <path d="M213 119l5 5 9-10" pathLength={1} className="art-draw stroke-white" strokeWidth={2.5} />
  </>
);

/** A wireframe becoming a product, on desktop and phone, with its brand colours. */
const Product = () => (
  <>
    <rect x={40} y={26} width={166} height={108} rx={8} className={panel} />
    {[52, 61, 70].map((x) => (
      <circle key={x} cx={x} cy={38} r={2.5} className="fill-ink/25" />
    ))}
    <path d="M40 49H206" className="stroke-ink/15" />
    <rect x={54} y={62} width={74} height={8} rx={4} className="art-grow-x fill-ink/40" />
    <rect x={54} y={77} width={52} height={6} rx={3} className={`art-grow-x ${bar}`} />
    <rect x={54} y={94} width={38} height={14} rx={4} className="art-grow-x fill-primary" />
    <circle cx={142} cy={78} r={9} className="fill-primary" />
    <circle cx={154} cy={78} r={9} fill="#113021" />
    <circle cx={148} cy={89} r={9} fill="#F1EDE2" className="stroke-ink/15" />
    <g className="transition-transform duration-500 ease-out group-hover:-translate-y-1.5 motion-reduce:transform-none">
      <rect x={178} y={54} width={58} height={96} rx={10} className={panel} />
      <rect x={187} y={66} width={40} height={34} rx={4} className="fill-primary/20" />
      <rect x={187} y={108} width={40} height={6} rx={3} className="fill-ink/40" />
      <rect x={187} y={120} width={26} height={6} rx={3} className={bar} />
    </g>
  </>
);

/** An editor with the logo's prompt waiting on the last line. */
const Engineering = () => (
  <>
    <rect x={40} y={22} width={200} height={116} rx={8} className={panel} />
    {[
      [56, 38, 46, "fill-primary"],
      [108, 38, 62, bar],
      [70, 54, 34, "fill-ink/40"],
      [110, 54, 84, bar],
      [70, 70, 92, bar],
      [84, 86, 52, "fill-primary/50"],
      [142, 86, 40, bar],
      [56, 102, 24, "fill-ink/40"],
    ].map(([x, y, width, fill]) => (
      <rect key={`${x}-${y}`} x={x} y={y} width={width} height={6} rx={3} className={`art-grow-x ${fill}`} />
    ))}
    <path d="M56 117l6 5-6 5" className="stroke-primary" strokeWidth={2.5} />
    <path d="M69 127h12" className="art-cursor stroke-ink" strokeWidth={2.5} />
  </>
);

/** A shield over a service that keeps growing. */
const Cloud = () => (
  <>
    <path d="M80 34l34 12v26c0 24-14 40-34 50-20-10-34-26-34-50V46z" className={panel} />
    <path d="M80 45l24 8.5v19c0 17-9.5 29-24 37-14.5-8-24-20-24-37v-19z" className="fill-primary/15" />
    <path d="M69 77l8 8 15-17" pathLength={1} className="art-draw stroke-primary" strokeWidth={4} />
    <path d="M136 134H240" className="stroke-ink/25" />
    {[26, 40, 58, 82].map((height, i) => (
      <rect
        key={height}
        x={140 + i * 25}
        y={134 - height}
        width={17}
        height={height}
        rx={3}
        className={`art-grow-y ${i === 3 ? "fill-primary" : "fill-surface stroke-ink/15"}`}
      />
    ))}
    <path d="M146 94L173 80 198 62 226 36" pathLength={1} className="art-draw stroke-ink/50" strokeWidth={2} />
  </>
);

const ART: Record<ServiceArtName, React.FC> = {
  consultancy: Consultancy,
  product: Product,
  engineering: Engineering,
  cloud: Cloud,
};

/**
 * Small tinted drawing at the top of a service card. It draws itself in when the
 * card's `reveal` becomes active (`art-*` styles in index.css), then rests.
 */
export const ServiceArt: React.FC<{ name: ServiceArtName }> = ({ name }) => {
  const Drawing = ART[name];
  return (
    <div className={`${TINTS[name]} h-44 flex items-center justify-center overflow-hidden`}>
      <svg viewBox="0 0 280 160" className="h-full w-full" fill="none" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <Drawing />
      </svg>
    </div>
  );
};
