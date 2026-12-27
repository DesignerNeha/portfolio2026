"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState, useSyncExternalStore, type CSSProperties, type KeyboardEvent as ReactKeyboardEvent, type ReactNode } from "react";
import Avatar, { LiveImg } from "./Avatar";
import ToolLogo from "./ToolLogo";
import { Landscape } from "../pixel/Scenes";
import { Cloud, CloudDefs, Hills } from "../town/world";
import { rememberPortfolioMode } from "../case-studies/PortfolioLink";
import { JOB_TITLE } from "@/lib/profile";

/* ------------------------------------------------------------------ data */

const EMAIL = "nehas.designs26@gmail.com";
const LINKEDIN = "https://linkedin.com/in/neha-sharma-ns15021997/";
const RESUME = "/Neha_Sharma_Resume.pdf";

type Work = {
  title: string;
  blurb: string;
  tags: string;
  href: string;
  external?: boolean;
  image?: string;
  phones?: string[];
  tint: string;
  fit?: "cover" | "contain";
};

const WORK: Work[] = [
  {
    title: "Osprey: FUSO Fleet",
    blurb: "A role-based enterprise tool for dealer and service networks, with a secure, sequential approval pipeline.",
    tags: "Enterprise RBAC · Automotive · 2026",
    href: "/case-studies/fuso-hawk",
    image: "/Osprey_banner.png",
    tint: "#1C2430",
  },
  {
    title: "Honda PDI Automation",
    blurb: "A Pre-Delivery Inspection (PDI) module inside Honda's My Honda mobile app, where supervisors assign vehicles and technicians complete the inspection checklist. Designed end to end as the only designer.",
    tags: "Automotive PDI · Field app · 2025",
    href: "/case-studies/honda-booking",
    // the three "keep it simple" screens from the case study
    phones: ["/honda_pdi_2.png", "/honda_pdi_1.png", "/IssueReporting_PDI.png"],
    tint: "#F3DEDB",
  },
  {
    title: "Digital Seva Portal",
    blurb: "Bill payments and essential services for rural India, designed for low-literacy, first-time digital users.",
    tags: "GovTech · Accessibility · IIT Delhi research",
    href: "/case-studies/seva",
    image: "/DGSeva_Banner.png",
    tint: "#E2F1FA",
  },
  {
    title: "NONA Lifestyle",
    blurb: "A B2B marketplace with bulk orders, custom RFQ flows and live manufacturing milestone tracking.",
    tags: "B2B platform · Bulk ordering · 2023–24",
    href: "/case-studies/nona-lifestyle",
    image: "/NONA_Banner.png",
    tint: "#E6EEE9",
  },
];

const PLAY: Work[] = [
  {
    title: "Mistake Monster",
    blurb: "A kids' learning app where the child catches a monster's deliberate mistakes. Kind feedback and a grown-up area.",
    tags: "Concept · Kids learning · 2026",
    href: "/case-studies/mistake-monster",
    image: "/mistake-monster-card-mockup.png",
    tint: "#EDE6FB",
  },
  {
    title: "BlinkPlay",
    blurb: "A vertical, short-form drama app built for binge-worthy micro-episodes and frictionless unlocking.",
    tags: "Concept · Mobile · 2025",
    href: "https://www.figma.com/proto/WAUU3LyJDX658QYqz2fvDu/Short-Form-Drama-application?node-id=20-75&t=jDDxnTvv6c8hSuct-1&scaling=scale-down&content-scaling=fixed&page-id=0%3A1&starting-point-node-id=1%3A8",
    external: true,
    phones: ["/EpisodeViewing.png", "/HomeScreen.png", "/EpisodesModal.png"],
    tint: "#3B1B38",
  },
];

type Station = {
  /** "MM/YYYY – MM/YYYY", or "MM/YYYY – now" for the current job */
  when: string;
  where: string;
  org: string;
  role: string;
  /** 2–3 short lines for the signboard */
  points: string[];
  /** case studies from this job */
  links?: { label: string; href: string }[];
  says: string;
};

const JOURNEY: Station[] = [
  {
    when: "03/2025 – now",
    where: "Gurugram",
    org: "Cubastion Consulting",
    role: JOB_TITLE,
    points: [
      "Osprey and HAWK NXT: Mitsubishi FUSO's Field Fix Portal and a warranty audit system.",
      "Chatbot flows for an HR admin portal.",
      "PDI Automation: a new module in Honda's My Honda app, where I was the only designer.",
    ],
    links: [
      { label: "Osprey", href: "/case-studies/fuso-hawk" },
      { label: "Honda PDI", href: "/case-studies/honda-booking" },
    ],
    says: "Now: Honda, FUSO and a lot of RBAC!",
  },
  {
    when: "07/2024 – 03/2025",
    where: "Delhi",
    org: "CSC E-Governance",
    role: "UI/UX Designer",
    points: [
      "Screens for the Digital Seva Portal, a live national services portal for rural, first-time digital users.",
      "IIT Delhi's design team tested them in day, night and sunlight.",
    ],
    links: [{ label: "Digital Seva", href: "/case-studies/seva" }],
    says: "Designing for first-time users. So humbling.",
  },
  {
    when: "08/2022 – 06/2024",
    where: "Jaipur",
    org: "Softworld India",
    role: "UI/UX Designer",
    points: [
      "NONA Lifestyle: the B2B portal, admin panel and responsive screens for bulk ordering.",
      "MOQ and tiered pricing, RFQ and order milestone tracking.",
    ],
    links: [{ label: "NONA", href: "/case-studies/nona-lifestyle" }],
    says: "Jaipur days: commerce at scale!",
  },
  {
    when: "02/2022 – 06/2022",
    where: "Jaipur",
    org: "Softrow IT Solutions",
    role: "UI/UX Design Intern",
    points: ["WowTalent, a short-video platform.", "Uploading, interactions and content discovery."],
    says: "2022: where it all started.",
  },
];

type YM = { y: number; m: number };
/** "03/2025 – now" → its start and end months (end = `today`, for the current job) */
function parseWhen(when: string, today: YM = { y: 0, m: 0 }): { start: YM; end: YM; current: boolean } {
  const [a, b] = when.split("–").map((t) => t.trim());
  const ym = (t: string): YM => {
    const [m, y] = t.split("/").map(Number);
    return { y, m };
  };
  const current = /now/i.test(b);
  return { start: ym(a), end: current ? today : ym(b), current };
}
/** the station label: "2022", "2022–24", "2025–now" */
function yearRange(when: string) {
  const { start, end, current } = parseWhen(when);
  if (current) return `${start.y}–now`;
  if (start.y === end.y) return `${start.y}`;
  return `${start.y}–${String(end.y).slice(2)}`;
}
/** how long a job lasted, in whole months: "4 mo", "1 yr 10 mo". The current job counts up to `today`
 *  (null while the page is still the pre-built HTML, so it never shows a stale count). */
function duration(when: string, today: YM | null) {
  const { start, end, current } = parseWhen(when, today ?? undefined);
  if (current && !today) return "";
  const months = Math.max(0, (end.y - start.y) * 12 + (end.m - start.m));
  const y = Math.floor(months / 12);
  const m = months % 12;
  if (!y) return `${m} mo`;
  return m ? `${y} yr ${m} mo` : `${y} yr`;
}

/** this month, read in the browser (null on the server, so the pre-built page and the first render agree) */
const noSubscribe = () => () => {};
function useThisMonth(): YM | null {
  const key = useSyncExternalStore(
    noSubscribe,
    () => {
      const d = new Date();
      return d.getFullYear() * 12 + d.getMonth();
    },
    () => null
  );
  return key === null ? null : { y: Math.floor(key / 12), m: (key % 12) + 1 };
}

const SKILLS = [
  "User research", "User flows", "Information architecture", "Journey mapping", "Wireframing",
  "Prototyping", "Interaction design", "Design systems", "Usability testing", "Accessibility",
  "UX strategy", "Storyboarding",
];
const TOOLS = ["Figma", "FigJam", "Figma Make", "Miro", "Adobe XD", "Google Stitch", "Claude Design", "HTML & CSS"];

/* ------------------------------------------------------------- sections */

/** "STAGE 01 · WORK" label + heading. */
function StageHead({ n, name, title }: { n: string; name: string; title: ReactNode }) {
  return (
    <div className="rd-head">
      <p className="rd-stage">STAGE {n} · {name}</p>
      <h2>{title}</h2>
    </div>
  );
}

function Nav() {
  const [solid, setSolid] = useState(false);
  useEffect(() => {
    const on = () => setSolid(window.scrollY > 40);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  return (
    <header className={`rd-nav ${solid ? "is-solid" : ""}`}>
      <Link href="/" className="rd-brand">neha.sharma</Link>
      <nav aria-label="Sections">
        <a href="#work">Work</a>
        <a href="#about">About</a>
        <a href="#journey">Journey</a>
        <a href="#craft">Craft</a>
        <a href="#contact">Contact</a>
        <a href={RESUME} target="_blank" rel="noreferrer">Résumé ↗</a>
      </nav>
      <Link href="/town" className="rd-btn rd-btn-sm">Town mode</Link>
    </header>
  );
}

function Hero() {
  return (
    <section className="rd-hero" id="top">
      <Landscape seed={4} className="rd-hero-scene" clouds="side" />
      <div className="rd-wrap rd-hero-inner">
        <div className="rd-hero-copy">
          <h1>Hi, I&apos;m Neha.</h1>
          <p>
            A senior UI/UX designer who turns messy enterprise, automotive and GovTech workflows into
            interfaces people actually enjoy using. Five years in, based in Gurugram.
          </p>
          <div className="rd-actions">
            <a href="#work" className="rd-btn">See my work</a>
            <a href={RESUME} target="_blank" rel="noreferrer" className="rd-btn rd-btn-ghost">Download résumé</a>
          </div>
        </div>
        <Avatar
          pose="hello"
          height={460}
          entrance="peek"
          bubbleSide="left"
          className="rd-hero-avatar"
          lines={["Hi! 👋 I'm Neha.", "Welcome to my little corner of the internet.", "Scroll down, I'll show you around!"]}
        />
      </div>
    </section>
  );
}

function WorkCard({ w }: { w: Work }) {
  const inner = (
    <>
      <span className="rd-card-media" style={{ background: w.tint }}>
        {w.image && (
          <Image src={w.image} alt="" fill sizes="(max-width: 760px) 100vw, 560px" className="rd-card-img" />
        )}
        {w.phones && (
          <span className="rd-phones">
            {w.phones.map((p) => (
              <span key={p} className="rd-phone">
                <Image src={p} alt="" fill sizes="120px" />
              </span>
            ))}
          </span>
        )}
      </span>
      <span className="rd-card-body">
        <small>{w.tags}</small>
        <strong>
          {w.title} <span aria-hidden="true">{w.external ? "↗" : "→"}</span>
        </strong>
        <em>{w.blurb}</em>
      </span>
    </>
  );
  return w.external ? (
    <a href={w.href} target="_blank" rel="noreferrer" className="rd-card rd-work-card">{inner}</a>
  ) : (
    <Link href={w.href} className="rd-card rd-work-card">{inner}</Link>
  );
}

function WorkSection() {
  return (
    <section className="rd-section" id="work">
      <div className="rd-wrap">
        <StageHead n="01" name="WORK" title={<>Things I&apos;ve designed</>} />
        <div className="rd-work-grid rd-has-perch">
          <Avatar
            pose="laptop"
            height={226}
            entrance="drop"
            bubbleSide="left"
            className="rd-perch"
            lines={["These are the ones I'm proudest of.", "Pick one, each has the full story inside."]}
          />
          {WORK.map((w) => <WorkCard key={w.title} w={w} />)}
        </div>

        <div className="rd-sub-row" id="side-projects">
          <h3 className="rd-sub">Side projects, for the joy of it</h3>
        </div>
        <div className="rd-work-grid">
          {PLAY.map((w) => <WorkCard key={w.title} w={w} />)}
        </div>
      </div>
    </section>
  );
}

function AboutSection() {
  return (
    <section className="rd-section" id="about">
      <div className="rd-wrap">
        <StageHead n="02" name="ABOUT" title="A little about me" />
        <div className="rd-about">
          <div className="rd-about-art">
            <Landscape seed={11} className="rd-about-scene" />
            <Avatar
              pose="proud"
              height={350}
              entrance="pop"
              bubbleSide="top"
              className="rd-about-avatar"
              loop
              lines={["Yep, that's me!", "Five years of untangling messy workflows.", "Powered by chai ☕"]}
            />
          </div>
          <div className="rd-about-copy">
            <p className="rd-lead">
              I design for the moment real stakeholders, real data and real edge cases show up.
            </p>
            <p>
              I&apos;ve built role-based dashboards for Honda and Mitsubishi FUSO, a national services
              portal for first-time digital users across India, and B2B commerce that handles bulk pricing,
              custom quotes and multi-stage manufacturing tracking.
            </p>
            <p>
              My process starts with listening: sitting with the people who&apos;ll use the thing,
              questioning assumptions and sketching the flow before anything gets pretty.
            </p>
            <p>
              Away from the screen you&apos;ll find me with chai, a sketchbook, or reorganising something
              that didn&apos;t need reorganising.
            </p>
            <dl className="rd-stats">
              <div><dt>5</dt><dd>years</dd></div>
              <div><dt>10+</dt><dd>products</dd></div>
              <div><dt>5</dt><dd>domains</dd></div>
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}

/** She walks down the timeline as you scroll, commenting on each stop. */
/** Journey as a road trip through a little landscape: a road runs across the
 *  whole section, with one station per company, from the first job (left) to
 *  today (right). Tap a station (or use the arrow keys) and its signboard goes
 *  up beside the road. */
const ROAD_W = 1000; // viewBox units across
const SCENE_H = 680; // the drawing's height; the scene stretches it to its CSS height (720px, 820px on phones)
const roadY = (x: number) => 530 + 42 * Math.sin((x / ROAD_W) * Math.PI * 2 * 1.05 + 0.5);
const ROAD_PATH = (() => {
  let d = `M-20 ${roadY(-20).toFixed(1)}`;
  for (let x = 0; x <= ROAD_W + 20; x += 10) d += ` L${x} ${roadY(x).toFixed(1)}`;
  return d;
})();
const STATION_X = [120, 375, 630, 870];
const LAMP_X = [248, 503, 752];
/** a spot on the road; heights are a share of the scene, so the scene can be taller on phones */
const at = (x: number, dy = 0): CSSProperties => ({ left: `${(x / ROAD_W) * 100}%`, top: `calc(${((roadY(x) / SCENE_H) * 100).toFixed(2)}% + ${dy}px)` });

function JourneySection() {
  const stations = [...JOURNEY].reverse(); // the first job first, today last
  const last = stations.length - 1;
  const [sel, setSel] = useState(last);
  const stopRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const sceneRef = useRef<HTMLDivElement>(null);
  const thisMonth = useThisMonth();
  // the other stations pulse a few times when the road first comes into view (until one is opened)
  const [seen, setSeen] = useState(false);
  const [touched, setTouched] = useState(false);
  useEffect(() => {
    const el = sceneRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setSeen(true);
          io.disconnect();
        }
      },
      { threshold: 0.4 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const choose = (i: number, focus = false) => {
    const next = Math.max(0, Math.min(last, i));
    setSel(next);
    setTouched(true);
    if (focus) stopRefs.current[next]?.focus();
  };
  const onKey = (e: ReactKeyboardEvent) => {
    // arrows move between the stations only; links on the board keep their own keys
    if ((e.target as HTMLElement).getAttribute("role") !== "tab") return;
    if (e.key === "ArrowRight" || e.key === "ArrowDown") {
      e.preventDefault();
      choose(sel + 1, true);
    } else if (e.key === "ArrowLeft" || e.key === "ArrowUp") {
      e.preventDefault();
      choose(sel - 1, true);
    }
  };

  const j = stations[sel];
  const num = (i: number) => String(i + 1).padStart(2, "0");
  const boardAlign = sel === 0 ? "is-start" : sel === last ? "is-end" : "";
  return (
    <section className="rd-section rd-journey-road" id="journey">
      <div className="rd-wrap">
        <StageHead n="03" name="JOURNEY" title="My journey so far" />
        <p className="rd-stairs-hint">
          <span aria-hidden="true">🎮</span> Tap a station to stop there · <kbd>←</kbd> <kbd>→</kbd> keys work too
        </p>
      </div>

      <div
        ref={sceneRef}
        className={`rd-roadscene ${seen && !touched ? "is-seen" : ""}`}
        role="tablist"
        aria-label="Stations of my journey"
        onKeyDown={onKey}
      >
        {/* sky and drifting clouds */}
        <div className="rd-rs-clouds" aria-hidden="true">
          {[0, 1, 2, 3].map((k) => (
            <svg key={k} className={`rd-rs-cloud c${k}`} viewBox="-6 -14 200 96">
              {k === 0 && <CloudDefs p="rsc" />}
              <Cloud x={0} y={0} s={1} p="rsc" />
            </svg>
          ))}
        </div>

        {/* hills and trees behind the road */}
        <svg className="rd-rs-hills" viewBox="0 0 1600 600" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
          <Hills width={1600} p="rsh1" seed={6} top={330} amp={34} colors={["#B9E59A", "#9BD97A"]} trees={6} treeScale={0.42} />
          <Hills width={1600} p="rsh2" seed={17} top={390} amp={24} colors={["#9BD97A", "#7CC35C"]} trees={4} treeScale={0.6} />
          <rect x="0" y="420" width="1600" height="200" fill="#7CC35C" />
        </svg>

        {/* the road: it runs on past today, fading into what comes next */}
        <svg className="rd-rs-road" viewBox={`0 0 ${ROAD_W} ${SCENE_H}`} preserveAspectRatio="none" aria-hidden="true">
          <defs>
            <linearGradient id="rd-road-fade" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0.92" stopColor="#FFFFFF" />
              <stop offset="1" stopColor="#FFFFFF" stopOpacity="0" />
            </linearGradient>
            <mask id="rd-road-mask" maskUnits="userSpaceOnUse" x="-20" y="0" width={ROAD_W + 40} height={SCENE_H}>
              <rect x="-20" y="0" width={ROAD_W + 40} height={SCENE_H} fill="url(#rd-road-fade)" />
            </mask>
          </defs>
          <g mask="url(#rd-road-mask)">
            <path d={ROAD_PATH} className="rd-road-verge" vectorEffect="non-scaling-stroke" />
            <path d={ROAD_PATH} className="rd-road-curb" vectorEffect="non-scaling-stroke" />
            <path d={ROAD_PATH} className="rd-road-tarmac" vectorEffect="non-scaling-stroke" />
            <path d={ROAD_PATH} className="rd-road-line" vectorEffect="non-scaling-stroke" />
          </g>
        </svg>

        {/* street lamps between the stations */}
        {LAMP_X.map((x) => (
          <span key={x} className="rd-rs-lamp" style={at(x, -30)} aria-hidden="true" />
        ))}

        {/* a turn-off on the verge at the end of the road (below it, clear of her), to the self-initiated projects */}
        <a className="rd-rs-next" href="#side-projects" style={{ top: at(962, 132).top }}>
          Side quests <span aria-hidden="true">→</span>
        </a>

        {stations.map((st, i) => (
          <button
            key={st.org}
            type="button"
            role="tab"
            id={`rd-stop-${i}`}
            aria-selected={i === sel}
            aria-controls="rd-board"
            tabIndex={i === sel ? 0 : -1}
            ref={(el) => {
              stopRefs.current[i] = el;
            }}
            className={`rd-stop ${i === sel ? "is-sel" : ""} ${i === last ? "is-now" : ""}`}
            style={at(STATION_X[i])}
            title={`${st.org} · ${st.role} · ${yearRange(st.when)}`}
            aria-label={`Station ${num(i)}: ${st.org}, ${st.role}, ${yearRange(st.when)}`}
            onClick={() => choose(i)}
          >
            <span className="rd-stop-sign" aria-hidden="true">
              <span className="rd-stop-num">{num(i)}</span>
            </span>
            <span className="rd-stop-label" aria-hidden="true">
              <span className="rd-stop-year">{yearRange(st.when)}</span>
              <span className="rd-stop-org">{st.org.split(" ")[0]}</span>
            </span>
          </button>
        ))}

        {/* her, at today's station */}
        <span className="rd-road-her" style={at(STATION_X[last])} aria-hidden="true">
          <span className="rd-road-here">I&apos;m here now!</span>
          <LiveImg pose="stand" alt="" />
        </span>

        {/* the chosen station's signboard, up beside the road */}
        <div
          key={sel}
          id="rd-board"
          role="tabpanel"
          aria-labelledby={`rd-stop-${sel}`}
          className={`rd-board ${boardAlign}`}
          style={{
            left: `${(STATION_X[sel] / ROAD_W) * 100}%`,
            bottom: `calc(${(((SCENE_H - roadY(STATION_X[sel])) / SCENE_H) * 100).toFixed(2)}% + 134px)`,
          }}
        >
          <div className="rd-board-face">
            <span className={`rd-step-tag ${sel === last ? "is-now" : ""}`}>
              Station {num(sel)}
              {sel === last ? " · Now" : ""}
            </span>
            <small className="rd-board-meta">
              <span>{j.when} · {j.where}</span>
              {duration(j.when, thisMonth) && <span className="rd-board-dur">{duration(j.when, thisMonth)}</span>}
            </small>
            <strong>{j.org}</strong>
            <span className="rd-role">{j.role}</span>
            <ul className="rd-board-points">
              {j.points.map((pt) => (
                <li key={pt}>{pt}</li>
              ))}
            </ul>
            {j.links && (
              <div className="rd-board-links">
                {j.links.map((l) => (
                  <Link key={l.href} href={l.href} className="rd-board-link">
                    {l.label} <span aria-hidden="true">→</span>
                  </Link>
                ))}
              </div>
            )}
            <em className="rd-step-says">“{j.says}”</em>
          </div>
          <span className="rd-board-post l" aria-hidden="true" />
          <span className="rd-board-post r" aria-hidden="true" />
        </div>
      </div>
    </section>
  );
}

function CraftSection() {
  return (
    <section className="rd-section" id="craft">
      <div className="rd-wrap rd-craft">
        <div>
          <StageHead n="04" name="CRAFT" title="What I do" />
          <ul className="rd-tags">
            {SKILLS.map((s) => <li key={s}>{s}</li>)}
          </ul>
        </div>
        <div className="rd-tools-col">
          <div className="rd-head">
            <p className="rd-stage">&nbsp;</p>
            <h2>Tools I use</h2>
          </div>
          <ul className="rd-tags rd-tags-tools">
            {TOOLS.map((s) => (
              <li key={s}>
                <ToolLogo tool={s} />
                {s}
              </li>
            ))}
          </ul>
          <Avatar
            pose="sketch"
            height={250}
            entrance="hop"
            bubbleSide="left"
            className="rd-craft-avatar"
            loop
            lines={["Paper first, Figma second.", "Every good flow starts as a messy sketch.", "Okay, maybe a few messy sketches."]}
          />
        </div>
      </div>
    </section>
  );
}

/** The last screen: contact details over the landscape, with her jumping on the ground. */
function ContactOutro() {
  const [copied, setCopied] = useState(false);
  return (
    <footer className="rd-outro rd-contact" id="contact">
      <Landscape seed={21} className="rd-outro-scene" />
      <div className="rd-wrap rd-outro-copy">
        <StageHead n="05" name="CONTACT" title="Let's talk." />
        <p className="rd-lead">Got a messy workflow? I&apos;d love to untangle it.</p>
        <div className="rd-contact-cards">
          <a className="rd-card rd-contact-card" href={`mailto:${EMAIL}`}>
            <small>Email</small>
            <strong>{EMAIL}</strong>
          </a>
          <button
            type="button"
            className="rd-card rd-contact-card"
            onClick={() => {
              navigator.clipboard?.writeText(EMAIL).then(() => {
                setCopied(true);
                setTimeout(() => setCopied(false), 1800);
              });
            }}
          >
            <small>Quick</small>
            <strong>{copied ? "Copied! ✓" : "Copy email"}</strong>
          </button>
          <a className="rd-card rd-contact-card" href={LINKEDIN} target="_blank" rel="noreferrer">
            <small>LinkedIn</small>
            <strong>Say hi ↗</strong>
          </a>
          <a className="rd-card rd-contact-card" href={RESUME} target="_blank" rel="noreferrer">
            <small>Résumé</small>
            <strong>Download PDF ↗</strong>
          </a>
        </div>
      </div>
      <Avatar
        pose="jump"
        height={420}
        entrance="hop"
        bubbleSide="left"
        className="rd-outro-avatar"
        lines={["Let's build something people enjoy!", "My inbox is always open ✉️"]}
      />
      <p className="rd-foot">© 2026 Neha Sharma · Gurugram, India</p>
    </footer>
  );
}

/* ------------------------------------------------------------------ page */

export default function ReadMode() {
  // case studies opened from here lead back here
  useEffect(() => rememberPortfolioMode("read"), []);
  const [toast, setToast] = useState<string | null>(null);

  // easter egg: type "hire"
  useEffect(() => {
    let buffer = "";
    const onKey = (e: KeyboardEvent) => {
      buffer = (buffer + e.key.toLowerCase()).slice(-6);
      if (buffer.endsWith("hire")) {
        setToast(`✦ Excellent instinct. ${EMAIL} is waiting.`);
        buffer = "";
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, []);
  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(null), 3500);
    return () => clearTimeout(t);
  }, [toast]);

  return (
    <div className="rd">
      <Nav />
      <main>
        <Hero />
        <WorkSection />
        <AboutSection />
        <JourneySection />
        <CraftSection />
      </main>
      <ContactOutro />
      {toast && <div className="rd-toast" role="status">{toast}</div>}
    </div>
  );
}
