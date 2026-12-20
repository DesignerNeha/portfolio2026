import React, { useId } from "react";

/**
 * Pixel-platformer kit. Original art: every sprite is a tiny bitmap drawn
 * here, in this portfolio's own palette. Shapes render with crisp edges.
 *
 * Bitmaps: one string per row, one character per pixel, "." = empty.
 */

export const PAL = {
  skyTop: "#6EC1F0",
  cloud: "#FFFFFF",
  cloudShade: "#CDE8F6",
  farHill: "#8FCBB0",
  farHillLight: "#A9D9C2",
  farHillDark: "#78B89C",
  hill: "#5FB35A",
  hillLight: "#82C96C",
  hillDark: "#4C9A49",
  grass: "#5DB33F",
  grassLight: "#8ED45C",
  grassDark: "#3E8A2E",
  dirt: "#C98B52",
  dirtDark: "#A86C38",
  dirtLight: "#E3AB70",
  path: "#E6BC84",
  pathDark: "#CF9E62",
  pathLight: "#F3D3A4",
  trunk: "#7A4E2C",
  pine: "#2F7A4A",
  pineLight: "#3E9158",
  leaf: "#4FA24A",
  leafLight: "#6CBB52",
  leafDark: "#3D8A3B",
  stone: "#9DA3A8",
  stoneDark: "#7E858B",
  white: "#FFFFFF",
  yellow: "#F6C744",
  rust: "#BF4B0A",
};

/** Turns a bitmap into rects, merging runs of the same colour on a row. */
export function Sprite({
  rows,
  colors,
  x = 0,
  y = 0,
  u = 4,
  anchor = "bottom-center",
}: {
  rows: string[];
  colors: Record<string, string>;
  x?: number;
  y?: number;
  u?: number;
  anchor?: "bottom-center" | "top-left";
}) {
  const w = Math.max(...rows.map((r) => r.length));
  const ox = anchor === "bottom-center" ? x - (w * u) / 2 : x;
  const oy = anchor === "bottom-center" ? y - rows.length * u : y;
  const rects: React.ReactNode[] = [];
  rows.forEach((row, j) => {
    let i = 0;
    while (i < row.length) {
      const c = row[i];
      if (c === "." || !colors[c]) {
        i++;
        continue;
      }
      let k = i + 1;
      while (k < row.length && row[k] === c) k++;
      rects.push(<rect key={`${j}-${i}`} x={ox + i * u} y={oy + j * u} width={(k - i) * u} height={u} fill={colors[c]} />);
      i = k;
    }
  });
  return <g shapeRendering="crispEdges">{rects}</g>;
}

export function rng(seed: number) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/* ------------------------------------------------------------------ sprites */

const CLOUD_A = [
  "......wwww........",
  "..ww.wwwwwww..ww..",
  ".wwwwwwwwwwwwwwww.",
  "wwwwwwwwwwwwwwwwww",
  "wwwwwwwwwwwwwwwwww",
  ".ssssssssssssssss.",
];
const CLOUD_B = [
  ".....www....",
  "...wwwwww...",
  ".wwwwwwwwww.",
  "wwwwwwwwwwww",
  ".ssssssssss.",
];
const PINE = [
  "....d....",
  "...ddd...",
  "...dld...",
  "..ddddd..",
  "..dlddd..",
  ".ddddddd.",
  "...ddd...",
  "..ddldd..",
  ".ddddddd.",
  "ddddlllld",
  "ddddddddd",
  "....t....",
  "....t....",
];
const ROUND_TREE = [
  "..ggggg..",
  ".glllggg.",
  "gllgggggg",
  "glggggggk",
  "gggggggkk",
  "ggggggkkk",
  ".gggkkkk.",
  "..kkkkk..",
  "....t....",
  "....t....",
  "...ttt...",
];
const BUSH = [
  "...llll......",
  "..llllllg.ll.",
  ".llggglllllll",
  "ggggggggggggg",
  "kkkkkkkkkkkkk",
];
const FLOWER = [".p.", "pyp", ".p.", ".s.", "ss."];
const ROCK = ["..oooo..", ".oooooo.", "ooooookk", "oookkkkk"];
const SPARK = ["..y..", ".yyy.", "yyyyy", ".yyy.", "..y.."];

export const PixelCloud = ({ x, y, u = 6, small = false }: { x: number; y: number; u?: number; small?: boolean }) => (
  <Sprite rows={small ? CLOUD_B : CLOUD_A} colors={{ w: PAL.cloud, s: PAL.cloudShade }} x={x} y={y} u={u} />
);
export const PixelPine = ({ x, y, u = 6 }: { x: number; y: number; u?: number }) => (
  <Sprite rows={PINE} colors={{ d: PAL.pine, l: PAL.pineLight, t: PAL.trunk }} x={x} y={y} u={u} />
);
export const PixelTree = ({ x, y, u = 6 }: { x: number; y: number; u?: number }) => (
  <Sprite rows={ROUND_TREE} colors={{ g: PAL.leaf, l: PAL.leafLight, k: PAL.leafDark, t: PAL.trunk }} x={x} y={y} u={u} />
);
export const PixelBush = ({ x, y, u = 6 }: { x: number; y: number; u?: number }) => (
  <Sprite rows={BUSH} colors={{ g: PAL.leaf, l: PAL.leafLight, k: PAL.leafDark }} x={x} y={y} u={u} />
);
export const PixelFlower = ({ x, y, u = 4, petal = PAL.white }: { x: number; y: number; u?: number; petal?: string }) => (
  <Sprite rows={FLOWER} colors={{ p: petal, y: PAL.yellow, s: PAL.grassDark }} x={x} y={y} u={u} />
);
export const PixelRock = ({ x, y, u = 6 }: { x: number; y: number; u?: number }) => (
  <Sprite rows={ROCK} colors={{ o: PAL.stone, k: PAL.stoneDark }} x={x} y={y} u={u} />
);
export const PixelSpark = ({ x, y, u = 3 }: { x: number; y: number; u?: number }) => (
  <Sprite rows={SPARK} colors={{ y: PAL.yellow }} x={x} y={y} u={u} />
);

/* ------------------------------------------------------------------ layers */

export function PixelCloudLayer({ width, seed = 3, top = 40, spread = 260, u = 7 }: { width: number; seed?: number; top?: number; spread?: number; u?: number }) {
  const r = rng(seed);
  const out: React.ReactNode[] = [];
  for (let x = 80; x < width; x += 300 + r() * 380) {
    out.push(<PixelCloud key={x} x={x} y={top + 40 + r() * spread} u={u * (0.75 + r() * 0.5)} small={r() > 0.6} />);
  }
  return <>{out}</>;
}

/** Stepped, blocky hills: a random walk of heights in whole blocks. */
export function PixelHills({
  width,
  base,
  min,
  max,
  block = 24,
  seed = 7,
  fill = PAL.hill,
  light = PAL.hillLight,
  dark = PAL.hillDark,
  trees = 0,
  treeU = 6,
}: {
  width: number;
  base: number;
  min: number;
  max: number;
  block?: number;
  seed?: number;
  fill?: string;
  light?: string;
  dark?: string;
  /** chance (0-1) of a tree on a column */
  trees?: number;
  treeU?: number;
}) {
  const r = rng(seed);
  const cols = Math.ceil(width / block) + 1;
  const lo = Math.round(min / block);
  const hi = Math.round(max / block);
  let h = Math.round((lo + hi) / 2);
  let run = 0;
  const heights: number[] = [];
  for (let i = 0; i < cols; i++) {
    if (run <= 0) {
      const step = r();
      h += step < 0.35 ? -1 : step > 0.65 ? 1 : 0;
      h = Math.max(lo, Math.min(hi, h));
      run = 2 + Math.floor(r() * 4);
    }
    run--;
    heights.push(h);
  }
  const body: React.ReactNode[] = [];
  const caps: React.ReactNode[] = [];
  const dots: React.ReactNode[] = [];
  const deco: React.ReactNode[] = [];
  const px = block / 4;
  heights.forEach((hb, i) => {
    const x = i * block;
    const top = base - hb * block;
    body.push(<rect key={`b${i}`} x={x} y={top} width={block} height={base - top + 2} fill={fill} />);
    caps.push(<rect key={`c${i}`} x={x} y={top} width={block} height={px} fill={light} />);
    if (r() > 0.55) dots.push(<rect key={`d${i}`} x={x + px * Math.floor(r() * 3)} y={top + block * (1 + Math.floor(r() * Math.max(1, hb - 1)))} width={px} height={px} fill={dark} />);
    if (trees && r() < trees && i > 0) deco.push(r() > 0.5 ? <PixelPine key={`t${i}`} x={x + block / 2} y={top} u={treeU} /> : <PixelTree key={`t${i}`} x={x + block / 2} y={top} u={treeU} />);
  });
  return (
    <g shapeRendering="crispEdges">
      {deco}
      {body}
      {caps}
      {dots}
    </g>
  );
}

/** Grass + dirt ground strip as a repeating pattern (SVG units). */
export function PixelGroundPattern({ id, u = 4 }: { id: string; u?: number }) {
  // 16 x 24 pixel tile
  const tile = [
    "GgGGGGgGGGGgGGGG",
    "GGGGGGGGGGGGGGGG",
    "GGGGGGGGGGGGGGGG",
    "kkkkGkkkkkkkGkkk",
    "dddkkddddddddkdd",
    "dddddddldddddddd",
    "dddDdddddddddddd",
    "dddddddddddDdddd",
    "ddlddddddddddddd",
    "dddddddddddddldd",
    "ddddddDddddddddd",
    "dddddddddddddddd",
    "ddddddddddlddddd",
    "dDdddddddddddddd",
    "ddddddddddddddDd",
    "dddddldddddddddd",
    "dddddddddddddddd",
    "ddddddddDddddddd",
    "dddddddddddddddd",
    "ddddddddddddlddd",
    "dddDdddddddddddd",
    "dddddddddddddddd",
    "ddddddddddddDddd",
    "dddddddddddddddd",
  ];
  return (
    <pattern id={id} width={16 * u} height={24 * u} patternUnits="userSpaceOnUse">
      <Sprite rows={tile} colors={{ G: PAL.grass, g: PAL.grassLight, k: PAL.grassDark, d: PAL.dirt, D: PAL.dirtDark, l: PAL.dirtLight }} u={u} anchor="top-left" />
    </pattern>
  );
}

/** A ground strip that fills its box: use in HTML with a fixed height. */
export function GroundStrip({ className = "", u = 4 }: { className?: string; u?: number }) {
  const id = useId().replace(/:/g, "");
  return (
    <svg className={className} width="100%" height="100%" aria-hidden="true" preserveAspectRatio="none">
      <defs>
        <PixelGroundPattern id={`g${id}`} u={u} />
      </defs>
      <rect width="100%" height="100%" fill={`url(#g${id})`} />
    </svg>
  );
}
