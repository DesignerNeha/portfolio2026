import React from "react";
import { rng } from "@/components/pixel/pixel";
import { GROUND, PATH_TOP, PATH_BOTTOM } from "./scenery";

/**
 * The town's 2.5D world, back to front:
 *   sky → sun → clouds → far mountains → near mountains → far hills →
 *   near hills → the street (buildings) → foreground.
 * Farther layers are paler and hazier; nearer ones richer and darker.
 * Every layer is an SVG 1000 units tall. Gradient ids carry a per-layer
 * prefix (`p`) so layers never share one.
 */

type Pt = [number, number];
const poly = (pts: Pt[]) => pts.map(([x, y]) => `${x.toFixed(1)},${y.toFixed(1)}`).join(" ");
const lerp = (a: Pt, b: Pt, t: number): Pt => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];
/** point at t (0-1) along a polyline whose vertices sit at the given ts */
function along(line: { t: number; p: Pt }[], t: number): Pt {
  for (let i = 0; i < line.length - 1; i++) {
    const a = line[i];
    const b = line[i + 1];
    if (t <= b.t) return lerp(a.p, b.p, (t - a.t) / (b.t - a.t || 1));
  }
  return line[line.length - 1].p;
}

// ================================================================= texture

/**
 * Painterly texture, shared by every layer: a fine paper grain and a soft
 * watercolour wash (two small seamless tiles in /public/textures), laid over
 * a shape at low opacity so flat fills read as painted.
 */
export function TextureDefs({ p }: { p: string }) {
  return (
    <defs>
      <pattern id={`${p}-grain`} patternUnits="userSpaceOnUse" width="220" height="220">
        <image href="/textures/grain.png" width="220" height="220" />
      </pattern>
      <pattern id={`${p}-wash`} patternUnits="userSpaceOnUse" width="1100" height="1100">
        <image href="/textures/wash.png" width="1100" height="1100" />
      </pattern>
    </defs>
  );
}

/** grain + wash over everything inside `clip` */
export function Texture({ p, clip, x, y, w, h, grain = 0.22, wash = 0.3 }: { p: string; clip: string; x: number; y: number; w: number; h: number; grain?: number; wash?: number }) {
  return (
    <g clipPath={`url(#${clip})`} pointerEvents="none">
      <rect x={x} y={y} width={w} height={h} fill={`url(#${p}-wash)`} opacity={wash} />
      <rect x={x} y={y} width={w} height={h} fill={`url(#${p}-grain)`} opacity={grain} />
    </g>
  );
}

// ================================================================= birds

/** a small flock crossing the sky now and then, wings flapping (styles: `.birds` in town.css) */
const FLOCK: [number, number, number][] = [
  [0, 0, 1],
  [26, 10, 0.8],
  [-20, 14, 0.85],
  [48, 22, 0.7],
];
export function Birds({ className = "", flocks = 2 }: { className?: string; flocks?: number }) {
  return (
    <div className={`birds ${className}`} aria-hidden="true">
      {Array.from({ length: flocks }, (_, f) => (
        <div key={f} className={`birds-flock birds-flock-${f}`}>
          {FLOCK.map(([x, y, s], i) => (
            <svg
              key={i}
              className="bird"
              viewBox="0 0 24 10"
              style={{ left: x, top: y, width: 22 * s, animationDelay: `${-i * 0.13}s` }}
            >
              <path d="M1 7 Q6 1 12 7 Q18 1 23 7" fill="none" stroke="#3E4E66" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          ))}
        </div>
      ))}
    </div>
  );
}

// ================================================================= clouds

/** one cloud outline, in the cloud's own units (every cloud shares it) */
const CLOUD_SHAPE = (
  <>
    <circle cx="44" cy="42" r="26" />
    <circle cx="84" cy="28" r="36" />
    <circle cx="128" cy="38" r="30" />
    <circle cx="160" cy="50" r="18" />
    <rect x="20" y="40" width="156" height="28" rx="14" />
  </>
);

export function CloudDefs({ p }: { p: string }) {
  return (
    <>
      <TextureDefs p={p} />
      <defs>
        <linearGradient id={`${p}-cloud`} gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="0" y2="70">
          <stop offset="0" stopColor="#FFFFFF" />
          <stop offset="0.5" stopColor="#FFFFFF" />
          <stop offset="1" stopColor="#D2E3F1" />
        </linearGradient>
        <linearGradient id={`${p}-belly`} gradientUnits="userSpaceOnUse" x1="0" y1="30" x2="0" y2="70">
          <stop offset="0" stopColor="#BCD3EA" stopOpacity="0" />
          <stop offset="1" stopColor="#A9C3DE" stopOpacity="0.75" />
        </linearGradient>
        <clipPath id={`${p}-cloudClip`}>{CLOUD_SHAPE}</clipPath>
      </defs>
    </>
  );
}

export function Cloud({ x, y, s, p }: { x: number; y: number; s: number; p: string }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <ellipse cx="96" cy="64" rx="92" ry="12" fill="#B9D3E8" opacity="0.45" />
      <g fill={`url(#${p}-cloud)`}>{CLOUD_SHAPE}</g>
      <g clipPath={`url(#${p}-cloudClip)`}>
        {/* a cool, shaded underside */}
        <ellipse cx="98" cy="72" rx="96" ry="26" fill={`url(#${p}-belly)`} />
        {/* sunlit tops */}
        <g fill="#FFFFFF">
          <circle cx="76" cy="16" r="13" />
          <circle cx="122" cy="20" r="10" />
          <circle cx="40" cy="28" r="9" />
        </g>
        <rect x="0" y="-12" width="200" height="90" fill={`url(#${p}-grain)`} opacity="0.12" />
      </g>
    </g>
  );
}

/** high, thin streaks of cirrus: a little structure in the open sky */
export function Wisps({ width, p, seed = 3, y0 = 40, y1 = 260, count = 6 }: { width: number; p: string; seed?: number; y0?: number; y1?: number; count?: number }) {
  const r = rng(seed);
  const out: React.ReactNode[] = [];
  for (let i = 0; i < count; i++) {
    const x = r() * width;
    const y = y0 + r() * (y1 - y0);
    const w = 160 + r() * 260;
    out.push(
      <g key={i} transform={`translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${(-4 + r() * 5).toFixed(1)})`} opacity={(0.45 + r() * 0.35).toFixed(2)}>
        <ellipse cx="0" cy="0" rx={w / 2} ry="5" fill={`url(#${p}-wisp)`} />
        <ellipse cx={w * 0.12} cy="9" rx={w * 0.34} ry="3.5" fill={`url(#${p}-wisp)`} />
        <ellipse cx={-w * 0.16} cy="-8" rx={w * 0.26} ry="3" fill={`url(#${p}-wisp)`} />
      </g>
    );
  }
  return (
    <>
      <defs>
        <linearGradient id={`${p}-wisp`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#FFFFFF" stopOpacity="0" />
          <stop offset="0.35" stopColor="#FFFFFF" stopOpacity="0.85" />
          <stop offset="0.7" stopColor="#FFFFFF" stopOpacity="0.6" />
          <stop offset="1" stopColor="#FFFFFF" stopOpacity="0" />
        </linearGradient>
      </defs>
      {out}
    </>
  );
}

export function CloudLayer({ width, p, seed = 5 }: { width: number; p: string; seed?: number }) {
  const r = rng(seed);
  const out: React.ReactNode[] = [];
  for (let x = 60; x < width; x += 340 + r() * 420) {
    out.push(<Cloud key={x} x={x} y={30 + r() * 210} s={0.55 + r() * 0.7} p={p} />);
  }
  return (
    <>
      <CloudDefs p={p} />
      <Wisps width={width} p={p} seed={seed + 1} count={Math.max(3, Math.round(width / 700))} />
      {out}
    </>
  );
}

// ================================================================= mountains (pahad)

type Range = {
  lit: [string, string];
  shade: [string, string];
  snow: [string, string];
  haze: string;
};

export const FAR_RANGE: Range = {
  lit: ["#C3D3EC", "#B2C5E2"],
  shade: ["#99AFD3", "#93AACD"],
  snow: ["#FFFFFF", "#DCE6F3"],
  haze: "#DDEBF5",
};
export const NEAR_RANGE: Range = {
  lit: ["#9DBFC3", "#86ACAA"],
  shade: ["#7096A1", "#668C8F"],
  snow: ["#FFFFFF", "#D3E2EC"],
  haze: "#CFE5E2",
};

export function Mountains({
  width,
  p,
  seed,
  base,
  minH,
  maxH,
  gap,
  range,
  snowAbove = 0,
}: {
  width: number;
  p: string;
  seed: number;
  base: number;
  minH: number;
  maxH: number;
  gap: number;
  range: Range;
  /** only peaks taller than this get snow */
  snowAbove?: number;
}) {
  const r = rng(seed);
  type Peak = { x: number; h: number; wl: number; wr: number; jitter: number[]; snow: number };
  const peaks: Peak[] = [];
  for (let x = -gap * 0.4; x < width + gap; x += gap * (0.6 + r() * 0.65)) {
    const h = minH + r() * (maxH - minH);
    peaks.push({ x, h, wl: h * (0.95 + r() * 0.55), wr: h * (1 + r() * 0.6), jitter: Array.from({ length: 12 }, () => r() * 2 - 1), snow: 0.22 + r() * 0.1 });
  }
  // tallest at the back, smaller ones overlap in front
  peaks.sort((a, b) => b.h - a.h);
  const outlines: string[] = [];
  const gullies: string[] = [];
  const ledges: string[] = [];

  const shapes = peaks.map((pk, i) => {
    const P: Pt = [pk.x, base - pk.h];
    const L: Pt = [pk.x - pk.wl, base + 2];
    const R: Pt = [pk.x + pk.wr, base + 2];
    const j = pk.jitter;
    const left = [
      { t: 0, p: P },
      { t: 0.4, p: [lerp(P, L, 0.4)[0] + j[0] * pk.h * 0.04, lerp(P, L, 0.4)[1] + j[1] * pk.h * 0.025] as Pt },
      { t: 0.68, p: [lerp(P, L, 0.68)[0] + j[2] * pk.h * 0.05, lerp(P, L, 0.68)[1] + j[3] * pk.h * 0.03] as Pt },
      { t: 1, p: L },
    ];
    const right = [
      { t: 0, p: P },
      { t: 0.36, p: [lerp(P, R, 0.36)[0] + j[4] * pk.h * 0.04, lerp(P, R, 0.36)[1] + j[5] * pk.h * 0.025] as Pt },
      { t: 0.64, p: [lerp(P, R, 0.64)[0] + j[6] * pk.h * 0.05, lerp(P, R, 0.64)[1] + j[7] * pk.h * 0.03] as Pt },
      { t: 1, p: R },
    ];
    const foot: Pt = [pk.x + pk.wr * 0.18, base + 2];
    const ridge = [0, 0.2, 0.42, 0.64, 0.84, 1].map((t, k) => {
      const q = lerp(P, foot, t);
      const zig = k === 0 || k === 5 ? 0 : (k % 2 ? 1 : -1) * pk.h * 0.045 * (0.6 + Math.abs(j[8 + (k % 4)]));
      return { t, p: [q[0] + zig, q[1]] as Pt };
    });

    const litPts: Pt[] = [...left.map((v) => v.p), ...ridge.slice().reverse().map((v) => v.p)];
    const shadePts: Pt[] = [...ridge.map((v) => v.p), ...right.slice().reverse().map((v) => v.p)];
    outlines.push(poly(litPts), poly(shadePts));

    // rock structure: gullies running down the shaded face, ledges catching light on the lit face
    const down: Pt = [(R[0] - P[0]) * 0.2, (R[1] - P[1]) * 0.2];
    for (const t of [0.26, 0.42, 0.58, 0.74, 0.9]) {
      const a = along(ridge, t);
      const k = 0.6 + Math.abs(j[(t * 10) % 12 | 0]) * 0.8;
      gullies.push(`M${a[0].toFixed(1)} ${a[1].toFixed(1)} q${(down[0] * 0.4 * k).toFixed(1)} ${(down[1] * 0.3 * k).toFixed(1)} ${(down[0] * k).toFixed(1)} ${(down[1] * k).toFixed(1)}`);
    }
    for (const t of [0.34, 0.52, 0.7, 0.86]) {
      const a = along(left, t);
      const b = along(ridge, t);
      const m = lerp(a, b, 0.55);
      ledges.push(`M${a[0].toFixed(1)} ${a[1].toFixed(1)} Q${lerp(a, m, 0.5)[0].toFixed(1)} ${(lerp(a, m, 0.5)[1] - pk.h * 0.02).toFixed(1)} ${m[0].toFixed(1)} ${m[1].toFixed(1)}`);
    }

    let snow: React.ReactNode = null;
    if (pk.h > snowAbove) {
      const s = pk.snow;
      const a = along(left, s);
      const m = along(ridge, s * 1.05);
      const b = along(right, s * 0.85);
      const d1 = lerp(a, m, 0.33);
      const d2 = lerp(a, m, 0.66);
      const e1 = lerp(m, b, 0.5);
      const drip = pk.h * 0.06;
      const snowLit: Pt[] = [P, along(left, s * 0.5), a, [d1[0], d1[1] + drip], [d2[0], d2[1] - drip * 0.3], m, along(ridge, s * 0.5)];
      const snowShade: Pt[] = [P, along(ridge, s * 0.5), m, [e1[0], e1[1] + drip * 0.8], b, along(right, s * 0.5)];
      snow = (
        <>
          <polygon points={poly(snowLit)} fill={range.snow[0]} />
          <polygon points={poly(snowShade)} fill={range.snow[1]} />
        </>
      );
    }
    const sw = Math.max(1.4, pk.h * 0.012);
    return (
      <g key={i}>
        <polygon points={poly(litPts)} fill={`url(#${p}-lit)`} />
        <polygon points={poly(shadePts)} fill={`url(#${p}-shade)`} />
        <path d={gullies.slice(-5).join(" ")} fill="none" stroke="#24405E" strokeOpacity="0.16" strokeWidth={sw} strokeLinecap="round" />
        <path d={ledges.slice(-4).join(" ")} fill="none" stroke="#FFFFFF" strokeOpacity="0.22" strokeWidth={sw * 0.8} strokeLinecap="round" />
        {snow}
      </g>
    );
  });

  return (
    <>
      <defs>
        <linearGradient id={`${p}-lit`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={range.lit[0]} />
          <stop offset="1" stopColor={range.lit[1]} />
        </linearGradient>
        <linearGradient id={`${p}-shade`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={range.shade[0]} />
          <stop offset="1" stopColor={range.shade[1]} />
        </linearGradient>
        <linearGradient id={`${p}-haze`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={range.haze} stopOpacity="0" />
          <stop offset="1" stopColor={range.haze} stopOpacity="0.95" />
        </linearGradient>
      </defs>
      <TextureDefs p={p} />
      <defs>
        <clipPath id={`${p}-clip`}>
          {outlines.map((pts, k) => (
            <polygon key={k} points={pts} />
          ))}
        </clipPath>
      </defs>
      {shapes}
      <Texture p={p} clip={`${p}-clip`} x={-200} y={base - maxH - 20} w={width + 400} h={maxH + 40} grain={0.2} wash={0.32} />
      {/* atmospheric haze pooling at the foot of the range */}
      <rect x="0" y={base - minH * 0.85} width={width} height={minH * 0.85 + 2} fill={`url(#${p}-haze)`} />
      <rect x="0" y={base + 1} width={width} height={1000 - base} fill={range.haze} />
    </>
  );
}

// ================================================================= trees

const LEAF_TONES: [string, string, string][] = [
  ["#9BE07A", "#5DB548", "#3C8A35"],
  ["#B5DE6E", "#7DBE45", "#55922E"],
  ["#86D88A", "#4FAE5A", "#2F7F45"],
];

export function TreeDefs({ p }: { p: string }) {
  return (
    <>
    <TextureDefs p={p} />
    <defs>
      <radialGradient id={`${p}-clumpDark`} cx="0.5" cy="0.5" r="0.5">
        <stop offset="0" stopColor="#14421F" stopOpacity="0.3" />
        <stop offset="1" stopColor="#14421F" stopOpacity="0" />
      </radialGradient>
      <radialGradient id={`${p}-clumpLight`} cx="0.5" cy="0.5" r="0.5">
        <stop offset="0" stopColor="#F4FFD8" stopOpacity="0.42" />
        <stop offset="1" stopColor="#F4FFD8" stopOpacity="0" />
      </radialGradient>
      {LEAF_TONES.map(([hi, mid, lo], i) => (
        <radialGradient key={i} id={`${p}-leaf${i}`} cx="0.36" cy="0.3" r="0.78">
          <stop offset="0" stopColor={hi} />
          <stop offset="0.5" stopColor={mid} />
          <stop offset="1" stopColor={lo} />
        </radialGradient>
      ))}
      <linearGradient id={`${p}-pineL`} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#4FA868" />
        <stop offset="1" stopColor="#2F7A4A" />
      </linearGradient>
      <linearGradient id={`${p}-pineR`} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#2F7A4A" />
        <stop offset="1" stopColor="#1F5A36" />
      </linearGradient>
      <clipPath id={`${p}-treeClip`}>
        {TREE_BALLS.map(([cx, cy, r], i) => (
          <circle key={i} cx={cx} cy={cy} r={r} />
        ))}
      </clipPath>
      <clipPath id={`${p}-bushClip`}>
        {BUSH_BALLS.map(([cx, cy, r], i) => (
          <circle key={i} cx={cx} cy={cy} r={r} />
        ))}
      </clipPath>
      <radialGradient id={`${p}-ao`} cx="0.5" cy="0.5" r="0.5">
        <stop offset="0" stopColor="#1F3A10" stopOpacity="0.35" />
        <stop offset="1" stopColor="#1F3A10" stopOpacity="0" />
      </radialGradient>
    </defs>
    </>
  );
}

/** Round, puffy tree: overlapping lit spheres. */
export function Tree({ x, y, s = 1, tone = 0, p }: { x: number; y: number; s?: number; tone?: number; p: string }) {
  const f = `url(#${p}-leaf${tone % 3})`;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <ellipse cx="4" cy="0" rx="52" ry="9" fill={`url(#${p}-ao)`} />
      <path d="M-7 0 L-5 -70 L5 -70 L7 0 Z" fill="#7A4E2C" />
      <path d="M1 0 L1 -70 L5 -70 L7 0 Z" fill="#5E3B20" />
      <circle cx="-26" cy="-78" r="30" fill={f} />
      <circle cx="26" cy="-80" r="32" fill={f} />
      <circle cx="0" cy="-112" r="38" fill={f} />
      <circle cx="-4" cy="-72" r="26" fill={f} />
      {/* leaf clumps: soft shadowed clusters low on the right, sunlit ones up on the left */}
      <g clipPath={`url(#${p}-treeClip)`}>
        {clumps(TREE_BALLS, p)}
        <rect x="-60" y="-152" width="120" height="110" fill={`url(#${p}-grain)`} opacity="0.3" />
      </g>
    </g>
  );
}

type Ball = [number, number, number];
const TREE_BALLS: Ball[] = [
  [-26, -78, 30],
  [26, -80, 32],
  [0, -112, 38],
  [-4, -72, 26],
];
const BUSH_BALLS: Ball[] = [
  [-38, -22, 34],
  [34, -20, 32],
  [0, -44, 42],
];
/** small overlapping clumps hugging each ball's shaded edge, and lit ones near its top-left */
function clumps(balls: Ball[], p: string) {
  const out: React.ReactNode[] = [];
  balls.forEach(([cx, cy, r], b) => {
    [18, 52, 88, 122].forEach((deg, k) => {
      const t = (deg * Math.PI) / 180;
      out.push(<circle key={`s${b}${k}`} cx={(cx + Math.cos(t) * r * 0.74).toFixed(1)} cy={(cy + Math.sin(t) * r * 0.74).toFixed(1)} r={(r * 0.5).toFixed(1)} fill={`url(#${p}-clumpDark)`} />);
    });
    [205, 240, 272].forEach((deg, k) => {
      const t = (deg * Math.PI) / 180;
      out.push(<circle key={`l${b}${k}`} cx={(cx + Math.cos(t) * r * 0.48).toFixed(1)} cy={(cy + Math.sin(t) * r * 0.48).toFixed(1)} r={(r * 0.36).toFixed(1)} fill={`url(#${p}-clumpLight)`} />);
    });
  });
  return out;
}

/** Pine: stacked tiers, lit on the left, shaded on the right. */
export function Pine({ x, y, s = 1, p }: { x: number; y: number; s?: number; p: string }) {
  const tiers = [
    [-150, 26, -112],
    [-120, 38, -74],
    [-88, 50, -32],
  ];
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <ellipse cx="4" cy="0" rx="46" ry="8" fill={`url(#${p}-ao)`} />
      <rect x="-6" y="-36" width="12" height="36" fill="#6E4A2E" />
      <rect x="0" y="-36" width="6" height="36" fill="#553820" />
      {tiers.map(([top, hw, bot], i) => (
        <g key={i}>
          <path d={`M0 ${top} L${-hw} ${bot} Q0 ${bot + 10} ${hw} ${bot} Z`} fill={`url(#${p}-pineL)`} />
          <path d={`M0 ${top} L${hw} ${bot} Q${hw * 0.5} ${bot + 6} ${hw * 0.12} ${bot + 6} Z`} fill={`url(#${p}-pineR)`} />
          {/* needles: short strokes fanning down each tier */}
          <path
            d={[0.3, 0.55, 0.8].map((t) => `M${(-hw * t * 0.9).toFixed(1)} ${(top + (bot - top) * t).toFixed(1)} l${(-hw * 0.18).toFixed(1)} ${(hw * 0.32).toFixed(1)} M${(hw * t * 0.7).toFixed(1)} ${(top + (bot - top) * t).toFixed(1)} l${(hw * 0.16).toFixed(1)} ${(hw * 0.3).toFixed(1)}`).join(" ")}
            fill="none"
            stroke="#173F27"
            strokeOpacity="0.3"
            strokeWidth="2.4"
            strokeLinecap="round"
          />
          <path d={`M${(-hw * 0.2).toFixed(1)} ${(top + (bot - top) * 0.45).toFixed(1)} l${(-hw * 0.2).toFixed(1)} ${(hw * 0.3).toFixed(1)}`} stroke="#B8F0B0" strokeOpacity="0.4" strokeWidth="2" strokeLinecap="round" />
        </g>
      ))}
    </g>
  );
}

// ================================================================= rolling hills

export function Hills({
  width,
  p,
  seed,
  top,
  amp,
  colors,
  trees = 0,
  treeScale = 0.5,
}: {
  width: number;
  p: string;
  seed: number;
  /** average crest height (y) */
  top: number;
  amp: number;
  colors: [string, string];
  /** trees per 1000 units */
  trees?: number;
  treeScale?: number;
}) {
  const r = rng(seed);
  const ph = [r() * 6.28, r() * 6.28, r() * 6.28];
  const yAt = (x: number) => top - amp * (0.55 * Math.sin(x / 520 + ph[0]) + 0.3 * Math.sin(x / 230 + ph[1]) + 0.15 * Math.sin(x / 97 + ph[2]));
  let crest = `M0 ${yAt(0).toFixed(1)}`;
  for (let x = 20; x <= width + 20; x += 20) crest += ` L${x} ${yAt(x).toFixed(1)}`;
  const d = `M0 1000 L${crest.slice(1)} L${width + 20} 1000 Z`;
  // grass: a fringe of blades along the crest, and tufts scattered down the slope
  // (all in two paths, so thousands of marks still draw cheaply)
  const blade = Math.max(5, amp * 0.22);
  let fringe = "";
  for (let x = 4 + r() * 6; x < width + 20; x += blade * (1.3 + r() * 1.4)) {
    const y = yAt(x) + 3;
    const h = blade * (0.7 + r() * 0.6);
    fringe += `M${(x - h * 0.45).toFixed(1)} ${(y + 2).toFixed(1)} q${(h * 0.2).toFixed(1)} ${(-h).toFixed(1)} ${(h * 0.3).toFixed(1)} ${(-h * 0.1).toFixed(1)} q${(h * 0.15).toFixed(1)} ${(-h * 1.2).toFixed(1)} ${(h * 0.32).toFixed(1)} 0 q${(h * 0.18).toFixed(1)} ${(-h * 0.9).toFixed(1)} ${(h * 0.32).toFixed(1)} ${(h * 0.1).toFixed(1)} Z `;
  }
  let tuftsDark = "";
  let tuftsLight = "";
  for (let x = r() * 10; x < width; x += 9 + r() * 14) {
    const y0 = yAt(x);
    const y = y0 + 14 + Math.pow(r(), 1.6) * (1000 - y0 - 14);
    const sz = blade * (0.55 + ((y - y0) / (1000 - y0)) * 0.9);
    const m = `M${x.toFixed(1)} ${y.toFixed(1)} l${(-sz * 0.35).toFixed(1)} ${(-sz * 0.8).toFixed(1)} M${x.toFixed(1)} ${y.toFixed(1)} l${(sz * 0.05).toFixed(1)} ${(-sz).toFixed(1)} M${x.toFixed(1)} ${y.toFixed(1)} l${(sz * 0.38).toFixed(1)} ${(-sz * 0.75).toFixed(1)} `;
    if (r() > 0.35) tuftsDark += m;
    else tuftsLight += m;
  }
  const deco: React.ReactNode[] = [];
  if (trees) {
    const step = 1000 / trees;
    for (let x = step * r(); x < width; x += step * (0.5 + r())) {
      const y = yAt(x) + 10 + r() * 30;
      const sc = treeScale * (0.75 + r() * 0.5);
      deco.push(r() > 0.45 ? <Tree key={x} x={x} y={y} s={sc} tone={Math.floor(r() * 3)} p={p} /> : <Pine key={x} x={x} y={y} s={sc} p={p} />);
    }
  }
  return (
    <>
      <TreeDefs p={p} />
      <defs>
        <linearGradient id={`${p}-fill`} gradientUnits="userSpaceOnUse" x1="0" y1={top - amp} x2="0" y2={1000}>
          <stop offset="0" stopColor={colors[0]} />
          <stop offset="1" stopColor={colors[1]} />
        </linearGradient>
        <clipPath id={`${p}-clip`}>
          <path d={d} />
        </clipPath>
      </defs>
      <path d={d} fill={`url(#${p}-fill)`} />
      <Texture p={p} clip={`${p}-clip`} x={0} y={top - amp * 1.2} w={width + 20} h={1000 - top + amp * 1.2} grain={0.24} wash={0.36} />
      <path d={tuftsDark} fill="none" stroke="#2E6B22" strokeOpacity="0.3" strokeWidth={Math.max(1.2, blade * 0.16)} strokeLinecap="round" />
      <path d={tuftsLight} fill="none" stroke="#E6FFC2" strokeOpacity="0.4" strokeWidth={Math.max(1.2, blade * 0.16)} strokeLinecap="round" />
      {/* a soft sunlit rim along the crest, fringed with blades of grass */}
      <path d={crest} fill="none" stroke="#FFFFFF" strokeOpacity="0.28" strokeWidth="6" transform="translate(0 4)" />
      <path d={fringe} fill={colors[0]} />
      {deco}
    </>
  );
}

// ================================================================= the street

export function Street({ width }: { width: number }) {
  const r = rng(19);
  const cobbles: React.ReactNode[] = [];
  for (let x = 20; x < width; x += 46 + r() * 70) {
    const y = PATH_TOP + 14 + r() * (PATH_BOTTOM - PATH_TOP - 30);
    const w = 14 + r() * 18;
    cobbles.push(
      <g key={x}>
        <ellipse cx={x} cy={y + 2} rx={w} ry={w * 0.32} fill="#C99A5E" opacity="0.55" />
        <ellipse cx={x} cy={y} rx={w} ry={w * 0.32} fill="#F7DDB0" />
      </g>
    );
  }
  const scallop: string[] = [];
  for (let x = 0; x < width + 40; x += 36) scallop.push(`a18 12 0 0 0 36 0`);
  const rocks: React.ReactNode[] = [];
  for (let x = 60; x < width; x += 260 + r() * 420) {
    const y = PATH_BOTTOM + 50 + r() * 50;
    const w = 26 + r() * 30;
    rocks.push(
      <g key={x}>
        <ellipse cx={x} cy={y} rx={w} ry={w * 0.55} fill="#7E5434" />
        <ellipse cx={x - w * 0.2} cy={y - w * 0.18} rx={w * 0.6} ry={w * 0.3} fill="#A9774C" />
      </g>
    );
  }
  let lawnTufts = "";
  for (let x = r() * 8; x < width; x += 10 + r() * 16) {
    const y = GROUND - 30 + r() * (PATH_TOP - GROUND + 22);
    const sz = 6 + r() * 6;
    lawnTufts += `M${x.toFixed(1)} ${y.toFixed(1)} l${(-sz * 0.35).toFixed(1)} ${(-sz * 0.8).toFixed(1)} M${x.toFixed(1)} ${y.toFixed(1)} l0 ${(-sz).toFixed(1)} M${x.toFixed(1)} ${y.toFixed(1)} l${(sz * 0.38).toFixed(1)} ${(-sz * 0.75).toFixed(1)} `;
  }
  let pebbles = "";
  for (let x = r() * 20; x < width; x += 18 + r() * 40) {
    const y = PATH_TOP + 8 + r() * (PATH_BOTTOM - PATH_TOP - 14);
    const w = 1.6 + r() * 2.4;
    pebbles += `M${(x - w).toFixed(1)} ${y.toFixed(1)} a${w.toFixed(1)} ${(w * 0.6).toFixed(1)} 0 1 0 ${(w * 2).toFixed(1)} 0 a${w.toFixed(1)} ${(w * 0.6).toFixed(1)} 0 1 0 ${(-w * 2).toFixed(1)} 0 `;
  }
  return (
    <g>
      <TextureDefs p="st" />
      <defs>
        <linearGradient id="stLawn" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#6DB84F" />
          <stop offset="1" stopColor="#8CCF62" />
        </linearGradient>
        <linearGradient id="stPath" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#E4BC82" />
          <stop offset="1" stopColor="#F2D39E" />
        </linearGradient>
        <linearGradient id="stCliff" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#A66B3A" />
          <stop offset="1" stopColor="#5E3A1F" />
        </linearGradient>
        <linearGradient id="stLip" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#9BDB6A" />
          <stop offset="1" stopColor="#4F9A38" />
        </linearGradient>
        <linearGradient id="stDrop" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#3A2A14" stopOpacity="0.22" />
          <stop offset="1" stopColor="#3A2A14" stopOpacity="0" />
        </linearGradient>
      </defs>
      {/* lawn the houses stand on */}
      <rect x="0" y={GROUND - 40} width={width} height={PATH_TOP - GROUND + 40} fill="url(#stLawn)" />
      <rect x="0" y={GROUND - 40} width={width} height={PATH_TOP - GROUND + 40} fill="url(#st-wash)" opacity="0.3" />
      <rect x="0" y={GROUND - 40} width={width} height={PATH_TOP - GROUND + 40} fill="url(#st-grain)" opacity="0.2" />
      <path d={lawnTufts} fill="none" stroke="#2E6B22" strokeOpacity="0.28" strokeWidth="1.8" strokeLinecap="round" />
      {/* the street: a lit top surface */}
      <rect x="0" y={PATH_TOP - 6} width={width} height="8" fill="#C9955B" />
      <rect x="0" y={PATH_TOP} width={width} height={PATH_BOTTOM - PATH_TOP} fill="url(#stPath)" />
      <rect x="0" y={PATH_TOP} width={width} height={PATH_BOTTOM - PATH_TOP} fill="url(#st-wash)" opacity="0.28" />
      <rect x="0" y={PATH_TOP} width={width} height={PATH_BOTTOM - PATH_TOP} fill="url(#st-grain)" opacity="0.3" />
      <rect x="0" y={PATH_TOP} width={width} height="14" fill="url(#stDrop)" />
      <path d={pebbles} fill="#B98A52" opacity="0.4" />
      {cobbles}
      {/* the front of the slab: grass lip, then earth falling away */}
      <rect x="0" y={PATH_BOTTOM + 14} width={width} height={1060 - PATH_BOTTOM} fill="url(#stCliff)" />
      <rect x="0" y={PATH_BOTTOM + 14} width={width} height={1060 - PATH_BOTTOM} fill="url(#st-wash)" opacity="0.35" />
      <rect x="0" y={PATH_BOTTOM + 14} width={width} height={1060 - PATH_BOTTOM} fill="url(#st-grain)" opacity="0.3" />
      {[40, 78].map((dy) => (
        <rect key={dy} x="0" y={PATH_BOTTOM + dy} width={width} height="4" fill="#5E3A1F" opacity="0.35" />
      ))}
      {rocks}
      <path d={`M0 ${PATH_BOTTOM - 4} H${width + 40} V${PATH_BOTTOM + 12} H0 Z`} fill="url(#stLip)" />
      <path d={`M${width + 40} ${PATH_BOTTOM + 12} H0 ${scallop.join(" ")} Z`} fill="#4F9A38" />
      <rect x="0" y={PATH_BOTTOM - 4} width={width} height="4" fill="#C2EE8E" />
    </g>
  );
}

// ================================================================= foreground


export function Foreground({ width, p, seed = 29 }: { width: number; p: string; seed?: number }) {
  const r = rng(seed);
  const items: React.ReactNode[] = [];
  for (let x = 40; x < width; x += 200 + r() * 300) {
    const k = r();
    const y = 1012 - r() * 14;
    if (k < 0.6) {
      const tone = Math.floor(r() * 3);
      const f = `url(#${p}-leaf${tone})`;
      items.push(
        <g key={x} transform={`translate(${x} ${y})`}>
          <circle cx="-38" cy="-22" r="34" fill={f} />
          <circle cx="34" cy="-20" r="32" fill={f} />
          <circle cx="0" cy="-44" r="42" fill={f} />
          <g clipPath={`url(#${p}-bushClip)`}>
            {clumps(BUSH_BALLS, p)}
            <rect x="-74" y="-88" width="148" height="90" fill={`url(#${p}-grain)`} opacity="0.3" />
          </g>
        </g>
      );
    } else {
      const flowers: React.ReactNode[] = [];
      for (let i = 0; i < 4; i++) {
        const fx = -40 + i * 26 + r() * 8;
        const fy = -36 - r() * 34;
        const c = ["#FFFFFF", "#FFD166", "#F28B6B", "#FFFFFF"][i];
        flowers.push(
          <g key={i} transform={`translate(${fx} ${fy})`}>
            <path d={`M0 0 L${(r() - 0.5) * 6} ${-fy}`} stroke="#3C8A35" strokeWidth="4" />
            {[0, 72, 144, 216, 288].map((a) => (
              <ellipse key={a} cx="0" cy="-8" rx="5.5" ry="8" fill={c} transform={`rotate(${a})`} />
            ))}
            <circle r="5" fill="#E8A93A" />
          </g>
        );
      }
      items.push(
        <g key={x} transform={`translate(${x} ${y})`}>
          <path d="M-56 0 q10 -44 24 -6 q8 -48 20 -2 q10 -44 22 0 q12 -38 24 4 Z" fill={`url(#${p}-leaf2)`} />
          {flowers}
        </g>
      );
    }
  }
  return (
    <>
      <TreeDefs p={p} />
      {items}
    </>
  );
}
