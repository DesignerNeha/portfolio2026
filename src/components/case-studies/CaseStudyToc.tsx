"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";

/**
 * Section tabs for a case study: a list down the left side on wide screens,
 * a sticky tab bar under the top bar on phones and tablets.
 *
 * It reads the page itself: every top-level <section> in the case study's
 * <main> that has a heading becomes a tab (the hero becomes "Overview").
 * Clicking a tab scrolls to its section; scrolling the page moves the
 * highlight to the section you are reading.
 */

type Item = { id: string; label: string };

const READ_LINE = 0.32; // a section is "current" once its top passes 32% of the screen
const TOC_W = 220;
const TOC_GAP = 48;
const WIDE = "(min-width: 1200px)"; // matches the stylesheet

/**
 * Short, recognisable tab names for headings that are full sentences
 * (keyed by the heading text, lower case, without its "Decision N:" prefix).
 */
const SHORT_NAMES: Record<string, string> = {
  // Osprey
  "stop retyping what the system already knows": "Auto-fill from FALCON",
  "give cft numbers their own home": "CFT number module",
  "one field fix, seven roles, only the tools each role needs": "Role-based screens",
  "find any field fix from any page": "Global search",
  "dashboards that match each role": "Role dashboards",
  "designed for older eyes": "Readable for older eyes",
  "keep it fast": "Fast-loading screens",
  "giving osprey a face": "Logo and identity",
  // Honda PDI
  "turn one crowded page into three guided parts": "Three-part checklist",
  "keep it simple, because everyone is new to it": "Simple for first-timers",
  "show the designs to the people who will use them": "Testing with dealers",
  "let the supervisor hand out the work": "Supervisor assigns work",
  "design for the whole journey, including repairs": "Repair loop",
  "give hmsi control of the checklist": "Checklist admin",
  "make it feel like part of my honda": "My Honda look and feel",
  // Digital Seva
  "bright colours and larger text for outdoor readability": "Outdoor readability",
  "one home for every service": "One home for services",
  "a short, safe path to pay a bill": "Bill payment flow",
  // NONA Lifestyle
  "a size by quantity grid, not one size at a time": "Size × quantity grid",
  "cart summary that does the math": "Smart cart summary",
  "onboarding tailored for three distinct roles": "Role-based onboarding",
  "a request for quotation for custom orders": "Custom order quotes",
  "one responsive design for desktop and mobile": "Responsive design",
  "business dashboard and admin panel": "Dashboard and admin",
};

function labelFor(section: HTMLElement, i: number): string {
  const h2 = section.querySelector("h2");
  if (!h2) return i === 0 ? "Introduction" : "";
  const text = (h2.textContent || "").replace(/\s+/g, " ").replace(/^\d+\s*/, "").trim();
  const decision = text.match(/^decision\s*\d+\s*[:.–-]\s*(.+)$/i);
  const [head, ...rest] = text.split(":");
  const key = (decision ? decision[1] : head).trim().toLowerCase();
  if (SHORT_NAMES[key]) return SHORT_NAMES[key];
  if (decision) {
    // never just "Decision 3": fall back to the first words of what it decided
    const words = decision[1].replace(/[.,;]+$/, "").split(" ");
    return words.length > 4 ? `${words.slice(0, 4).join(" ")}…` : words.join(" ");
  }
  // "Who's who: three roles" → "Who's who"
  return head.trim().length >= 3 && rest.length ? head.trim() : text;
}

export default function CaseStudyToc() {
  const pathname = usePathname();
  const [items, setItems] = useState<Item[]>([]);
  const [active, setActive] = useState(0);
  const sections = useRef<HTMLElement[]>([]);
  const navRef = useRef<HTMLElement>(null);
  const lockUntil = useRef(0);
  /** the section a click is taking us to, re-aimed if images load on the way */
  const pending = useRef<{ i: number; tries: number } | null>(null);

  // find the sections once the case study has rendered
  useEffect(() => {
    let root: HTMLElement | null = null;
    const raf = requestAnimationFrame(() => {
      root = document.querySelector<HTMLElement>(".cs-skin");
      const main = root?.querySelector("main");
      if (!root || !main) {
        setItems([]);
        return;
      }
      const found = Array.from(main.querySelectorAll<HTMLElement>("section")).filter(
        (s) => !s.parentElement?.closest("section") && (s.querySelector("h2") || s.querySelector("h1"))
      );
      const list: Item[] = [];
      const kept: HTMLElement[] = [];
      found.forEach((s, i) => {
        const label = labelFor(s, i);
        if (!label) return;
        if (!s.id) s.id = `cs-part-${i + 1}`;
        list.push({ id: s.id, label });
        kept.push(s);
      });
      sections.current = kept;
      root.style.setProperty("--cs-mw", getComputedStyle(main).maxWidth);
      root.classList.toggle("cs-has-toc", list.length > 1);
      setItems(list.length > 1 ? list : []);
      setActive(0);
    });
    return () => {
      cancelAnimationFrame(raf);
      root?.classList.remove("cs-has-toc");
    };
  }, [pathname]);

  // wide screens: keep the list beside the content column, wherever it sits.
  // narrow screens: the tab bar sits right under the page's own top bar.
  const place = useCallback(() => {
    const nav = navRef.current;
    const root = document.querySelector<HTMLElement>(".cs-has-toc");
    const main = root?.querySelector<HTMLElement>("main");
    if (!nav || !root || !main) return;
    if (window.matchMedia(WIDE).matches) {
      const r = main.getBoundingClientRect();
      const pad = parseFloat(getComputedStyle(main).paddingLeft) || 0;
      nav.style.left = `${Math.max(16, r.left + pad - TOC_W - TOC_GAP)}px`;
    } else {
      nav.style.left = "";
      const top = Array.from(root.querySelectorAll<HTMLElement>("nav")).find(
        (n) => n !== nav && getComputedStyle(n).position === "fixed" && n.getBoundingClientRect().top < 4
      );
      const h = `${Math.round(top ? top.getBoundingClientRect().bottom : 56)}px`;
      // the tab bar lives outside the case study wrapper, so it needs its own copy
      root.style.setProperty("--cs-nav-h", h);
      nav.style.setProperty("--cs-nav-h", h);
    }
  }, []);

  // the highlight follows the section being read
  useEffect(() => {
    if (!items.length) return;
    let raf = 0;
    const update = () => {
      raf = 0;
      place(); // the top bar can change height once fonts load
      if (performance.now() < lockUntil.current) return;
      const line = window.innerHeight * READ_LINE;
      let idx = 0;
      sections.current.forEach((s, i) => {
        if (s.getBoundingClientRect().top <= line) idx = i;
      });
      const atEnd = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 4;
      setActive(atEnd ? sections.current.length - 1 : idx);
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    const onResize = () => {
      place();
      onScroll();
    };
    const unlock = () => {
      const p = pending.current;
      const s = p && sections.current[p.i];
      if (p && s) {
        // images that loaded during the glide may have pushed the section down
        const want = parseFloat(getComputedStyle(s).scrollMarginTop) || 0;
        const off = s.getBoundingClientRect().top - want;
        const atEnd = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 4;
        if (Math.abs(off) > 6 && !(off > 0 && atEnd) && p.tries < 3) {
          p.tries += 1;
          s.scrollIntoView({ behavior: "smooth", block: "start" });
          return;
        }
      }
      pending.current = null;
      lockUntil.current = 0;
      onScroll();
    };
    place();
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize);
    window.addEventListener("scrollend", unlock);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
      window.removeEventListener("scrollend", unlock);
    };
  }, [items, place]);

  // keep the current tab in view: sideways in the tab bar, or down the list
  useEffect(() => {
    const nav = navRef.current;
    const el = nav?.querySelector<HTMLElement>(`[data-toc-index="${active}"]`);
    if (!nav || !el) return;
    if (nav.scrollWidth > nav.clientWidth + 1) {
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      nav.scrollTo({ left: el.offsetLeft - (nav.clientWidth - el.offsetWidth) / 2, behavior: reduce ? "auto" : "smooth" });
      return;
    }
    if (el.offsetTop < nav.scrollTop) nav.scrollTop = el.offsetTop - 8;
    else if (el.offsetTop + el.offsetHeight > nav.scrollTop + nav.clientHeight)
      nav.scrollTop = el.offsetTop + el.offsetHeight - nav.clientHeight + 8;
  }, [active]);

  const go = (e: React.MouseEvent, i: number) => {
    e.preventDefault();
    const s = sections.current[i];
    if (!s) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    // hold the highlight on the clicked tab while the page glides there
    lockUntil.current = e.timeStamp + 4000; // released early when the scroll ends
    pending.current = { i, tries: 0 };
    setActive(i);
    s.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
  };

  if (!items.length) return null;
  return (
    <nav ref={navRef} className="cs-toc" aria-label="Sections of this case study">
      <ol>
        {items.map((it, i) => (
          <li key={it.id}>
            <a
              href={`#${it.id}`}
              data-toc-index={i}
              aria-current={i === active ? "location" : undefined}
              className={i === active ? "is-active" : undefined}
              onClick={(e) => go(e, i)}
            >
              {it.label}
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}
