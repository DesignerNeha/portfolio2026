"use client";

import { useId } from "react";
import { Birds, Cloud, CloudDefs, CloudLayer, Mountains, FAR_RANGE, NEAR_RANGE, Hills, Wisps } from "@/components/town/world";

/**
 * Read-mode backdrop in the town's 2.5D style, back to front:
 * sky (CSS) → sun → soft clouds → far + near mountains → two rows of hills
 * → a ground slab (CSS, `.ls-ground`) that content can stand on.
 * Same art and palette as the town, so both modes feel like one world.
 */
/** clouds that sail slowly across a band of sky (placed by `.ls-sail`) */
const SAILING = [
  { top: "4%", w: 170, dur: 75, delay: -8 },
  { top: "38%", w: 120, dur: 100, delay: -60 },
  { top: "8%", w: 210, dur: 130, delay: -95 },
  { top: "45%", w: 105, dur: 85, delay: -35 },
  { top: "20%", w: 140, dur: 110, delay: -20 },
];

function SailingClouds({ p }: { p: string }) {
  return (
    <div className="ls-sail">
      {SAILING.map((c, i) => (
        <svg
          key={i}
          className="ls-sail-cloud"
          viewBox="-6 -14 200 96"
          style={{ top: c.top, width: c.w, animationDuration: `${c.dur}s`, animationDelay: `${c.delay}s` }}
        >
          {i === 0 && <CloudDefs p={p} />}
          <Cloud x={0} y={0} s={1} p={p} />
        </svg>
      ))}
    </div>
  );
}

export function Landscape({
  seed = 1,
  className = "",
  clouds = true,
}: {
  seed?: number;
  className?: string;
  /** true: clouds across the whole sky · "side": sailing clouds in a band (hero) */
  clouds?: boolean | "side";
}) {
  const p = `ls${useId().replace(/[^a-zA-Z0-9]/g, "")}`;
  return (
    <div className={`ls-scene ${className}`} aria-hidden="true">
      <div className="ls-sky" />
      <Birds className="ls-birds" flocks={1} />
      {clouds === "side" && <SailingClouds p={`${p}s`} />}
      {clouds === true && (
        <svg className="ls-clouds" viewBox="0 0 1440 360" preserveAspectRatio="xMidYMin slice">
          <g className="ls-drift">
            <CloudLayer width={2200} p={`${p}c`} seed={seed + 2} />
          </g>
        </svg>
      )}
      {/* sized by height (never crops the peaks); the land runs on past both
          sides of the viewBox so any width is covered */}
      <svg className="ls-land" viewBox="0 0 1440 1000" overflow="visible">
        <defs>
          <radialGradient id={`${p}sun`} cx="0.42" cy="0.38" r="0.6">
            <stop offset="0" stopColor="#FFFDF0" />
            <stop offset="0.45" stopColor="#FFF2BF" />
            <stop offset="0.85" stopColor="#FFDD7A" />
            <stop offset="1" stopColor="#FFC94F" />
          </radialGradient>
          <radialGradient id={`${p}glow`} cx="0.5" cy="0.5" r="0.5">
            <stop offset="0" stopColor="#FFF0B8" stopOpacity="0.85" />
            <stop offset="0.45" stopColor="#FFF2C8" stopOpacity="0.35" />
            <stop offset="1" stopColor="#FFF2C8" stopOpacity="0" />
          </radialGradient>
        </defs>
        {/* the sun, low and behind the mountains */}
        <g className="ls-sun">
          <circle cx="860" cy="600" r="250" fill={`url(#${p}glow)`} />
          <circle cx="860" cy="600" r="96" fill={`url(#${p}sun)`} />
        </g>
        <g transform="translate(-1600 0)">
        {clouds !== true && <Wisps width={4640} p={`${p}w`} seed={seed + 5} y0={30} y1={190} count={6} />}
        <Mountains width={4640} p={`${p}f`} seed={seed + 7} base={710} minH={140} maxH={270} gap={380} range={FAR_RANGE} />
        <Mountains width={4640} p={`${p}n`} seed={seed + 13} base={775} minH={90} maxH={190} gap={300} range={NEAR_RANGE} snowAbove={160} />
        <Hills width={4640} p={`${p}h`} seed={seed + 3} top={800} amp={34} colors={["#A6D98C", "#86C273"]} trees={7} treeScale={0.4} />
        <Hills width={4640} p={`${p}k`} seed={seed + 11} top={872} amp={26} colors={["#86CC64", "#5FAE48"]} trees={5} treeScale={0.56} />
        </g>
      </svg>
      <div className="ls-ground" />
    </div>
  );
}
