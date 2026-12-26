"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

/**
 * Neha's painted avatar. One character, six poses (cut from one sprite sheet
 * so she looks the same everywhere: read mode, town mode, landing).
 *
 * When her section scrolls into view she makes her entrance and starts
 * talking: lines type out in a speech bubble and advance on their own.
 * Clicking her skips to the next line. Leaving the section hushes her, so
 * coming back gets a fresh hello.
 */

/** Bump the folder when the sprites are re-cut, so cached copies refresh. */
export const AVATAR_DIR = "/avatar/v4";

export type Pose = "wave" | "proud" | "laptop" | "walk" | "sketch" | "jump" | "think";

/** what each pose shows, for its alt text */
const POSE_ALT: Record<Pose, string> = {
  wave: "Illustration of Neha, waving",
  proud: "Illustration of Neha, pointing proudly at herself",
  laptop: "Illustration of Neha, working on a laptop",
  walk: "Illustration of Neha, walking",
  sketch: "Illustration of Neha, sketching in a notebook",
  jump: "Illustration of Neha, jumping with joy",
  think: "Illustration of Neha, sitting and sketching her next idea",
};

/** each pose's image file (a new name when an image changes, so no stale copy is served) */
const POSE_FILE: Partial<Record<Pose, string>> = { wave: "wave-smile" };
export const poseSrc = (pose: Pose) => `${AVATAR_DIR}/${POSE_FILE[pose] ?? pose}.webp`;

export const POSES: Record<Pose, { w: number; h: number }> = {
  wave: { w: 229, h: 501 },
  proud: { w: 249, h: 504 },
  laptop: { w: 289, h: 501 },
  walk: { w: 250, h: 398 },
  sketch: { w: 349, h: 416 },
  jump: { w: 270, h: 458 },
  think: { w: 249, h: 460 },
};

/**
 * Side-view walk: one step drawn as 7 in-between frames in a single strip
 * (aligned on the head and the feet, with a natural rise and fall), so it
 * loops smoothly. Faces right; flip it to walk left. Frame size: WALK_FRAME.
 */
export const WALK_FRAME = { w: 279, h: 416, frames: 7 }; // one step in 7 in-betweens: contact, loading, push-off, passing, knee up, reach, landing
export function WalkCycle({ className = "" }: { className?: string }) {
  return <span className={`walk-cycle ${className}`} aria-hidden="true" />;
}

type Entrance = "peek" | "pop" | "drop" | "hop" | "none";

const prefersReducedMotion = () =>
  typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

export function useTypewriter(text: string, on: boolean) {
  const [shown, setShown] = useState("");
  useEffect(() => {
    if (!on) return;
    let i = 0;
    const instant = prefersReducedMotion();
    const t = setInterval(() => {
      i = instant ? text.length : i + 1;
      setShown(text.slice(0, i));
      if (i >= text.length) clearInterval(t);
    }, 32);
    return () => clearInterval(t);
  }, [text, on]);
  return on ? shown : "";
}

export function Bubble({ text, side = "left", on }: { text: string; side?: "left" | "right" | "top"; on: boolean }) {
  const typed = useTypewriter(text, on);
  return (
    <span className={`av-bubble av-bubble-${side} ${on && typed ? "is-on" : ""}`} aria-live="polite">
      {/* invisible full text reserves the bubble's final size, so it doesn't jitter while typing */}
      <span className="av-bubble-ghost" aria-hidden="true">{text}</span>
      <span className="av-bubble-text">{typed}</span>
    </span>
  );
}

export default function Avatar({
  pose,
  lines,
  height = 260,
  entrance = "pop",
  bubbleSide = "left",
  className = "",
  loop = false,
}: {
  pose: Pose;
  lines: string[];
  height?: number;
  entrance?: Entrance;
  bubbleSide?: "left" | "right" | "top";
  className?: string;
  /** keep cycling lines while visible */
  loop?: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);
  const [entered, setEntered] = useState(false);
  const [line, setLine] = useState(0);
  const [hop, setHop] = useState(0);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setInView(true);
          setEntered(true);
        } else {
          setInView(false);
          setLine(0);
        }
      },
      { threshold: 0.35 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // advance lines on their own while she's on screen
  useEffect(() => {
    if (!inView) return;
    const last = line >= lines.length - 1;
    if (last && !loop) return;
    const t = setTimeout(() => setLine((l) => (l + 1) % lines.length), 1400 + lines[line].length * 45);
    return () => clearTimeout(t);
  }, [inView, line, lines, loop]);

  const { w, h } = POSES[pose];
  const width = Math.round((height * w) / h);

  return (
    <div
      ref={ref}
      className={`av av-${pose} av-in-${entrance} ${entered ? "is-entered" : ""} ${className}`}
      style={{ width, height }}
    >
      <Bubble text={lines[line]} side={bubbleSide} on={inView} />
      <button
        type="button"
        className="av-body"
        aria-label="Talk to Neha"
        onClick={() => {
          setLine((l) => (l + 1) % lines.length);
          setHop((n) => n + 1);
        }}
      >
        <Image
          key={hop}
          src={poseSrc(pose)}
          alt={POSE_ALT[pose]}
          width={w}
          height={h}
          sizes={`${width}px`}
          className={`av-img ${hop ? "is-hop" : ""}`}
          draggable={false}
        />
      </button>
    </div>
  );
}
