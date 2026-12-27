"use client";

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

export type Pose = "hello" | "stand" | "proud" | "laptop" | "sketch" | "jump" | "think";

/** what each pose shows, for its alt text */
const POSE_ALT: Record<Pose, string> = {
  hello: "Illustration of Neha, smiling and waving hello",
  stand: "Illustration of Neha, standing with a hand in her pocket",
  proud: "Illustration of Neha, smiling and pointing at herself",
  laptop: "Illustration of Neha, working on a laptop",
  sketch: "Illustration of Neha, sitting cross-legged and sketching in a notebook",
  jump: "Illustration of Neha, jumping for joy with both fists in the air",
  think: "Illustration of Neha, sitting with her sketchbook, pen to her chin, thinking up an idea",
};

/** each pose's still image (give a changed image a new file name, so no stale copy is served) */
const STILL_PATH: Record<Pose, string> = {
  hello: "/avatar/v5/hero-wave-still.webp",
  stand: "/avatar/v5/journey-stand.webp",
  laptop: "/avatar/v5/work-laptop-r-still.webp",
  proud: "/avatar/v5/about-proud-still.webp",
  sketch: "/avatar/v5/craft-sketch-still.webp",
  jump: "/avatar/v5/contact-jump-still.webp",
  think: "/avatar/v5/landing-think.webp",
};
/** the poses that also come as a looping animation */
const LIVE_PATH: Partial<Record<Pose, string>> = {
  hello: "/avatar/v5/hero-wave.webp",
  laptop: "/avatar/v5/work-laptop-r.webp",
  proud: "/avatar/v5/about-proud.webp",
  sketch: "/avatar/v5/craft-sketch.webp",
  jump: "/avatar/v5/contact-jump.webp",
};
export const poseSrc = (pose: Pose) => STILL_PATH[pose];
export const liveSrc = (pose: Pose) => LIVE_PATH[pose] ?? poseSrc(pose);
/** big animations: show the still first, and swap in the animation once it has downloaded */
const DEFER_LIVE: Partial<Record<Pose, true>> = { hello: true, laptop: true, proud: true, sketch: true, jump: true };

/** her pose, animated; visitors who ask for reduced motion get the still image */
export function LiveImg({
  pose,
  alt = POSE_ALT[pose],
  className = "",
}: {
  pose: Pose;
  alt?: string;
  className?: string;
}) {
  const { w, h } = POSES[pose];
  const defer = !!DEFER_LIVE[pose];
  const [ready, setReady] = useState(false);
  useEffect(() => {
    if (!defer || prefersReducedMotion()) return;
    let done = false;
    const pre = new window.Image();
    const go = () => { pre.src = liveSrc(pose); };
    pre.onload = () => { if (!done) setReady(true); };
    // wait for the page itself to finish loading before fetching the animation
    if (document.readyState === "complete") go();
    else window.addEventListener("load", go, { once: true });
    return () => { done = true; window.removeEventListener("load", go); };
  }, [defer, pose]);
  const src = defer && !ready ? poseSrc(pose) : liveSrc(pose);
  return (
    <picture className="live-pic">
      <source media="(prefers-reduced-motion: reduce)" srcSet={poseSrc(pose)} />
      <img src={src} alt={alt} width={w} height={h} className={className} draggable={false} decoding="async" />
    </picture>
  );
}

export const POSES: Record<Pose, { w: number; h: number }> = {
  hello: { w: 313, h: 720 },
  stand: { w: 171, h: 480 },
  proud: { w: 323, h: 700 },
  laptop: { w: 355, h: 460 },
  sketch: { w: 344, h: 500 },
  jump: { w: 337, h: 640 },
  think: { w: 249, h: 460 },
};

/**
 * Side-view walk: one full stride drawn as 7 frames in a single strip
 * (aligned on her body and her planted foot, with a natural rise and fall),
 * so it loops smoothly. Faces right; flip it to walk left. Frame size: WALK_FRAME.
 */
export const WALK_FRAME = { w: 232, h: 420, frames: 7 }; // one full stride (two steps) in 7 frames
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
        <LiveImg key={hop} pose={pose} className={`av-img ${hop ? "is-hop" : ""}`} />
      </button>
    </div>
  );
}
