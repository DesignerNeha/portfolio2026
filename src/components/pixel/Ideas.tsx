"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { Sprite, PAL } from "./pixel";

/**
 * "Light up the ideas": a small collectible game shared by read mode and
 * town mode. Each idea block holds one unlit bulb; clicking it lights the
 * bulb. The counter follows you between modes for the whole visit.
 */

export const TOTAL_IDEAS = 10;
const KEY = "ideas-found";

let found: Set<string> | null = null;
const listeners = new Set<() => void>();

function load(): Set<string> {
  if (found) return found;
  try {
    found = new Set(JSON.parse(sessionStorage.getItem(KEY) || "[]"));
  } catch {
    found = new Set();
  }
  return found;
}
function subscribe(fn: () => void) {
  listeners.add(fn);
  return () => listeners.delete(fn);
}
function collect(id: string) {
  const s = load();
  if (s.has(id)) return false;
  found = new Set(s).add(id);
  try {
    sessionStorage.setItem(KEY, JSON.stringify([...found]));
  } catch {}
  listeners.forEach((l) => l());
  return true;
}
const countSnapshot = () => load().size;
const serverCount = () => 0;

export function useIdeaCount() {
  return useSyncExternalStore(subscribe, countSnapshot, serverCount);
}
export function useIdeaFound(id: string) {
  return useSyncExternalStore(
    subscribe,
    () => load().has(id),
    () => false
  );
}

/* ----------------------------------------------------------------- sprite */

const BLOCK = [
  "oooooooooooo",
  "ohhhhhhhhhfo",
  "ohffbbbbffso",
  "ohfbwbbbbfso",
  "ohfbbbbbbfso",
  "ohfbbbbbbfso",
  "ohffbbbbffso",
  "ohfffmmfffso",
  "ohfffmmfffso",
  "ohffffffffso",
  "ofssssssssso",
  "oooooooooooo",
];
const blockColors = (lit: boolean) => ({
  o: "#5A2E12",
  h: lit ? "#FFF7E0" : "#FBEBCB",
  f: lit ? "#FBE3AE" : "#EBD3A3",
  s: lit ? "#E2BE76" : "#C9AE7C",
  b: lit ? PAL.yellow : "#BDB6A8",
  w: lit ? "#FFFBE8" : "#D9D3C7",
  m: "#7E858B",
});

/** Block art, for use inside any SVG (town). */
export function IdeaBlockArt({ lit, x = 0, y = 0, u = 4 }: { lit: boolean; x?: number; y?: number; u?: number }) {
  return <Sprite rows={BLOCK} colors={blockColors(lit)} x={x} y={y} u={u} anchor="top-left" />;
}

/** HTML button version, for read mode. */
export function IdeaBlock({ id, className = "", label }: { id: string; className?: string; label?: string }) {
  const lit = useIdeaFound(id);
  const [bump, setBump] = useState(0);
  const [pop, setPop] = useState(false);
  const t = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  useEffect(() => () => clearTimeout(t.current), []);

  return (
    <button
      type="button"
      className={`idea-block ${lit ? "is-lit" : ""} ${className}`}
      aria-label={lit ? "Idea found" : "Hidden idea: click to light it up"}
      aria-pressed={lit}
      onClick={() => {
        setBump((n) => n + 1);
        if (collect(id)) {
          setPop(true);
          clearTimeout(t.current);
          t.current = setTimeout(() => setPop(false), 1100);
        }
      }}
    >
      <svg key={bump} viewBox="0 0 48 48" className={bump ? "idea-bump" : ""} aria-hidden="true">
        <IdeaBlockArt lit={lit} />
      </svg>
      {pop && (
        <span className="idea-pop" aria-hidden="true">
          +1 idea{label ? `: ${label}` : ""}
        </span>
      )}
    </button>
  );
}

/** Corner counter. */
export function IdeaCounter({ className = "" }: { className?: string }) {
  const n = useIdeaCount();
  const all = n >= TOTAL_IDEAS;
  return (
    <div className={`idea-counter ${all ? "is-all" : ""} ${className}`} role="status" aria-live="polite" title="Ideas lit across read mode and the town">
      <svg viewBox="0 0 48 48" width="22" height="22" aria-hidden="true">
        <IdeaBlockArt lit={n > 0} />
      </svg>
      <span>{all ? "ALL IDEAS LIT!" : `IDEAS ${String(n).padStart(2, "0")}/${TOTAL_IDEAS}`}</span>
    </div>
  );
}

/** SVG version for the town: click (or Enter) to light it. */
export function TownIdeaBlock({ id, x, y, u = 6 }: { id: string; x: number; y: number; u?: number }) {
  const lit = useIdeaFound(id);
  const [bump, setBump] = useState(0);
  const size = 12 * u;
  const hit = () => {
    setBump((n) => n + 1);
    collect(id);
  };
  return (
    <g
      transform={`translate(${x - size / 2} ${y})`}
      className="town-idea"
      role="button"
      tabIndex={0}
      aria-label={lit ? "Idea found" : "Hidden idea: click to light it up"}
      onClick={hit}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          hit();
        }
      }}
    >
      <g key={bump} className={bump ? "idea-bump" : "idea-float"}>
        <IdeaBlockArt lit={lit} u={u} />
      </g>
      {lit && (
        <g className="idea-glow" aria-hidden="true">
          <rect x={size / 2 - u / 2} y={-u * 4} width={u} height={u * 2} fill={PAL.yellow} />
          <rect x={-u * 3} y={size / 2 - u / 2} width={u * 2} height={u} fill={PAL.yellow} />
          <rect x={size + u} y={size / 2 - u / 2} width={u * 2} height={u} fill={PAL.yellow} />
        </g>
      )}
    </g>
  );
}
