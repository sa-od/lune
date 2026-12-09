import type { ReactNode } from "react";

/* One drawing per note: a line in the note's colour over a soft fill of the same colour. */
const leaf = "M0 0C3-6 10-7 14-4 11 2 4 3 0 0Z";

const Leaf = ({ x, y, r }: { x: number; y: number; r: number }) => (
  <path d={leaf} transform={`translate(${x} ${y}) rotate(${r})`} />
);

const dot = (cx: number, cy: number, r: number) => <circle key={`${cx}-${cy}`} cx={cx} cy={cy} r={r} />;

const herbs = (
  <>
    <path d="M23 43C24 31 24 19 27 6" fill="none" />
    <Leaf x={24} y={34} r={-155} />
    <Leaf x={24} y={31} r={-25} />
    <Leaf x={24} y={23} r={-160} />
    <Leaf x={25} y={20} r={-30} />
    <Leaf x={26} y={11} r={-120} />
  </>
);

const art: Record<string, { color: string; shape: ReactNode }> = {
  Cardamom: {
    color: "#5f7d3a",
    shape: (
      <>
        <path d="M15 40C7 31 10 15 24 6c2 14-1 27-9 34Z" />
        <path d="M15 40C16 29 19 17 24 6" fill="none" />
        <path d="M29 42c-5-8-2-19 11-25 2 12-2 21-11 25Z" />
        <path d="M29 42c2-9 5-17 11-25" fill="none" />
      </>
    ),
  },
  "Pink pepper": {
    color: "#b23a62",
    shape: (
      <>
        <path d="M24 6v12M24 12l-9 10M24 12l10 9" fill="none" />
        {[dot(14, 27, 6), dot(25, 23, 6), dot(35, 27, 5.5), dot(20, 37, 5.5), dot(31, 37, 6)]}
      </>
    ),
  },
  "Aromatic herbs": { color: "#47702f", shape: herbs },
  "Green herbs": { color: "#2f7a4f", shape: herbs },
  Oakmoss: {
    color: "#5c6b22",
    shape: (
      <>
        <path d="M6 38c-1-7 5-10 9-8-1-8 8-13 13-7 5-5 13-1 11 6 5 0 7 5 4 9Z" />
        <path d="M15 30l-2-7M15 30l4-6M28 23l-1-9M28 23l6-7M39 29l4-6" fill="none" />
      </>
    ),
  },
  Amber: {
    color: "#a9610a",
    shape: (
      <>
        <path d="M24 5c7 11 13 17 13 25a13 13 0 0 1-26 0c0-8 6-14 13-25Z" />
        <path d="M17 31a7 7 0 0 0 6 7" fill="none" />
      </>
    ),
  },
  Cedarwood: {
    color: "#86512b",
    shape: (
      <>
        <path d="M24 5c11 0 19 7 19 18 0 12-8 20-19 20S5 36 5 25 13 5 24 5Z" />
        <path d="M24 12c7 0 12 5 12 12s-5 12-12 12-12-5-12-12 5-12 12-12Z" fill="none" />
        <path d="M25 19a5 5 0 1 1-1 10 5 5 0 0 1 1-10ZM33 33l7 6" fill="none" />
      </>
    ),
  },
  "Smoked wood": {
    color: "#4b4743",
    shape: (
      <>
        <path d="M7 37l26-9 4 9-26 8Z" />
        <path d="M18 36l9-3" fill="none" />
        <path d="M33 25c-7-6 6-9 0-15-2-2-2-4 0-6M40 27c-4-4 3-7 0-11" fill="none" />
      </>
    ),
  },
  Bergamot: {
    color: "#6f7d0c",
    shape: (
      <>
        <path d="M24 13c11 0 17 7 17 15S34 43 24 43 7 36 7 28s6-15 17-15Z" />
        <path d="M24 13V8" fill="none" />
        <Leaf x={24} y={9} r={-15} />
        {[dot(16, 28, 0.6), dot(20, 35, 0.6), dot(29, 36, 0.6)]}
      </>
    ),
  },
  "Sea salt": {
    color: "#18708a",
    shape: (
      <>
        <path d="M13 25l7-9 9 4 1 10-11 3Z" />
        <path d="M29 20l6-11 6 8-5 9-6 4" />
        <path d="M5 41c4-5 8-5 12 0s8 5 12 0 8-5 13 0" fill="none" />
      </>
    ),
  },
  Citrus: {
    color: "#977300",
    shape: (
      <>
        <circle cx="24" cy="24" r="18" />
        <circle cx="24" cy="24" r="13.5" fill="none" />
        <path d="M24 10.5v27M10.5 24h27M14.5 14.5l19 19M33.5 14.5l-19 19" fill="none" />
      </>
    ),
  },
  Lavender: {
    color: "#69519f",
    shape: (
      <>
        <path d="M24 44V12" fill="none" />
        {[[24, 7], [20, 13], [28, 15], [20, 21], [28, 23], [21, 29], [27, 31]].map(([x, y]) => (
          <ellipse key={`${x}-${y}`} cx={x} cy={y} rx="3" ry="4.5" transform={`rotate(${(x - 24) * 9} ${x} ${y})`} />
        ))}
        <path d="M24 42c-6-1-9-5-10-9 6 0 9 4 10 9Z" />
      </>
    ),
  },
  Spice: {
    color: "#984019",
    shape: (
      <>
        {[0, 45, 90, 135, 180, 225, 270, 315].map((r) => (
          <path key={r} d="M24 20c-5-6-3-12 0-16 3 4 5 10 0 16Z" transform={`rotate(${r} 24 24)`} />
        ))}
        <circle cx="24" cy="24" r="3.5" />
      </>
    ),
  },
  Aldehydes: {
    color: "#3d73a8",
    shape: (
      <>
        <path d="M20 12c2 11 5 14 15 16-10 2-13 5-15 16-2-11-5-14-15-16 10-2 13-5 15-16Z" />
        <path d="M36 4c1 6 2 7 8 8-6 1-7 2-8 8-1-6-2-7-8-8 6-1 7-2 8-8Z" />
      </>
    ),
  },
  Musk: {
    color: "#7d6f66",
    shape: (
      <>
        <path d="M14 34c-8 1-11-10-3-13-2-9 9-13 13-7 5-7 16-2 13 6 9 1 8 14-1 14 0 8-11 10-13 4-3 5-10 3-9-4Z" />
        <path d="M17 24c2-3 5-3 7-1M27 29c2 2 5 2 7 0" fill="none" />
      </>
    ),
  },
};

export default function NoteArt({ note }: { note: string }) {
  const { color, shape } = art[note];
  return (
    <svg
      viewBox="0 0 48 48"
      width="48"
      height="48"
      fill={color}
      fillOpacity="0.18"
      stroke={color}
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {shape}
    </svg>
  );
}
