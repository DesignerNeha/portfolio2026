import React from "react";

/**
 * Scenery for Neha's town. Every layer is an SVG 1000 units tall;
 * the ground line (where buildings stand) is y = GROUND.
 */

export const GROUND = 772;
export const PATH_TOP = 784;
export const PATH_BOTTOM = 892;

/** Small deterministic RNG so the scenery is identical on server and client. */
export function rng(seed: number) {
  let a = seed;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

// ---------------------------------------------------------------- Sky

export function Cloud({ x, y, s = 1, tone = "peach" }: { x: number; y: number; s?: number; tone?: "peach" | "white" }) {
  const shade = tone === "peach" ? "#F4CFAE" : "#E3EAF2";
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <g fill={shade} transform="translate(0 7)">
        <circle cx="34" cy="34" r="22" />
        <circle cx="66" cy="22" r="29" />
        <circle cx="102" cy="28" r="24" />
        <circle cx="132" cy="38" r="17" />
        <rect x="10" y="34" width="140" height="20" rx="10" />
      </g>
      <g fill="#FFF8EE">
        <circle cx="34" cy="34" r="22" />
        <circle cx="66" cy="22" r="29" />
        <circle cx="102" cy="28" r="24" />
        <circle cx="132" cy="38" r="17" />
        <rect x="10" y="34" width="140" height="16" rx="8" />
      </g>
      <circle cx="58" cy="14" r="10" fill="#fff" opacity="0.7" />
    </g>
  );
}

export function CloudLayer({ width, seed = 3 }: { width: number; seed?: number }) {
  const r = rng(seed);
  const clouds: React.ReactNode[] = [];
  for (let x = 60; x < width; x += 380 + r() * 420) {
    clouds.push(<Cloud key={x} x={x} y={40 + r() * 230} s={0.7 + r() * 0.9} tone={r() > 0.35 ? "peach" : "white"} />);
  }
  return <>{clouds}</>;
}

// ---------------------------------------------------------------- Mountains

export function MountainLayer({ width, seed = 7 }: { width: number; seed?: number }) {
  const r = rng(seed);
  const base = 720;
  const range = (offset: number, minH: number, maxH: number, step: number, fill: string, shade: string, key: string) => {
    const peaks: { x: number; h: number; w: number }[] = [];
    for (let x = -200 + offset; x < width + 300; x += step * (0.7 + r() * 0.6)) {
      peaks.push({ x, h: minH + r() * (maxH - minH), w: step * (0.9 + r() * 0.5) });
    }
    return (
      <g key={key}>
        {peaks.map((p, i) => {
          const top = base - p.h;
          const left = p.x - p.w;
          const right = p.x + p.w;
          return (
            <g key={i}>
              <path d={`M${left} ${base} Q${p.x - p.w * 0.35} ${top + p.h * 0.25} ${p.x - 18} ${top + 6} Q${p.x} ${top - 6} ${p.x + 18} ${top + 6} Q${p.x + p.w * 0.35} ${top + p.h * 0.25} ${right} ${base} Z`} fill={fill} />
              <path d={`M${p.x} ${top} Q${p.x + 18} ${top + 6} ${p.x + 20} ${top + 8} Q${p.x + p.w * 0.35} ${top + p.h * 0.25} ${right} ${base} L${p.x + p.w * 0.1} ${base} Q${p.x + 8} ${top + p.h * 0.5} ${p.x} ${top}`} fill={shade} />
            </g>
          );
        })}
      </g>
    );
  };
  return (
    <>
      {range(0, 260, 400, 420, "#C3CCDF", "#B1BCD3", "back")}
      {range(180, 170, 300, 340, "#A6B6CC", "#94A6BF", "front")}
      <rect x="0" y={base - 2} width={width} height={1000 - base + 2} fill="#94A6BF" />
    </>
  );
}

// ---------------------------------------------------------------- Hills + trees

export function RoundTree({ x, y, s = 1, tone = 0 }: { x: number; y: number; s?: number; tone?: number }) {
  const greens = [
    ["#7F9C45", "#93B157", "#6B8638"],
    ["#A2A84A", "#B7BC5E", "#8B9139"],
    ["#5F8A4A", "#76A05C", "#4D743B"],
  ][tone % 3];
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M-5 0 L-4 -60 L4 -60 L5 0 Z" fill="#7A5232" />
      <circle cx="0" cy="-92" r="46" fill={greens[2]} />
      <circle cx="-22" cy="-78" r="30" fill={greens[0]} />
      <circle cx="20" cy="-80" r="32" fill={greens[0]} />
      <circle cx="0" cy="-104" r="36" fill={greens[0]} />
      <circle cx="-10" cy="-114" r="18" fill={greens[1]} />
      <circle cx="18" cy="-96" r="12" fill={greens[1]} />
    </g>
  );
}

export function Pine({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <rect x="-4" y="-18" width="8" height="18" fill="#6E4A2E" />
      <path d="M0 -150 L-30 -86 L-18 -88 L-40 -44 L-24 -46 L-48 -14 L48 -14 L24 -46 L40 -44 L18 -88 L30 -86 Z" fill="#41704F" />
      <path d="M0 -150 L30 -86 L18 -88 L40 -44 L24 -46 L48 -14 L0 -14 Z" fill="#355F42" />
    </g>
  );
}

export function HillLayer({ width, seed = 11 }: { width: number; seed?: number }) {
  const r = rng(seed);
  const base = 1000;
  let d = `M0 ${base} L0 660`;
  for (let x = 0; x < width + 400; x += 400) {
    d += ` Q${x + 200} ${610 + r() * 60} ${x + 400} ${650 + r() * 40}`;
  }
  d += ` L${width + 400} ${base} Z`;
  let d2 = `M0 ${base} L0 720`;
  for (let x = -150; x < width + 400; x += 300) {
    d2 += ` Q${x + 150} ${680 + r() * 40} ${x + 300} ${715 + r() * 20}`;
  }
  d2 += ` L${width + 400} ${base} Z`;

  const trees: React.ReactNode[] = [];
  for (let x = 20; x < width; x += 55 + r() * 110) {
    const y = 690 + r() * 40;
    trees.push(r() > 0.45 ? <Pine key={x} x={x} y={y} s={0.55 + r() * 0.45} /> : <RoundTree key={x} x={x} y={y} s={0.5 + r() * 0.4} tone={Math.floor(r() * 3)} />);
  }

  return (
    <>
      <path d={d} fill="#B6C47A" />
      {trees}
      <path d={d2} fill="#9DB663" />
    </>
  );
}

// ---------------------------------------------------------------- Ground

export function Ground({ width, seed = 19 }: { width: number; seed?: number }) {
  const r = rng(seed);
  const pebbles: React.ReactNode[] = [];
  for (let x = 30; x < width; x += 40 + r() * 90) {
    pebbles.push(<ellipse key={x} cx={x} cy={PATH_TOP + 18 + r() * 80} rx={4 + r() * 9} ry={2 + r() * 3} fill={r() > 0.5 ? "#D7A56E" : "#F2CF9D"} />);
  }
  const tufts: React.ReactNode[] = [];
  for (let x = 10; x < width; x += 26 + r() * 60) {
    const y = GROUND - 2 + r() * 10;
    tufts.push(<path key={x} d={`M${x} ${y} l4 -14 l3 12 l4 -16 l3 18 Z`} fill="#86A448" />);
  }
  return (
    <>
      <rect x="0" y={GROUND - 30} width={width} height={60} fill="#A3BC62" />
      {tufts}
      <rect x="0" y={PATH_TOP - 8} width={width} height={14} fill="#D9A469" />
      <rect x="0" y={PATH_TOP} width={width} height={PATH_BOTTOM - PATH_TOP} fill="#EBC28C" />
      {pebbles}
      <rect x="0" y={PATH_BOTTOM - 6} width={width} height={10} fill="#D29A5E" />
      <rect x="0" y={PATH_BOTTOM + 4} width={width} height={1000 - PATH_BOTTOM} fill="#8CAB4F" />
    </>
  );
}

export function Fence({ from, to }: { from: number; to: number }) {
  const posts: React.ReactNode[] = [];
  for (let x = from; x <= to; x += 150) {
    posts.push(
      <g key={x}>
        <rect x={x - 7} y={GROUND - 72} width="14" height="76" rx="2" fill="#9A6435" />
        <rect x={x - 9} y={GROUND - 78} width="18" height="10" rx="2" fill="#B5793F" />
      </g>
    );
  }
  return (
    <g>
      <rect x={from} y={GROUND - 60} width={to - from} height="12" rx="3" fill="#B97C43" />
      <rect x={from} y={GROUND - 30} width={to - from} height="12" rx="3" fill="#B97C43" />
      <rect x={from} y={GROUND - 50} width={to - from} height="2" fill="#94602F" opacity="0.6" />
      {posts}
    </g>
  );
}

export function Lamp({ x }: { x: number }) {
  return (
    <g transform={`translate(${x} ${GROUND + 4})`}>
      <rect x="-14" y="-12" width="28" height="12" rx="3" fill="#8D8A84" />
      <rect x="-4" y="-150" width="8" height="140" fill="#3D3A36" />
      <path d="M-4 -150 q0 -16 22 -16" stroke="#3D3A36" strokeWidth="5" fill="none" />
      <path d="M8 -166 h22 l-4 10 h-14 z" fill="#3D3A36" />
      <rect x="11" y="-156" width="16" height="22" rx="3" fill="#FCE7B0" className="lamp-glass" />
      <path d="M8 -134 h22 l-3 5 h-16 z" fill="#3D3A36" />
    </g>
  );
}

export function Signpost({ x, label, dir = "right" }: { x: number; label: string; dir?: "right" | "left" }) {
  const w = Math.max(160, label.length * 22 + 70);
  const board =
    dir === "right"
      ? `M0 0 H${w - 34} L${w} 34 L${w - 34} 68 H0 Z`
      : `M34 0 H${w} V68 H34 L0 34 Z`;
  const inner =
    dir === "right"
      ? `M8 8 H${w - 38} L${w - 12} 34 L${w - 38} 60 H8 Z`
      : `M38 8 H${w - 8} V60 H38 L12 34 Z`;
  return (
    <g transform={`translate(${x} ${GROUND - 210})`}>
      <rect x={w / 2 - 10} y="-14" width="20" height="228" rx="3" fill="#8E5A2B" />
      <rect x={w / 2 - 14} y="-22" width="28" height="14" rx="3" fill="#A86C36" />
      <g transform="translate(0 20)">
        <path d={board} fill="#A86C36" transform="translate(4 6)" opacity="0.5" />
        <path d={board} fill="#C8874A" />
        <path d={inner} fill="#F4E4C6" />
        <text
          x={dir === "right" ? (w - 34) / 2 + 6 : (w + 34) / 2 - 2}
          y="45"
          textAnchor="middle"
          fontSize="30"
          letterSpacing="2"
          fill="#3A2A1A"
          style={{ fontFamily: "var(--font-pixel), var(--font-spec), monospace" }}
        >
          {label}
        </text>
        <circle cx="12" cy="12" r="3" fill="#8E5A2B" />
        <circle cx="12" cy="56" r="3" fill="#8E5A2B" />
      </g>
    </g>
  );
}

// ---------------------------------------------------------------- Foreground

export function ForegroundLayer({ width, seed = 29 }: { width: number; seed?: number }) {
  const r = rng(seed);
  const items: React.ReactNode[] = [];
  for (let x = 40; x < width; x += 160 + r() * 260) {
    const kind = r();
    const y = 1000 - r() * 20;
    if (kind < 0.45) {
      // leafy bush
      items.push(
        <g key={x} transform={`translate(${x} ${y})`}>
          <ellipse cx="0" cy="-26" rx="64" ry="38" fill="#5E8A3C" />
          <ellipse cx="-30" cy="-40" rx="34" ry="28" fill="#6F9C46" />
          <ellipse cx="28" cy="-44" rx="30" ry="26" fill="#7AA74E" />
          <ellipse cx="0" cy="-56" rx="22" ry="18" fill="#8BB65A" />
        </g>
      );
    } else if (kind < 0.8) {
      // flower clump
      const flowers = [];
      for (let i = 0; i < 4; i++) {
        const fx = -40 + r() * 80;
        const fy = -30 - r() * 40;
        const color = ["#FFFFFF", "#F8D56B", "#E0703C", "#FFFFFF"][Math.floor(r() * 4)];
        flowers.push(
          <g key={i} transform={`translate(${fx} ${fy})`}>
            <path d={`M0 0 L${(r() - 0.5) * 8} ${40 + fy * -0.4}`} stroke="#5E8A3C" strokeWidth="3" />
            {[0, 72, 144, 216, 288].map((a) => (
              <ellipse key={a} cx="0" cy="-7" rx="4.5" ry="7" fill={color} transform={`rotate(${a})`} />
            ))}
            <circle r="4" fill="#E8A93A" />
          </g>
        );
      }
      items.push(
        <g key={x} transform={`translate(${x} ${y})`}>
          <path d="M-50 0 q10 -40 22 -6 q6 -44 18 -2 q8 -40 20 0 q10 -34 20 4 Z" fill="#6F9C46" />
          {flowers}
        </g>
      );
    } else {
      // rock
      items.push(
        <g key={x} transform={`translate(${x} ${y})`}>
          <path d="M-46 0 Q-44 -40 -8 -48 Q30 -50 44 -18 L48 0 Z" fill="#9C9A93" />
          <path d="M-8 -48 Q30 -50 44 -18 L48 0 L10 0 Q12 -30 -8 -48 Z" fill="#86847D" />
        </g>
      );
    }
  }
  return <>{items}</>;
}
