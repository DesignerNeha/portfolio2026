"use client";

import React, { type CSSProperties } from "react";
import { Birds, Cloud, CloudDefs, Mountains, FAR_RANGE, Hills, Texture, TextureDefs, Tree, TreeDefs, Wisps } from "@/components/town/world";
import { DepthBox, DepthRoof, type Pt } from "@/components/town/depth";
import { rng } from "@/components/pixel/pixel";
import { poseSrc } from "@/components/read/Avatar";

/**
 * The landing's 3D title scene, in the town's 2.5D style, back to front:
 * sky → sun → a few clouds → soft mountains → hills with a little village
 * → Neha thinking up an idea on a grassy knoll under a tree, by a squirrel.
 *
 * Each layer is a 1440×1000 SVG sized by the screen height and pinned to
 * the right edge (so Neha always stays in view); its art runs on past both
 * sides, so any width is covered. The scene stays still: kept calm and open.
 */

// ---------------------------------------------------------------- clouds

const SAILING = [
  { top: "3%", w: 190, dur: 90, delay: -10 },
  { top: "9%", w: 240, dur: 150, delay: -105 },
  { top: "15%", w: 150, dur: 130, delay: -25 },
];

function SailingClouds() {
  return (
    <div className="lp-sail">
      {SAILING.map((c, i) => (
        <svg
          key={i}
          className="lp-sail-cloud"
          viewBox="-6 -14 200 96"
          style={{ top: c.top, width: c.w, animationDuration: `${c.dur}s`, animationDelay: `${c.delay}s` }}
        >
          {i === 0 && <CloudDefs p="lpc" />}
          <Cloud x={0} y={0} s={1} p="lpc" />
        </svg>
      ))}
    </div>
  );
}

// ---------------------------------------------------------------- village

type Cottage = { x: number; w: number; h: number; wall: string; side: string; roof: string; roofSide: string; y: number };

const COTTAGES: Cottage[] = [
  { x: 200, y: 812, w: 46, h: 34, wall: "#F3D9B8", side: "#C9A57E", roof: "#BF4B0A", roofSide: "#8E3608" },
  { x: 258, y: 806, w: 58, h: 42, wall: "#FFF1DA", side: "#D2B38D", roof: "#3F7F8C", roofSide: "#2B5A64" },
  { x: 382, y: 803, w: 52, h: 48, wall: "#F3D9B8", side: "#C9A57E", roof: "#6E4A8E", roofSide: "#4C3266" },
  { x: 448, y: 812, w: 44, h: 32, wall: "#FFF1DA", side: "#D2B38D", roof: "#C9732E", roofSide: "#94511C" },
];

/** a fixed view, slightly from the left and above */
const VILLAGE_DEPTH = { "--dx": "7", "--dy": "-9" } as CSSProperties;

function Village() {
  return (
    <g style={VILLAGE_DEPTH}>
      {COTTAGES.map((c, i) => {
        const top = c.y - c.h;
        const peak = top - c.w * 0.55;
        const roof: Pt[] = [
          [c.x - 5, top + 2],
          [c.x + c.w / 2, peak],
          [c.x + c.w + 5, top + 2],
        ];
        return (
          <g key={i}>
            <ellipse cx={c.x + c.w / 2 + 6} cy={c.y + 2} rx={c.w * 0.75} ry="6" fill="#2F5A20" opacity="0.28" />
            <DepthBox x={c.x} y={top} w={c.w} h={c.h} side={c.side} />
            <DepthRoof pts={roof} side={c.roofSide} />
            <rect x={c.x} y={top} width={c.w} height={c.h} fill={c.wall} />
            <rect x={c.x + c.w * 0.38} y={c.y - c.h * 0.55} width={c.w * 0.24} height={c.h * 0.55} rx="2" fill="#7E4E28" />
            <rect x={c.x + c.w * 0.1} y={top + c.h * 0.22} width={c.w * 0.18} height={c.w * 0.18} rx="1.5" fill="#FFE7A8" />
            <rect x={c.x + c.w * 0.72} y={top + c.h * 0.22} width={c.w * 0.18} height={c.w * 0.18} rx="1.5" fill="#FFE7A8" />
            <polygon points={roof.map((p) => p.join(",")).join(" ")} fill={c.roof} />
            <path d={`M${roof[0].join(",")} L${roof[1].join(",")}`} stroke="#FFFFFF" strokeOpacity="0.3" strokeWidth="2.5" />
          </g>
        );
      })}
    </g>
  );
}

// ---------------------------------------------------------------- the knoll

const KNOLL_CREST = "M-200 1000 C100 920 330 812 560 790 C650 781 790 781 880 790 C1110 812 1340 920 1640 1000";
/** the crest's height at x, roughly (a smooth fit of KNOLL_CREST) */
function crestY(x: number) {
  if (x < 560) return 790 + Math.pow(Math.max(0, 560 - x) / 760, 1.6) * 210;
  if (x < 880) return 784 + Math.abs(x - 720) * 0.04;
  return 790 + Math.pow(Math.max(0, x - 880) / 760, 1.6) * 210;
}

function Knoll() {
  const r = rng(41);
  const flowers: React.ReactNode[] = [];
  for (let i = 0; i < 12; i++) {
    const x = 400 + r() * 640;
    const y = 840 + r() * 150;
    const c = ["#FFFFFF", "#FFD166", "#F59A5B", "#FFFFFF", "#F7B7C8"][Math.floor(r() * 5)];
    const s = 0.55 + ((y - 830) / 160) * 0.6;
    flowers.push(
      <g key={i} transform={`translate(${x.toFixed(1)} ${y.toFixed(1)}) scale(${s.toFixed(2)})`}>
        {[0, 72, 144, 216, 288].map((a) => (
          <ellipse key={a} cx="0" cy="-5" rx="3.6" ry="5.4" fill={c} transform={`rotate(${a})`} />
        ))}
        <circle r="3" fill="#E8A93A" />
      </g>
    );
  }
  const tufts: React.ReactNode[] = [];
  for (let i = 0; i < 8; i++) {
    const x = 360 + r() * 720;
    const y = 830 + r() * 160;
    tufts.push(
      <path key={i} className="lp-sway" style={{ animationDelay: `${(-r() * 3).toFixed(2)}s` }} d={`M${x.toFixed(1)} ${y.toFixed(1)} q3 -14 6 0 q3 -18 7 0 q3 -12 6 0`} fill="#4E9A3C" opacity="0.7" />
    );
  }
  // grass texture over the whole knoll: short blades, denser and larger toward the front
  let blades = "";
  let flecks = "";
  for (let i = 0; i < 520; i++) {
    const x = -160 + r() * 1760;
    const y = 800 + Math.pow(r(), 0.8) * 200;
    if (y < crestY(x) + 8) continue;
    const sz = 5 + ((y - 790) / 210) * 9;
    const m = `M${x.toFixed(1)} ${y.toFixed(1)} l${(-sz * 0.35).toFixed(1)} ${(-sz * 0.8).toFixed(1)} M${x.toFixed(1)} ${y.toFixed(1)} l${(sz * 0.05).toFixed(1)} ${(-sz).toFixed(1)} M${x.toFixed(1)} ${y.toFixed(1)} l${(sz * 0.38).toFixed(1)} ${(-sz * 0.75).toFixed(1)} `;
    if (r() > 0.35) blades += m;
    else flecks += m;
  }
  return (
    <>
      <defs>
        <linearGradient id="lp-knoll" gradientUnits="userSpaceOnUse" x1="0" y1="760" x2="0" y2="1000">
          <stop offset="0" stopColor="#A4DE7E" />
          <stop offset="0.45" stopColor="#79C25C" />
          <stop offset="1" stopColor="#4F9C3E" />
        </linearGradient>
        <linearGradient id="lp-knollShade" gradientUnits="userSpaceOnUse" x1="300" y1="0" x2="1240" y2="0">
          <stop offset="0" stopColor="#FFFBE0" stopOpacity="0.22" />
          <stop offset="0.5" stopColor="#FFFBE0" stopOpacity="0" />
          <stop offset="1" stopColor="#1E4A16" stopOpacity="0.25" />
        </linearGradient>
        <radialGradient id="lp-contact" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#1F3A10" stopOpacity="0.42" />
          <stop offset="1" stopColor="#1F3A10" stopOpacity="0" />
        </radialGradient>
      </defs>
      <TextureDefs p="lpkn" />
      <defs>
        <clipPath id="lpkn-clip">
          <path d={`${KNOLL_CREST} L1640 1200 L-200 1200 Z`} />
        </clipPath>
      </defs>
      <path d={`${KNOLL_CREST} L1640 1200 L-200 1200 Z`} fill="url(#lp-knoll)" />
      <Texture p="lpkn" clip="lpkn-clip" x={-200} y={770} w={1840} h={430} grain={0.24} wash={0.36} />
      <path d={blades} fill="none" stroke="#2E6B22" strokeOpacity="0.3" strokeWidth="1.8" strokeLinecap="round" />
      <path d={flecks} fill="none" stroke="#E6FFC2" strokeOpacity="0.42" strokeWidth="1.8" strokeLinecap="round" />
      <path d={`${KNOLL_CREST} L1640 1200 L-200 1200 Z`} fill="url(#lp-knollShade)" />
      <path d={KNOLL_CREST} fill="none" stroke="#E9FFD0" strokeOpacity="0.55" strokeWidth="5" transform="translate(0 4)" />
      {tufts}
      {flowers}
    </>
  );
}

/** grass blades in front of her shoes and the squirrel's feet, so they sit in the meadow */
const FRINGE: [number, number, number][] = [
  [614, 892, 1], [652, 895, 0.8], [712, 893, 1.1], [770, 896, 0.9], [812, 892, 1], [842, 884, 0.8],
  [870, 885, 0.9], [902, 887, 1], [934, 885, 0.8],
];
function GrassFringe() {
  return (
    <g>
      {FRINGE.map(([x, y, s], i) => (
        <path
          key={i}
          d="M-14 0 q3 -16 6 -2 q2 -20 6 -1 q3 -15 6 0 q3 -18 7 0 q2 -12 5 3 Z"
          className="lp-sway"
          style={{ animationDelay: `${(-i * 0.37).toFixed(2)}s` }}
          fill={i % 2 ? "#6DB653" : "#83C962"}
          transform={`translate(${x} ${y}) scale(${s})`}
        />
      ))}
    </g>
  );
}

// ---------------------------------------------------------------- sun

function Sun() {
  return (
    <g className="lp-sun">
      <defs>
        <radialGradient id="lp-sunDisc" cx="0.42" cy="0.38" r="0.6">
          <stop offset="0" stopColor="#FFFDF0" />
          <stop offset="0.45" stopColor="#FFF2BF" />
          <stop offset="0.85" stopColor="#FFDD7A" />
          <stop offset="1" stopColor="#FFC94F" />
        </radialGradient>
        <radialGradient id="lp-sunGlow" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#FFF0B8" stopOpacity="0.9" />
          <stop offset="0.45" stopColor="#FFF2C8" stopOpacity="0.38" />
          <stop offset="1" stopColor="#FFF2C8" stopOpacity="0" />
        </radialGradient>
      </defs>
      <g transform="translate(1150 560)">
        <circle r="270" fill="url(#lp-sunGlow)" />
        <circle r="98" fill="url(#lp-sunDisc)" />
      </g>
    </g>
  );
}

// ---------------------------------------------------------------- scene

/** a wide strip of land: everything is drawn from -1800 to ~2000 */
const WIDE = 3900;
const OFFSET = -1800;

function Layer({ className, children }: { className: string; children: React.ReactNode }) {
  return (
    <svg className={`lp-layer ${className}`} viewBox="0 0 1440 1000" overflow="visible">
      {children}
    </svg>
  );
}

/** sitting with knees up, pen to her chin, thinking up an idea */
const NEHA = { x: 612, y: 468, w: 215, h: 430 }; // think pose is 429×860; her seat (~88% down) sits in the grass, shoes centred 67% across
/** the squirrel by the tree, turned to face her (243×260) */
const SQUIRREL = { x: 830, y: 770, w: 100, h: 107 };

export function LandingScene() {
  return (
    <div className="lp-scene" aria-hidden="true">
      <div className="lp-sky" />
      <Layer className="lp-l0">
        <Sun />
        <g transform={`translate(${OFFSET} 0)`}>
          <Wisps width={WIDE} p="lpw" seed={6} y0={90} y1={360} count={6} />
        </g>
      </Layer>
      <SailingClouds />
      <Birds className="lp-birds" />
      <Layer className="lp-l1">
        <g transform={`translate(${OFFSET} 0)`}>
          <Mountains width={WIDE} p="lpf" seed={8} base={760} minH={90} maxH={180} gap={420} range={FAR_RANGE} snowAbove={150} />
        </g>
      </Layer>
      <Layer className="lp-l3">
        <g transform={`translate(${OFFSET} 0)`}>
          <Hills width={WIDE} p="lph" seed={4} top={808} amp={26} colors={["#A6D98C", "#86C273"]} trees={1.5} treeScale={0.42} />
        </g>
        <Village />
        <rect x={OFFSET} y="995" width={WIDE} height="200" fill="#86C273" />
      </Layer>
      <Layer className="lp-l4">
        <TreeDefs p="lpt" />
        <g transform={`translate(${OFFSET} 0)`}>
          <Hills width={WIDE} p="lpk" seed={12} top={880} amp={22} colors={["#8ACF67", "#5FAE48"]} trees={0} />
        </g>
        <rect x={OFFSET} y="995" width={WIDE} height="200" fill="#5FAE48" />
        <Knoll />
        <g className="lp-tree-sway">
          <Tree x={892} y={836} s={2.3} tone={1} p="lpt" />
        </g>
        {/* she sits in the grass: a soft shadow under her seat and a tighter one at her shoes */}
        <ellipse cx={NEHA.x + NEHA.w * 0.42} cy={NEHA.y + NEHA.h * 0.88} rx="118" ry="22" fill="url(#lp-contact)" />
        <ellipse cx={NEHA.x + NEHA.w * 0.67} cy={NEHA.y + NEHA.h - 4} rx="90" ry="12" fill="url(#lp-contact)" />
        <g className="lp-neha">
          <image href={poseSrc("think")} x={NEHA.x} y={NEHA.y} width={NEHA.w} height={NEHA.h} />
        </g>
        <ellipse cx={SQUIRREL.x + SQUIRREL.w / 2} cy={SQUIRREL.y + SQUIRREL.h - 2} rx="40" ry="7" fill="url(#lp-contact)" />
        <g className="lp-squirrel">
          <image
            href="/landing/squirrel.webp"
            x={-SQUIRREL.x - SQUIRREL.w}
            y={SQUIRREL.y}
            width={SQUIRREL.w}
            height={SQUIRREL.h}
            transform="scale(-1 1)"
          />
        </g>
        <GrassFringe />
        {/* a butterfly dancing between her and the squirrel */}
        <g transform="translate(800 560)">
          <g className="lp-fly">
            <image className="lp-fly-wings" href="/landing/butterfly.webp" x="-20" y="-19" width="40" height="39" />
          </g>
        </g>
      </Layer>
    </div>
  );
}
