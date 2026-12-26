"use client";

import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { GROUND, Fence, Lamp, Signpost } from "./scenery";
import { CloudLayer, Mountains, FAR_RANGE, NEAR_RANGE, Hills, Street, Foreground, TreeDefs, Tree, Pine } from "./world";
import { DepthDefs, RoofSign } from "./depth";
import { rememberPortfolioMode } from "@/components/case-studies/PortfolioLink";
import { Bubble, WalkCycle, WALK_FRAME, poseSrc } from "@/components/read/Avatar";
import {
  type Rect,
  type SignAt,
  FLEET_SIGN, PDI_SIGN, SEVA_SIGN, NONA_SIGN, MONSTER_SIGN, CINEMA_SIGN, HOME_SIGN,
  FleetDepot, FLEET_W, FLEET_H, FLEET_LIGHTS,
  InspectionBay, PDI_W, PDI_H, PDI_LIGHTS,
  SevaKendra, SEVA_W, SEVA_H, SEVA_LIGHTS,
  NonaStore, NONA_W, NONA_H, NONA_LIGHTS,
  MonsterSchool, MONSTER_W, MONSTER_H, MONSTER_LIGHTS,
  BlinkCinema, CINEMA_W, CINEMA_H, CINEMA_LIGHTS,
  Milestone, STONE_W,
  CraftBoard, CRAFT_W,
  NehaHome, HOME_W, HOME_H, HOME_LIGHTS,
  WelcomeBoard,
} from "./buildings";

// ============================================================== World layout

const WORLD_W = 10600;
// back to front: the sun never moves, far things barely move, the street moves 1:1
const PARALLAX = { clouds: 0.04, peaks: 0.07, mountains: 0.14, hillsFar: 0.28, hills: 0.45, main: 1, front: 1.3 };
/** live perspective: how far a house's back face shifts per unit it sits off-centre */
const DEPTH_K = 0.06;
const DEPTH_MAX = 46;
const EXTRA = 2800; // background layers are this much wider than they travel
const CHAR_H = 280; // world units
/**
 * Walking, tuned like a hand-animated game walk: 7 in-between frames make one
 * step (~0.75 of her height), she walks at a steady capped pace and eases to
 * a stop, and the legs never cycle faster than LEGS_MAX_FPS.
 */
const STRIDE_PER_FRAME = 17; // world units per frame: 7 frames make one step (~0.42 of her height), so the feet stay planted
const WALK_SPEED = 0.85; // her heights per second: an easy stroll, about two steps a second
const EASE_T = 0.3; // s: the soft stop at the end of a walk
const CATCH_UP = 2.5; // s: long jumps (menu buttons) glide there in about this, no rushing
const LEGS_MAX_FPS = 18; // at most ~2.5 steps a second (7 frames a step)
/** the page scrolls further than she walks, so normal scrolling ≈ walking pace */
const SCROLL_K = 0.4; // each scroll notch moves her a short, readable distance

/** What Neha says when she reaches each stop (same bubble as read mode). */
const SAYS: Record<string, string> = {
  welcome: "Hi! 👋 Scroll and we'll walk together.",
  "fuso-hawk": "Fleet tools for FUSO. Tap to step in!",
  "honda-booking": "Honda's inspection bay: a PDI module inside My Honda.",
  seva: "This one was for first-time digital users.",
  "nona-lifestyle": "Bulk orders, RFQs, the works.",
  "mistake-monster": "Careful, the monster makes mistakes on purpose!",
  blinkplay: "Micro-dramas! A side project for fun.",
  softworld: "Jaipur, 2022: my first design job.",
  csc: "Delhi: designing for all of India.",
  cubastion: "Gurugram: where I am today.",
  craft: "My toolbox. Paper first, Figma second.",
  home: "You made it! Come say hi ✉️",
};
const CHAR_FEET = 852;

type Cta = { label: string; href: string; external?: boolean };
type Stop = {
  id: string;
  group: "welcome" | "work" | "journey" | "craft" | "home";
  x: number;
  w: number;
  h: number;
  title: string;
  meta?: string;
  body: string;
  ctas?: Cta[];
  lights?: Rect[];
  /** the rooftop name sign every project gets */
  sign?: { label: string; badge: string; at: SignAt };
  /** how far either side of the art the info card still shows (world units) */
  reach?: number;
  art: React.ReactNode;
};

const EMAIL = "nehas.designs26@gmail.com";

const STOPS: Stop[] = [
  {
    id: "welcome", group: "welcome", x: 520, w: 440, h: 340,
    title: "Hi, I’m Neha",
    meta: "Senior UI/UX Designer · Gurugram",
    body: "I turn complex workflows into interfaces people actually enjoy using. Walk along with me: every building in this town is something I designed.",
    art: <WelcomeBoard />,
  },
  {
    id: "fuso-hawk", group: "work", x: 1720, w: FLEET_W, h: FLEET_H, lights: FLEET_LIGHTS,
    sign: { label: "OSPREY", badge: "01", at: FLEET_SIGN },
    title: "Osprey: FUSO Fleet",
    meta: "Enterprise RBAC · Global automotive · 2026",
    body: "A role-based enterprise tool across dealer and service networks, keeping global compliance on track through a secure, sequential approval pipeline.",
    ctas: [{ label: "Step inside", href: "/case-studies/fuso-hawk" }],
    art: <FleetDepot />,
  },
  {
    id: "honda-booking", group: "work", x: 2460, w: PDI_W, h: PDI_H, lights: PDI_LIGHTS,
    sign: { label: "HONDA PDI", badge: "02", at: PDI_SIGN },
    title: "Honda PDI Automation",
    meta: "Automotive PDI · Field inspection app · 2025",
    body: "A Pre-Delivery Inspection (PDI) module inside Honda's My Honda mobile app, where supervisors assign vehicles and technicians complete the inspection checklist. Designed end to end as the only designer.",
    ctas: [{ label: "Step inside", href: "/case-studies/honda-booking" }],
    art: <InspectionBay />,
  },
  {
    id: "seva", group: "work", x: 3170, w: SEVA_W, h: SEVA_H, lights: SEVA_LIGHTS,
    sign: { label: "DIGITAL SEVA", badge: "03", at: SEVA_SIGN },
    title: "Digital Seva Portal",
    meta: "GovTech · Accessibility · IIT Delhi research",
    body: "End-to-end UX for bill payments and essential services in rural India, designed for low-literacy, first-time digital users.",
    ctas: [{ label: "Step inside", href: "/case-studies/seva" }],
    art: <SevaKendra />,
  },
  {
    id: "nona-lifestyle", group: "work", x: 3840, w: NONA_W, h: NONA_H, lights: NONA_LIGHTS,
    sign: { label: "NONA LIFESTYLE", badge: "04", at: NONA_SIGN },
    title: "NONA Lifestyle",
    meta: "B2B platform · Bulk ordering · 2023–24",
    body: "A B2B marketplace uniting manufacturers, vendors and buyers: bulk orders, custom RFQ flows and live manufacturing milestone tracking.",
    ctas: [{ label: "Step inside", href: "/case-studies/nona-lifestyle" }],
    art: <NonaStore />,
  },
  {
    id: "mistake-monster", group: "work", x: 4540, w: MONSTER_W, h: MONSTER_H, lights: MONSTER_LIGHTS,
    sign: { label: "MISTAKE MONSTER", badge: "05", at: MONSTER_SIGN },
    title: "Mistake Monster",
    meta: "Kids learning · Concept · 2026",
    body: "A learning app where children catch a monster’s deliberate mistakes in numbers, words and history. Kind feedback, parental consent and a grown-up area.",
    ctas: [{ label: "Step inside", href: "/case-studies/mistake-monster" }],
    art: <MonsterSchool />,
  },
  {
    id: "blinkplay", group: "work", x: 5260, w: CINEMA_W, h: CINEMA_H, lights: CINEMA_LIGHTS,
    sign: { label: "BLINKPLAY", badge: "06", at: CINEMA_SIGN },
    title: "BlinkPlay",
    meta: "Short-form drama · Mobile UX · 2025",
    body: "A vertical, binge-friendly drama platform for micro-episodes, with frictionless monetisation and immersive storytelling.",
    ctas: [{ label: "Watch the prototype ↗", href: "https://www.figma.com/proto/WAUU3LyJDX658QYqz2fvDu/Short-Form-Drama-application?node-id=20-75&t=jDDxnTvv6c8hSuct-1&scaling=scale-down&content-scaling=fixed&page-id=0%3A1&starting-point-node-id=1%3A8", external: true }],
    art: <BlinkCinema />,
  },
  {
    id: "softworld", group: "journey", reach: 170, x: 6560, w: STONE_W, h: 214,
    title: "Softworld India",
    meta: "UI/UX Designer · 08/2022 – 06/2024 · Jaipur",
    body: "NONA Lifestyle: the B2B portal, admin panel and responsive screens for bulk ordering, with MOQ and tiered pricing, RFQ and order milestone tracking.",
    art: <Milestone year="2022" name="SOFTWORLD" city="JAIPUR" />,
  },
  {
    id: "csc", group: "journey", reach: 170, x: 7010, w: STONE_W, h: 214,
    title: "CSC E-Governance",
    meta: "UI/UX Designer · 07/2024 – 03/2025 · Delhi",
    body: "Designed the screens for the Digital Seva Portal, a live national services portal for rural, first-time digital users. IIT Delhi’s design team tested them in day, night and sunlight.",
    art: <Milestone year="2024" name="CSC" city="DELHI" />,
  },
  {
    id: "cubastion", group: "journey", reach: 170, x: 7460, w: STONE_W, h: 214,
    title: "Cubastion Consulting",
    meta: "Senior UI/UX Designer · 03/2025 – Present · Gurugram",
    body: "Mitsubishi FUSO’s Field Fix Portal (Osprey) and HAWK NXT, a warranty audit system; chatbot flows for an HR admin portal; and five connected Honda dealer and mobility apps.",
    art: <Milestone year="2025" name="CUBASTION" city="GURUGRAM" />,
  },
  {
    id: "craft", group: "craft", x: 7980, w: CRAFT_W + 160, h: 404,
    title: "The craft",
    meta: "Research · Design · Tools",
    body: "User research, journey mapping, IA, design systems, interaction design, accessibility and prototyping, with Figma, FigJam, Figma Make, Miro, Claude Design, Google Stitch and a little HTML & CSS.",
    art: <CraftBoard />,
  },
  {
    id: "home", group: "home", x: 9520, w: HOME_W, h: HOME_H, lights: HOME_LIGHTS,
    sign: { label: "NEHA'S HOME", badge: "♥", at: HOME_SIGN },
    title: "Home, sweet home",
    meta: "Neha Sharma · Gurugram, India",
    body: "4+ years, 10+ products, 5 domains. I care less about how a screen looks in isolation and more about whether it holds up with real stakeholders, real data and real edge cases. Come say hello.",
    ctas: [
      { label: "Email me", href: `mailto:${EMAIL}` },
      { label: "LinkedIn ↗", href: "https://linkedin.com/in/neha-sharma-ns15021997/", external: true },
      { label: "Résumé ↗", href: "/Neha_Sharma_Resume.pdf", external: true },
    ],
    art: <NehaHome />,
  },
];

const SIGNS: { x: number; label: string }[] = [
  { x: 1240, label: "WORK" },
  { x: 6000, label: "JOURNEY" },
  { x: 7680, label: "CRAFT" },
  { x: 9120, label: "HOME" },
];
const LAMPS = [1560, 2330, 3060, 3740, 4440, 5150, 5840, 6400, 8740, 9400, 10360];
const FENCES: [number, number][] = [[0, 470], [990, 1200], [5800, 5980], [6260, 7640], [8700, 9100], [10130, 10600]];

const NAV: { label: string; stop: string }[] = [
  { label: "Work", stop: "fuso-hawk" },
  { label: "Journey", stop: "softworld" },
  { label: "Craft", stop: "craft" },
  { label: "Home", stop: "home" },
];

const STORAGE = { started: "town-started", pos: "town-pos" };

// ============================================================== Static layers

function MainLayer({ onEnter }: { onEnter: (s: Stop) => void }) {
  return (
    <>
      <DepthDefs />
      <TreeDefs p="m" />
      <Street width={WORLD_W} />
      {FENCES.map(([a, b]) => (
        <Fence key={a} from={a} to={b} />
      ))}
      <Pine x={140} y={GROUND} s={1.5} p="m" />
      <Tree x={1080} y={GROUND} s={1.4} p="m" />
      <Tree x={5900} y={GROUND} s={1.3} tone={1} p="m" />
      <Pine x={8840} y={GROUND} s={1.5} p="m" />
      <Tree x={10240} y={GROUND} s={1.4} tone={2} p="m" />
      {SIGNS.map((s) => (
        <Signpost key={s.label} x={s.x} label={s.label} />
      ))}
      {LAMPS.map((x) => (
        <Lamp key={x} x={x} />
      ))}
      {STOPS.map((s) => {
        const clickable = !!s.ctas?.length && s.group !== "home";
        return (
          <g
            key={s.id}
            id={`stop-${s.id}`}
            className={`stop${clickable || s.group === "home" ? " stop-link" : ""}${s.sign ? " stop-signed" : ""}`}
            transform={`translate(${s.x} ${GROUND})`}
            {...(clickable || s.group === "home"
              ? {
                  role: "link",
                  tabIndex: 0,
                  "aria-label": s.group === "home" ? "Neha’s home: about and contact" : `${s.title}: open`,
                  onClick: () => onEnter(s),
                  onKeyDown: (e: React.KeyboardEvent) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      onEnter(s);
                    }
                  },
                }
              : {})}
          >
            {s.sign && <ellipse className="stop-halo" cx={s.sign.at[0]} cy={-200} rx={s.w * 0.66} ry={210} fill="url(#stopHalo)" />}
            <g className="stop-lift">
              {s.art}
              {s.sign && <RoofSign cx={s.sign.at[0]} y={s.sign.at[1]} label={s.sign.label} badge={s.sign.badge} />}
            </g>
            {!s.sign && (
              <g className="near-marker" transform={`translate(${s.w / 2} ${-s.h - 46})`}>
                <path d="M-16 -18 h32 l-16 22 z" fill="#BF4B0A" stroke="#3A2A1A" strokeWidth="3" strokeLinejoin="round" />
              </g>
            )}
          </g>
        );
      })}
    </>
  );
}

function LightsLayer() {
  return (
    <>
      <defs>
        <filter id="glow" x="-100%" y="-100%" width="300%" height="300%">
          <feGaussianBlur stdDeviation="14" />
        </filter>
      </defs>
      {STOPS.flatMap((s) =>
        (s.lights ?? []).map(([x, y, w, h], i) => (
          <g key={`${s.id}-${i}`} transform={`translate(${s.x} ${GROUND})`}>
            <rect x={x - 10} y={y - 10} width={w + 20} height={h + 20} fill="#FFC861" opacity="0.55" filter="url(#glow)" />
            <rect x={x} y={y} width={w} height={h} fill="#FFDC85" />
          </g>
        ))
      )}
      {LAMPS.map((x) => (
        <g key={x} transform={`translate(${x} ${GROUND + 4})`}>
          <circle cx="19" cy="-145" r="60" fill="#FFC861" opacity="0.45" filter="url(#glow)" />
          <rect x="11" y="-156" width="16" height="22" rx="3" fill="#FFE7A3" />
        </g>
      ))}
    </>
  );
}

function Stars() {
  const stars = useMemo(() => {
    const out: { x: number; y: number; r: number; d: number }[] = [];
    let a = 42;
    const rand = () => ((a = (a * 9301 + 49297) % 233280) / 233280);
    for (let i = 0; i < 90; i++) out.push({ x: rand() * 100, y: rand() * 55, r: 0.6 + rand() * 1.6, d: rand() * 3 });
    return out;
  }, []);
  return (
    <div className="town-stars" aria-hidden="true">
      {stars.map((s, i) => (
        <span key={i} style={{ left: `${s.x}%`, top: `${s.y}%`, width: s.r * 2, height: s.r * 2, animationDelay: `${s.d}s` }} />
      ))}
    </div>
  );
}

type LayerKey = keyof typeof PARALLAX | "lights";
const layerW = (f: number) => Math.round(WORLD_W * f + EXTRA);

/** One parallax layer: an SVG 1000 units tall, moved by the camera loop. */
function Layer({
  onEl,
  name,
  width,
  className = "",
  anchor = "bottom",
  children,
}: {
  onEl: (name: LayerKey, el: HTMLDivElement | null) => void;
  name: LayerKey;
  width: number;
  className?: string;
  anchor?: "bottom" | "top";
  children: React.ReactNode;
}) {
  return (
    <div
      ref={(el) => onEl(name, el)}
      className={`town-layer ${className}`}
      style={{ width: `calc(var(--s) * ${width}px)`, [anchor]: 0 }}
    >
      <svg viewBox={`0 0 ${width} 1000`} width="100%" height="100%" preserveAspectRatio="xMinYMax meet" overflow="visible">
        {children}
      </svg>
    </div>
  );
}

// ============================================================== Component

export default function TownWorld() {
  // case studies opened from the town lead back to the town
  useEffect(() => rememberPortfolioMode("town"), []);
  const router = useRouter();
  const [ready, setReady] = useState(false);
  const [started, setStarted] = useState(false);
  const [night, setNight] = useState(false);
  const [near, setNear] = useState<Stop | null>(STOPS[0]);

  const sceneRef = useRef<HTMLDivElement>(null);
  const spacerRef = useRef<HTMLDivElement>(null);
  const layerRefs = useRef<Record<string, HTMLDivElement | null>>({});
  const nehaRef = useRef<HTMLDivElement>(null);
  const geo = useRef({ s: 1, travel: 0, scrollMax: 0, charX: 0, charW: 0, vw: 0, vh: 0 });
  const lastX = useRef(0);
  const walkTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const nearId = useRef<string>("welcome");
  const stopEls = useRef<Record<string, HTMLElement | null>>({});
  const walked = useRef(0);
  const lastFrame = useRef(-1);
  const lastPct = useRef(-1);
  const depthCache = useRef<Record<string, number>>({});
  const progressBar = useRef<HTMLDivElement>(null);
  const progressText = useRef<HTMLSpanElement>(null);
  const setLayerEl = useCallback((name: LayerKey, el: HTMLDivElement | null) => {
    layerRefs.current[name] = el;
  }, []);

  // ---- geometry ----
  const measure = useCallback(() => {
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const s = Math.min(vh / 1000, vw / (vw < 700 ? 560 : 820));
    const travel = Math.max(0, WORLD_W * s - vw);
    const charW = CHAR_H * 0.6 * s; // roughly the walk frame's width
    const charX = Math.max(24, vw * (vw < 700 ? 0.14 : 0.26));
    geo.current = { s, travel, scrollMax: travel / SCROLL_K, charX, charW, vw, vh };
    sceneRef.current?.style.setProperty("--s", String(s));
    if (spacerRef.current) spacerRef.current.style.height = `${vh + travel / SCROLL_K}px`;
    if (nehaRef.current) {
      nehaRef.current.style.left = `${charX}px`;
      nehaRef.current.style.width = `${charW}px`;
      nehaRef.current.style.height = `${CHAR_H * s}px`;
      nehaRef.current.style.bottom = `${(1000 - CHAR_FEET) * s}px`;
    }
  }, []);

  /** Draw the world at camera position x (px). Called every animation frame while moving. */
  const render = useCallback((x: number, dt = 1 / 60) => {
    const { s, travel, charX, charW, vw } = geo.current;
    if (!stopEls.current.welcome) for (const st of STOPS) stopEls.current[st.id] = document.getElementById(`stop-${st.id}`);
    for (const [key, f] of Object.entries(PARALLAX)) {
      const el = layerRefs.current[key];
      if (el) el.style.transform = `translate3d(${(-x * f).toFixed(2)}px,0,0)`;
    }
    const light = layerRefs.current.lights;
    if (light) light.style.transform = `translate3d(${(-x).toFixed(2)}px,0,0)`;

    // live perspective: each house shows the wall that faces the middle of the screen
    const mid = (x + vw / 2) / s;
    for (const st of STOPS) {
      const el = stopEls.current[st.id];
      if (!el) continue;
      const off = st.x + (st.sign ? st.sign.at[0] : st.w / 2) - mid;
      if (Math.abs(off) > vw / s + 900) continue; // far off-screen: leave as is
      const d = Math.round(Math.max(-DEPTH_MAX, Math.min(DEPTH_MAX, -off * DEPTH_K)) * 10) / 10;
      if (depthCache.current[st.id] !== d) {
        depthCache.current[st.id] = d;
        el.style.setProperty("--dx", String(d));
      }
    }

    // walking: frames advance with the distance actually walked, so the feet stay planted
    const dx = x - lastX.current;
    lastX.current = x;
    const neha = nehaRef.current;
    if (neha && Math.abs(dx) > 0.04) {
      walked.current += Math.min(Math.abs(dx) / s, STRIDE_PER_FRAME * LEGS_MAX_FPS * dt);
      const frame = Math.floor(walked.current / STRIDE_PER_FRAME) % WALK_FRAME.frames;
      if (frame !== lastFrame.current) {
        lastFrame.current = frame;
        const strip = neha.querySelector<HTMLElement>(".town-neha-walk");
        if (strip) strip.style.backgroundPosition = `${((frame * 100) / (WALK_FRAME.frames - 1)).toFixed(3)}% 0`;
      }
      if (walkTimer.current) {
        clearTimeout(walkTimer.current);
        walkTimer.current = null;
      }
      neha.classList.add("neha-walking");
      if (Math.abs(dx) > 0.4) neha.classList.toggle("neha-left", dx < 0);
    }

    // which stop is Neha standing at?
    const worldPos = (x + charX + charW / 2) / s;
    const stop = STOPS.find((st) => worldPos > st.x - (st.reach ?? 70) && worldPos < st.x + st.w + (st.reach ?? 70)) ?? null;
    const id = stop?.id ?? "";
    if (id !== nearId.current) {
      document.getElementById(`stop-${nearId.current}`)?.classList.remove("is-near");
      if (stop) document.getElementById(`stop-${stop.id}`)?.classList.add("is-near");
      nearId.current = id;
      setNear(stop);
    }

    // progress, written straight to the DOM (no re-render while walking)
    const p = travel > 0 ? Math.round((x / travel) * 100) : 0;
    if (p !== lastPct.current) {
      lastPct.current = p;
      if (progressBar.current) progressBar.current.style.width = `${(p / 100) * 87}px`;
      if (progressText.current) progressText.current.textContent = `${p}%`;
    }
  }, []);

  /** Camera position: eases toward the scroll position (see the loop in the effect). */
  const cam = useRef({ x: 0, t: 0, raf: 0 });
  const snap = useCallback(() => {
    cam.current.x = Math.min(geo.current.travel, Math.max(0, window.scrollY * SCROLL_K));
    lastX.current = cam.current.x;
    render(cam.current.x);
  }, [render]);

  useEffect(() => {
    const c = cam.current;
    // the camera glides toward the scroll position, so wheel notches become one smooth move
    const tick = (now: number) => {
      const target = Math.min(geo.current.travel, Math.max(0, window.scrollY * SCROLL_K));
      const dt = c.t ? Math.min(0.05, (now - c.t) / 1000) : 1 / 60;
      c.t = now;
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      // walk at a steady pace toward the target, easing out over the last stretch
      const rem = target - c.x;
      const herHeight = CHAR_H * geo.current.s;
      const cap = Math.max(WALK_SPEED * herHeight, Math.abs(rem) / CATCH_UP);
      const v = Math.min(Math.abs(rem) / EASE_T, cap);
      c.x += reduce ? rem : Math.sign(rem) * Math.min(Math.abs(rem), v * dt);
      if (Math.abs(target - c.x) < 0.05) c.x = target;
      render(c.x, dt);
      if (c.x !== target) {
        c.raf = requestAnimationFrame(tick);
        return;
      }
      c.raf = 0;
      c.t = 0;
      // settled: stop walking after a breath, so quick pauses don't flicker
      const neha = nehaRef.current;
      if (neha && !walkTimer.current)
        walkTimer.current = setTimeout(() => {
          neha.classList.remove("neha-walking");
          walkTimer.current = null;
        }, 220);
    };
    const glide = () => {
      if (!c.raf) c.raf = requestAnimationFrame(tick);
    };

    measure();
    snap();

    let resumed = false;
    try {
      resumed = sessionStorage.getItem(STORAGE.started) === "1";
      const pos = parseFloat(sessionStorage.getItem(STORAGE.pos) ?? "");
      if (resumed && !Number.isNaN(pos)) {
        window.scrollTo(0, pos * geo.current.scrollMax);
        snap();
      }
    } catch {}
    document.getElementById("stop-welcome")?.classList.add("is-near");
    // reveal once laid out (and skip the gate if this session already walked)
    const reveal = requestAnimationFrame(() => {
      setReady(true);
      if (resumed) setStarted(true);
    });

    const onScroll = glide;
    const onResize = () => {
      const ratio = geo.current.scrollMax ? window.scrollY / geo.current.scrollMax : 0;
      measure();
      window.scrollTo(0, ratio * geo.current.scrollMax);
      snap();
    };
    // horizontal trackpad swipes walk too
    const onWheel = (e: WheelEvent) => {
      if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) {
        e.preventDefault();
        window.scrollBy(0, e.deltaX);
      }
    };
    // arrow keys: hold to walk at her steady pace, let go to stop (like a game)
    let keyDir = 0;
    let keyRaf = 0;
    let keyT = 0;
    const keyWalk = (now: number) => {
      if (!keyDir) { keyRaf = 0; return; }
      const dt = keyT ? Math.min(0.05, (now - keyT) / 1000) : 1 / 60;
      keyT = now;
      // scroll at exactly her walking pace, so the camera never runs ahead of her
      const rate = (WALK_SPEED * CHAR_H * geo.current.s) / SCROLL_K;
      window.scrollBy(0, keyDir * rate * dt);
      keyRaf = requestAnimationFrame(keyWalk);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLElement && e.target.closest("input, textarea")) return;
      if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
      e.preventDefault();
      keyDir = e.key === "ArrowRight" ? 1 : -1;
      if (!keyRaf) { keyT = 0; keyRaf = requestAnimationFrame(keyWalk); }
    };
    const onKeyUp = (e: KeyboardEvent) => {
      if ((e.key === "ArrowRight" && keyDir === 1) || (e.key === "ArrowLeft" && keyDir === -1)) keyDir = 0;
    };
    const stopKeys = () => { keyDir = 0; };
    const save = () => {
      try {
        const t = geo.current.scrollMax;
        sessionStorage.setItem(STORAGE.pos, String(t ? window.scrollY / t : 0));
      } catch {}
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize);
    window.addEventListener("wheel", onWheel, { passive: false });
    window.addEventListener("keydown", onKey);
    window.addEventListener("keyup", onKeyUp);
    window.addEventListener("blur", stopKeys);
    window.addEventListener("pagehide", save);
    return () => {
      save();
      cancelAnimationFrame(reveal);
      cancelAnimationFrame(c.raf);
      c.raf = 0;
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
      window.removeEventListener("wheel", onWheel);
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("keyup", onKeyUp);
      window.removeEventListener("blur", stopKeys);
      cancelAnimationFrame(keyRaf);
      window.removeEventListener("pagehide", save);
    };
  }, [measure, snap, render]);

  // lock scrolling behind the welcome gate
  useEffect(() => {
    document.documentElement.style.overflow = started ? "" : "hidden";
    return () => {
      document.documentElement.style.overflow = "";
    };
  }, [started]);

  const start = () => {
    try {
      sessionStorage.setItem(STORAGE.started, "1");
    } catch {}
    setStarted(true);
  };

  const goTo = (id: string) => {
    const stop = STOPS.find((s) => s.id === id);
    if (!stop) return;
    const { s, charX, charW } = geo.current;
    window.scrollTo({ top: ((stop.x + stop.w / 2) * s - charX - charW / 2) / SCROLL_K, behavior: "smooth" });
  };

  const open = (cta: Cta) => {
    if (cta.external) window.open(cta.href, "_blank", "noopener,noreferrer");
    else if (cta.href.startsWith("mailto:")) window.location.href = cta.href;
    else router.push(cta.href);
  };

  const onEnter = useCallback(
    (stop: Stop) => {
      if (stop.group === "home") {
        goTo("home");
        return;
      }
      if (stop.ctas?.[0]) open(stop.ctas[0]);
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    []
  );

  const mainLayer = useMemo(() => <MainLayer onEnter={onEnter} />, [onEnter]);
  // scenery is static: build it once, so state changes (arriving at a house,
  // day/night, the speech bubble) never rebuild mountains, hills and trees
  const backLayers = useMemo(() => {
    const L = (key: LayerKey, width: number, children: React.ReactNode, className = "", anchor: "bottom" | "top" = "bottom") => (
      <Layer onEl={setLayerEl} name={key} width={width} className={className} anchor={anchor}>
        {children}
      </Layer>
    );
    return (
      <>
        {L("clouds", layerW(PARALLAX.clouds), <g className="cloud-drift"><CloudLayer width={layerW(PARALLAX.clouds)} p="cl" /></g>, "layer-dim", "top")}
        {L("peaks", layerW(PARALLAX.peaks), <Mountains width={layerW(PARALLAX.peaks)} p="mf" seed={7} base={640} minH={250} maxH={470} gap={430} range={FAR_RANGE} />, "layer-dim layer-far")}
        {L("mountains", layerW(PARALLAX.mountains), <Mountains width={layerW(PARALLAX.mountains)} p="mn" seed={13} base={700} minH={170} maxH={350} gap={360} range={NEAR_RANGE} snowAbove={290} />, "layer-dim")}
        {L("hillsFar", layerW(PARALLAX.hillsFar), <Hills width={layerW(PARALLAX.hillsFar)} p="hf" seed={3} top={610} amp={46} colors={["#A6D98C", "#86C273"]} trees={7} treeScale={0.42} />, "layer-dim")}
        {L("hills", layerW(PARALLAX.hills), <Hills width={layerW(PARALLAX.hills)} p="hn" seed={11} top={668} amp={40} colors={["#86CC64", "#5FAE48"]} trees={5} treeScale={0.62} />, "layer-dim")}
        {L("main", WORLD_W, mainLayer, "layer-dim layer-main")}
        {L("lights", WORLD_W, <LightsLayer />, "layer-lights")}
      </>
    );
  }, [mainLayer, setLayerEl]);
  const frontLayer = useMemo(
    () => (
      <Layer onEl={setLayerEl} name="front" width={layerW(PARALLAX.front)} className="layer-dim layer-front">
        <Foreground width={layerW(PARALLAX.front)} p="fg" />
      </Layer>
    ),
    [setLayerEl]
  );

  return (
    <div className={`town ${night ? "town-night" : ""}`}>
      <div ref={spacerRef} aria-hidden="true" />

      <div ref={sceneRef} className="town-scene" style={{ opacity: ready ? 1 : 0 }}>
        <div className="town-sky" />
        <Stars />
        <div className="town-sun" aria-hidden="true" />

        {backLayers}

        <div ref={nehaRef} className="town-neha layer-dim-soft">
          {/* same 3D avatar as read mode: waves when you stop, walks when you scroll */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={poseSrc("wave")} alt="Illustration of Neha, waving" className="town-neha-idle" draggable={false} />
          {/* a real 8-frame walk cycle while you scroll */}
          <WalkCycle className="town-neha-walk" />
          <Bubble text={(near && SAYS[near.id]) || ""} side="right" on={started && !!near && !!SAYS[near.id]} />
        </div>

        {frontLayer}
      </div>

      {/* ---------------- HUD ---------------- */}
      <header className="town-hud-top">
        <Link href="/" className="town-brand">
          neha<span>.</span>sharma
        </Link>
        <nav className="town-nav" aria-label="Town">
          {NAV.map((n) => (
            <button key={n.label} type="button" className="town-btn hide-sm" onClick={() => goTo(n.stop)}>
              {n.label}
            </button>
          ))}
          <a className="town-btn hide-sm" href="/Neha_Sharma_Resume.pdf" target="_blank" rel="noopener noreferrer">
            Résumé
          </a>
          <Link className="town-btn" href="/read">
            Read mode
          </Link>
          <button type="button" className="town-btn town-btn-icon" onClick={() => setNight((v) => !v)} aria-label={night ? "Switch to day" : "Switch to night"}>
            {night ? "☀" : "☾"}
          </button>
        </nav>
      </header>

      {started && near && (
        <div className="town-card" key={near.id} role="status">
          {near.group === "home" && (
            <div className="town-card-photo">
              <Image src="/neha-photo.avif" alt="Neha Sharma" fill sizes="64px" className="object-cover object-top" />
            </div>
          )}
          <div className="min-w-0">
            {near.meta && <div className="town-card-meta">{near.meta}</div>}
            <div className="town-card-title">{near.title}</div>
            <p className="town-card-body">{near.body}</p>
            {near.ctas && (
              <div className="town-card-ctas">
                {near.ctas.map((c, i) => (
                  <button key={c.label} type="button" className={`town-btn ${i === 0 ? "town-btn-primary" : ""}`} onClick={() => open(c)}>
                    {c.label}
                    {!c.external && i === 0 && c.href.startsWith("/") ? " →" : ""}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      )}


      <div className="town-progress" aria-hidden="true">
        <div className="town-progress-bar" ref={progressBar} />
        <span ref={progressText}>0%</span>
      </div>

      {/* ---------------- Welcome gate ---------------- */}
      {!started && ready && (
        <div className="town-gate" role="dialog" aria-modal="true" aria-labelledby="town-gate-title">
          <div className="town-gate-card">
            <div className="town-gate-kicker">a little town by Neha</div>
            <h1 id="town-gate-title">Come, take a walk with me.</h1>
            <p>Every building here is something I designed. Stop by any of them and step inside.</p>
            <ul>
              <li><kbd>scroll</kbd> or <kbd>swipe</kbd> to walk</li>
              <li><kbd>←</kbd> <kbd>→</kbd> keys work too</li>
              <li><kbd>tap</kbd> a building to go in</li>
            </ul>
            <div className="town-gate-actions">
              <button type="button" className="town-btn town-btn-primary" onClick={start} autoFocus>
                Let’s walk →
              </button>
              <Link href="/read" className="town-gate-link">
                or read the quick version
              </Link>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
