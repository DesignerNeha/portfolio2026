"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState, type ReactNode } from "react";
import Avatar, { AVATAR_DIR, Bubble, POSES, WalkCycle } from "./Avatar";
import { Landscape } from "../pixel/Scenes";
import { rememberPortfolioMode } from "../case-studies/PortfolioLink";
import { IdeaBlock, IdeaCounter, useIdeaCount, TOTAL_IDEAS } from "../pixel/Ideas";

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
    blurb: "Five connected apps and global dashboards with real-time data across regions, on one design system.",
    tags: "Automotive PDI · Field app · 2024–25",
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

const JOURNEY = [
  {
    when: "03/2025 – now",
    where: "Gurugram",
    org: "Cubastion Consulting",
    role: "Senior UI/UX Designer",
    text: "Mitsubishi FUSO's Field Fix Portal (Osprey) and HAWK NXT, a warranty audit system; chatbot flows for an HR admin portal; and five connected Honda dealer and mobility apps, including PDI Automation in My Honda.",
    says: "Now: Honda, FUSO and a lot of RBAC!",
  },
  {
    when: "07/2024 – 03/2025",
    where: "Delhi",
    org: "CSC E-Governance",
    role: "UI/UX Designer",
    text: "Designed the screens for the Digital Seva Portal, a live national services portal for rural, first-time digital users. IIT Delhi's design team tested them in day, night and sunlight.",
    says: "Designing for first-time users. So humbling.",
  },
  {
    when: "08/2022 – 06/2024",
    where: "Jaipur",
    org: "Softworld India",
    role: "UI/UX Designer",
    text: "NONA Lifestyle: the B2B portal, admin panel and responsive screens for bulk ordering, with MOQ and tiered pricing, RFQ and order milestone tracking.",
    says: "Jaipur days: commerce at scale!",
  },
  {
    when: "02/2022 – 06/2022",
    where: "Jaipur",
    org: "Softrow IT Solutions",
    role: "UI/UX Design Intern",
    text: "WowTalent, a short-video platform: uploading, interactions and content discovery.",
    says: "2022: where it all started.",
  },
];

const SKILLS = [
  "User research", "User flows", "Information architecture", "Journey mapping", "Wireframing",
  "Prototyping", "Interaction design", "Design systems", "Usability testing", "Accessibility",
  "UX strategy", "Storyboarding",
];
const TOOLS = ["Figma", "FigJam", "Figma Make", "Miro", "Adobe XD", "Google Stitch", "Claude Design", "HTML & CSS"];

/* ------------------------------------------------------------- sections */

/** "STAGE 01 · WORK" label + heading, with a hidden idea block beside it. */
function StageHead({ n, name, title, idea }: { n: string; name: string; title: ReactNode; idea?: string }) {
  return (
    <div className="rd-head">
      <p className="rd-stage">STAGE {n} · {name}</p>
      <h2>{title}</h2>
      {idea && <IdeaBlock id={idea} className="rd-head-idea" />}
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
      <IdeaCounter className="rd-counter" />
      <Link href="/town" className="rd-btn rd-btn-sm">Town mode</Link>
    </header>
  );
}

function Hero() {
  return (
    <section className="rd-hero" id="top">
      <Landscape seed={4} className="rd-hero-scene" clouds="side" />
      <IdeaBlock id="read-hero-1" className="rd-hero-idea rd-hero-idea-1" />
      <IdeaBlock id="read-hero-2" className="rd-hero-idea rd-hero-idea-2" />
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
          pose="wave"
          height={380}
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
            height={210}
            entrance="drop"
            bubbleSide="left"
            className="rd-perch"
            lines={["These are the ones I'm proudest of.", "Pick one, each has the full story inside."]}
          />
          {WORK.map((w) => <WorkCard key={w.title} w={w} />)}
        </div>

        <div className="rd-sub-row">
          <h3 className="rd-sub">Side projects, for the joy of it</h3>
          <IdeaBlock id="read-side" className="rd-head-idea" />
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
        <StageHead n="02" name="ABOUT" title="A little about me" idea="read-about" />
        <div className="rd-about">
          <div className="rd-about-art">
            <Landscape seed={11} className="rd-about-scene" />
            <Avatar
              pose="proud"
              height={300}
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
function JourneySection() {
  const railRef = useRef<HTMLDivElement>(null);
  const walkerRef = useRef<HTMLDivElement>(null);
  const [stop, setStop] = useState(0);
  const [inView, setInView] = useState(false);
  const [facing, setFacing] = useState<"down" | "up">("down");

  useEffect(() => {
    const rail = railRef.current;
    const walker = walkerRef.current;
    if (!rail || !walker) return;
    let raf = 0;
    let lastY = window.scrollY;
    let idle: ReturnType<typeof setTimeout> | undefined;
    const update = () => {
      raf = 0;
      const r = rail.getBoundingClientRect();
      const vh = window.innerHeight;
      // progress: her head follows the middle of the screen along the rail
      const p = Math.min(1, Math.max(0, (vh * 0.45 - r.top) / Math.max(1, r.height - walker.offsetHeight)));
      const y = p * (r.height - walker.offsetHeight);
      walker.style.transform = `translateY(${y}px)`;
      const items = rail.querySelectorAll<HTMLElement>(".rd-stop");
      let best = 0;
      items.forEach((el, i) => {
        if (el.getBoundingClientRect().top < vh * 0.6) best = i;
      });
      setStop(best);
      setInView(r.bottom > 0 && r.top < vh);
      const dy = window.scrollY - lastY;
      if (dy !== 0) {
        setFacing(dy > 0 ? "down" : "up");
        walker.classList.add("is-walking");
        clearTimeout(idle);
        idle = setTimeout(() => walker.classList.remove("is-walking"), 180);
      }
      lastY = window.scrollY;
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    raf = requestAnimationFrame(update);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(raf);
      clearTimeout(idle);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  const { w, h } = POSES.walk;
  return (
    <section className="rd-section" id="journey">
      <div className="rd-wrap">
        <StageHead n="03" name="JOURNEY" title="My journey so far" idea="read-journey" />
        <div className="rd-journey" ref={railRef}>
          <div className="rd-rail" aria-hidden="true" />
          <div className={`rd-walker face-${facing}`} ref={walkerRef} aria-hidden="true">
            <Bubble text={JOURNEY[stop].says} side="right" on={inView} />
            <Image src={`${AVATAR_DIR}/walk.webp`} alt="" width={w} height={h} sizes="90px" className="rd-walker-img" />
            <WalkCycle className="walk-play" />
          </div>
          <ol className="rd-stops">
            {JOURNEY.map((j, i) => (
              <li key={j.org} className={`rd-stop ${i === stop ? "is-here" : ""}`}>
                <span className="rd-stop-dot" aria-hidden="true" />
                <div className="rd-card rd-stop-card">
                  <small>{j.when} · {j.where}</small>
                  <strong>{j.org}</strong>
                  <span className="rd-role">{j.role}</span>
                  <p>{j.text}</p>
                </div>
              </li>
            ))}
          </ol>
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
            {TOOLS.map((s) => <li key={s}>{s}</li>)}
          </ul>
          <Avatar
            pose="sketch"
            height={200}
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

function ContactSection() {
  const [copied, setCopied] = useState(false);
  return (
    <section className="rd-section rd-contact" id="contact">
      <div className="rd-wrap rd-contact-inner">
        <div>
          <StageHead n="05" name="CONTACT" title="Let's talk." idea="read-contact" />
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
          height={300}
          entrance="hop"
          bubbleSide="left"
          className="rd-contact-avatar"
          lines={["Let's build something people enjoy!", "My inbox is always open ✉️"]}
        />
      </div>
    </section>
  );
}

function OutroScore() {
  const n = useIdeaCount();
  return (
    <p className="rd-outro-score">
      {n >= TOTAL_IDEAS
        ? "You lit every idea. Impressive. Let's work together!"
        : `You've lit ${n} of ${TOTAL_IDEAS} ideas. The rest are hiding in my town.`}
    </p>
  );
}

function Outro() {
  return (
    <footer className="rd-outro">
      <Landscape seed={21} className="rd-outro-scene" />
      <div className="rd-wrap rd-outro-copy">
        <p className="rd-stage">STAGE CLEAR</p>
        <h2>Thanks for playing!</h2>
        <OutroScore />
        <Link href="/town" className="rd-btn">Walk through my town →</Link>
      </div>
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
        <ContactSection />
      </main>
      <Outro />
      {toast && <div className="rd-toast" role="status">{toast}</div>}
    </div>
  );
}
