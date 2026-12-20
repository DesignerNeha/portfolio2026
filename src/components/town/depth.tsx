import React, { type CSSProperties } from "react";

/**
 * Live 3D depth for the town's buildings.
 *
 * Every stop group carries two CSS variables (world units):
 *   --dx  how far its back face shifts sideways. TownWorld updates it while
 *         you walk, from the building's place on screen, so you see the left
 *         wall of houses ahead and the right wall of houses behind.
 *   --dy  how far the back face shifts up (constant: we look slightly down).
 *
 * The depth faces are unit shapes stretched by a CSS matrix that reads those
 * variables, so nothing re-renders while scrolling. Draw them before the
 * front faces: the front then hides whichever wall faces away.
 */

const SIDE_SHIFT = 0.8; // tuck the walls under the front face so no seam shows

/** a vertical wall swept back from x */
const sideT = (x: number, k: number): CSSProperties => ({
  transform: `matrix(calc(var(--dx) * ${k}), calc(var(--dy) * ${k}), 0, 1, ${x}, 0)`,
});
/** a horizontal face swept back from y */
const topT = (y: number, k: number): CSSProperties => ({
  transform: `matrix(1, 0, calc(var(--dx) * ${k}), calc(var(--dy) * ${k}), 0, ${y})`,
});
/** any edge P→Q swept back */
const edgeT = ([px, py]: Pt, [qx, qy]: Pt, k: number): CSSProperties => ({
  transform: `matrix(${qx - px}, ${qy - py}, calc(var(--dx) * ${k}), calc(var(--dy) * ${k}), ${px}, ${py})`,
});
/** the back copy of a face */
const backT = (k: number): CSSProperties => ({
  transform: `matrix(1, 0, 0, 1, calc(var(--dx) * ${k}), calc(var(--dy) * ${k}))`,
});

export type Pt = [number, number];

/** Side walls (and optional top) of a box whose front is x..x+w, y..y+h. */
export function DepthBox({ x, y, w, h, side, top, k = 1 }: { x: number; y: number; w: number; h: number; side: string; top?: string; k?: number }) {
  return (
    <g>
      <rect x="0" y={y} width="1" height={h} fill={side} style={sideT(x + SIDE_SHIFT, k)} />
      <rect x="0" y={y} width="1" height={h} fill={side} style={sideT(x + w - SIDE_SHIFT, k)} />
      {top && <rect x={x} y="0" width={w} height="1" fill={top} style={topT(y + SIDE_SHIFT, k)} />}
    </g>
  );
}

/**
 * The receding planes of a roof given by its front outline (left base →
 * … → right base). Slopes share one colour so their paint order never shows;
 * flat ridges (horizontal edges) get the lighter `top` colour, painted last.
 */
export function DepthRoof({ pts, side, top, k = 1 }: { pts: Pt[]; side: string; top?: string; k?: number }) {
  const edges: React.ReactNode[] = [];
  const flats: React.ReactNode[] = [];
  for (let i = 0; i < pts.length - 1; i++) {
    const p = pts[i];
    const q = pts[i + 1];
    const flat = Math.abs(p[1] - q[1]) < 0.5;
    const node = <rect key={i} x="0" y="0" width="1" height="1" fill={flat && top ? top : side} style={edgeT(p, q, k)} />;
    (flat ? flats : edges).push(node);
  }
  return (
    <g>
      <polygon points={pts.map((p) => p.join(",")).join(" ")} fill={side} style={backT(k)} />
      {edges}
      {flats}
    </g>
  );
}

/** Soft light-to-shade wash laid over a front face. */
export function FaceShade({ x, y, w, h }: { x: number; y: number; w: number; h: number }) {
  return <rect x={x} y={y} width={w} height={h} fill="url(#faceShade)" pointerEvents="none" />;
}

/** Gradients the building art refers to: render once in the main layer. */
export function DepthDefs() {
  return (
    <defs>
      <linearGradient id="faceShade" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#FFFFFF" stopOpacity="0.16" />
        <stop offset="0.55" stopColor="#FFFFFF" stopOpacity="0" />
        <stop offset="1" stopColor="#1F1A14" stopOpacity="0.16" />
      </linearGradient>
      <radialGradient id="stopHalo" cx="0.5" cy="0.6" r="0.5">
        <stop offset="0" stopColor="#FFF6CF" stopOpacity="0.95" />
        <stop offset="0.55" stopColor="#FFF1C0" stopOpacity="0.45" />
        <stop offset="1" stopColor="#FFF1C0" stopOpacity="0" />
      </radialGradient>
      <radialGradient id="baseShadow" cx="0.5" cy="0.5" r="0.5">
        <stop offset="0" stopColor="#1F2A10" stopOpacity="0.38" />
        <stop offset="1" stopColor="#1F2A10" stopOpacity="0" />
      </radialGradient>
    </defs>
  );
}

/** Contact shadow under a building. */
export function BaseShadow({ x, w }: { x: number; w: number }) {
  return <ellipse cx={x + w / 2} cy="6" rx={w / 2 + 46} ry="20" fill="url(#baseShadow)" />;
}

const SIGN_H = 60;
const SIGN_GAP = 20;
const SIGN_FONT = { fontFamily: "var(--font-pixel), var(--font-spec), monospace" };

/**
 * The one way every project is named: a numbered signboard standing on top
 * of the roof, centred on the house. `y` is the roof's top.
 */
export function RoofSign({ cx, y, label, badge }: { cx: number; y: number; label: string; badge: string }) {
  const w = Math.round(label.length * 17 + 100);
  const x = cx - w / 2;
  const top = y - SIGN_GAP - SIGN_H;
  return (
    <g className="roof-sign">
      {/* post down to the roof */}
      <rect x={cx - 7} y={top + SIGN_H - 6} width="14" height={SIGN_GAP + 10} fill="#5A3E28" />
      <rect x={cx - 7} y={top + SIGN_H - 6} width="5" height={SIGN_GAP + 10} fill="#7A5638" />
      {/* the board, with its own thickness */}
      <DepthBox x={x} y={top} w={w} h={SIGN_H} side="#9C6B3E" top="#E9C892" k={0.4} />
      <rect x={x} y={top} width={w} height={SIGN_H} rx="6" fill="#FFFFFF" stroke="#3A2A1A" strokeWidth="4" />
      <rect x={x + 5} y={top + 5} width={w - 10} height="7" rx="3" fill="#FFFFFF" opacity="0.8" />
      {/* number badge */}
      <circle cx={x + 34} cy={top + SIGN_H / 2} r="21" fill="#BF4B0A" stroke="#3A2A1A" strokeWidth="3" />
      <circle cx={x + 30} cy={top + SIGN_H / 2 - 5} r="8" fill="#FFFFFF" opacity="0.22" />
      <text x={x + 34} y={top + SIGN_H / 2 + 9} textAnchor="middle" fontSize="26" fill="#FFFFFF" style={SIGN_FONT}>
        {badge}
      </text>
      <text x={x + 62 + (w - 76) / 2} y={top + SIGN_H / 2 + 12} textAnchor="middle" fontSize="36" letterSpacing="1.5" fill="#2A1E12" style={SIGN_FONT}>
        {label}
      </text>
    </g>
  );
}
