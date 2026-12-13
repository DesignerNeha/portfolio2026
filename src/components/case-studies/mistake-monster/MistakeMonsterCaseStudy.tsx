"use client";

import React, { useState, useEffect, useRef, useCallback, useSyncExternalStore } from "react";
import Link from "next/link";
import Image from "next/image";
import { Poppins } from "next/font/google";
import { motion, useReducedMotion } from "framer-motion";
import { Sun, Moon, ChevronLeft, ChevronRight } from "lucide-react";
import ImageSlot from "../osprey/ImageSlot";
import {
  mistakeMonsterImages,
  mistakeMonsterGallery,
} from "./mistake-monster-images";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
  variable: "--font-poppins",
});

interface MistakeMonsterCaseStudyProps {
  prevCaseName?: string;
  prevCaseUrl?: string;
  nextCaseName?: string;
  nextCaseUrl?: string;
}

const subscribeTheme = (callback: () => void) => {
  if (typeof document === "undefined") return () => {};
  const observer = new MutationObserver(callback);
  observer.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ["data-theme"],
  });
  return () => observer.disconnect();
};

const getThemeSnapshot = (): "light" | "dark" => {
  if (typeof document === "undefined") return "dark";
  return document.documentElement.getAttribute("data-theme") === "light"
    ? "light"
    : "dark";
};

const getThemeServerSnapshot = (): "light" | "dark" => "dark";

const heroSpecs = [
  {
    label: "Role",
    value: "Idea, UX and UI design, every design decision",
  },
  {
    label: "Built with",
    value: "Claude built the playable prototype from my direction",
  },
  {
    label: "Platform",
    value: "Mobile app concept (HTML prototype)",
  },
  {
    label: "Status",
    value: "Concept, not tested with children",
  },
  {
    label: "Year",
    value: "2026",
  },
];

const designDecisions = [
  {
    num: "01",
    decision: "Its own look, not a copy of another app.",
    reason:
      "Cream paper with a dot pattern, a violet main colour, soft pill buttons, borderless cards, tilted word tags. I rejected an early restyle that looked too close to a well-known learning app.",
  },
  {
    num: "02",
    decision: "The main action comes first.",
    reason: "\"Up next\" sits on top of Mo's House, above the rooms.",
  },
  {
    num: "03",
    decision: "Kind feedback.",
    reason:
      "Wrong answers get a soft peach card and a hint. No red, no fail screen. Mo's sad and frustrated faces are only ever his own feelings, never a reaction to the child.",
  },
  {
    num: "04",
    decision: "Plain, kind answer buttons.",
    reason: "\"You're right!\" and \"You're wrong!\", spoken to Mo.",
  },
  {
    num: "05",
    decision: "A grown-up makes the account.",
    reason:
      "Sign-in, a consent screen, then a child profile with only a nickname, an age and a badge. No surname, no photo, no free text.",
  },
  {
    num: "06",
    decision: "A gate for the grown-up area.",
    reason: "A hold-to-open circle keeps little fingers out.",
  },
  {
    num: "07",
    decision: "Gentle sound.",
    reason:
      "Soft background music, one short celebration jingle, and an optional voice for Mo, all with switches in the grown-up area.",
  },
];

const grownUpSteps = [
  {
    step: "Entry",
    title: "Welcome & hold-to-open gate",
    detail:
      "Children land in a playful space, while grown-ups press and hold a circle gate to enter setup and controls.",
  },
  {
    step: "1",
    title: "Grown-up",
    detail:
      "Continue with Google, or email or phone with a 6-digit code.",
  },
  {
    step: "2",
    title: "Consent",
    detail:
      "What the app keeps: a nickname, an age, which missions were played. What it never does: ads, tracking, selling or sharing data, chat or photos.",
  },
  {
    step: "3",
    title: "Child",
    detail: "Nickname and age 4 to 12. No surname, no photo, no free text.",
  },
  {
    step: "4",
    title: "Badge",
    detail: "Six animal badges for the child to pick as their own.",
  },
];

const honestNotes = [
  {
    label: "Testing status",
    text: "A concept, not tested with children or parents.",
  },
  {
    label: "Character art",
    text: "Mo is original vector art redrawn from an AI-generated reference.",
  },
  {
    label: "Learning content",
    text: "Word and history questions are sample text needing a teacher's review.",
  },
  {
    label: "Prototype data",
    text: "Sign-in screens are a mock, nothing is sent anywhere, and everything stays on the device.",
  },
  {
    label: "Compliance",
    text: "I am a designer, not a lawyer.",
  },
  {
    label: "Ownership & build",
    text: "I made the decisions and Claude built the playable prototype from my direction.",
  },
];

const whatsNextItems = [
  "Play it with real children and parents and fix what confuses them.",
  "Teacher review of the word and history content.",
  "A real voice for Mo and commissioned music and jingle.",
  "Check the name and get a legal review of the sign-up and consent flow.",
];

export function MistakeMonsterCaseStudy({
  prevCaseName = "BlinkPlay - A short form drama platform",
  prevCaseUrl = "blinkplay",
  nextCaseName = "KOVA AI Tool & Agent Platform",
  nextCaseUrl = "kova",
}: MistakeMonsterCaseStudyProps) {
  const [scrollProgress, setScrollProgress] = useState(0);
  const [activeSlide, setActiveSlide] = useState(0);
  const theme = useSyncExternalStore(
    subscribeTheme,
    getThemeSnapshot,
    getThemeServerSnapshot
  );
  const prefersReducedMotion = useReducedMotion();
  const galleryTrackRef = useRef<HTMLDivElement>(null);

  const toggleTheme = () => {
    const next = theme === "light" ? "dark" : "light";
    document.documentElement.setAttribute("data-theme", next);
    localStorage.setItem("theme", next);
  };

  // Scroll to top on mount
  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
  }, []);

  // Scroll listener for reading progress and reveal elements
  useEffect(() => {
    const handleScroll = () => {
      const st = window.scrollY;
      const dh = document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(dh > 0 ? (st / dh) * 100 : 0);

      const reveals = document.querySelectorAll(".reveal:not(.in)");
      reveals.forEach((el) => {
        const r = el.getBoundingClientRect();
        if (r.top < window.innerHeight * 0.95 && r.bottom > 0) {
          el.classList.add("in");
        }
      });
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    const t1 = setTimeout(handleScroll, 60);
    const t2 = setTimeout(handleScroll, 220);

    return () => {
      window.removeEventListener("scroll", handleScroll);
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, []);

  // IntersectionObserver fallback for reveal elements
  useEffect(() => {
    const reveals = document.querySelectorAll(".reveal");
    if (typeof window !== "undefined" && "IntersectionObserver" in window) {
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("in");
              observer.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.05, rootMargin: "0px 0px 120px 0px" }
      );
      reveals.forEach((el) => observer.observe(el));
      return () => observer.disconnect();
    } else {
      reveals.forEach((el) => el.classList.add("in"));
    }
  }, []);

  const scrollToSlide = useCallback(
    (index: number) => {
      const clamped = Math.max(
        0,
        Math.min(mistakeMonsterGallery.length - 1, index)
      );
      setActiveSlide(clamped);
      const track = galleryTrackRef.current;
      if (!track) return;
      const slideEl = track.children[clamped] as HTMLElement | undefined;
      if (slideEl) {
        track.scrollTo({
          left: slideEl.offsetLeft,
          behavior: prefersReducedMotion ? "auto" : "smooth",
        });
      }
    },
    [prefersReducedMotion]
  );

  const handleGalleryScroll = () => {
    const track = galleryTrackRef.current;
    if (!track) return;
    const width = track.clientWidth;
    if (width <= 0) return;
    const idx = Math.round(track.scrollLeft / width);
    if (idx !== activeSlide && idx >= 0 && idx < mistakeMonsterGallery.length) {
      setActiveSlide(idx);
    }
  };

  const handleGalleryKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      scrollToSlide(activeSlide - 1);
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      scrollToSlide(activeSlide + 1);
    }
  };

  return (
    <div
      className={`${poppins.variable} font-sans min-h-screen bg-[var(--background)] text-[var(--foreground)] selection:bg-[#BF4B0A] selection:text-white transition-colors duration-200 pb-28 sm:pb-20 antialiased`}
      style={{
        fontFamily: "var(--font-poppins), 'Poppins', sans-serif",
      }}
    >
      {/* Scroll Progress Bar */}
      <div
        className="fixed top-0 left-0 h-[3px] bg-[var(--color-primary)] z-[1001] transition-all duration-150"
        style={{ width: `${scrollProgress}%` }}
        role="progressbar"
        aria-valuenow={Math.round(scrollProgress)}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-label="Reading progress"
      />

      {/* Top Header Navigation */}
      <nav
        aria-label="Main Case Study Navigation"
        className="fixed top-0 left-0 right-0 z-[1000] flex justify-between items-center px-4 sm:px-8 md:px-12 py-3.5 md:py-4 transition-colors duration-200"
        style={{
          backgroundColor: "var(--nav-bg)",
          backdropFilter: "blur(16px)",
          WebkitBackdropFilter: "blur(16px)",
          borderBottom: "1px solid var(--nav-border)",
        }}
      >
        <Link
          href="/"
          className="text-[0.88rem] sm:text-[0.92rem] font-semibold text-[var(--color-primary)] inline-flex items-center gap-2 hover:opacity-80 transition-opacity focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-primary)] rounded-md px-1"
        >
          ← <span className="hidden sm:inline">Back to portfolio</span>
          <span className="sm:hidden">Portfolio</span>
        </Link>

        <div className="flex items-center gap-3 sm:gap-6">
          <span className="hidden sm:inline text-[0.92rem] font-medium text-[var(--text-muted)]">
            Self Learning{" "}
            <span className="text-[var(--color-primary)] font-bold">02/02</span>
          </span>
          <button
            type="button"
            onClick={toggleTheme}
            className="p-2 rounded-full text-[var(--foreground)] hover:bg-[var(--card-bg)] border border-transparent hover:border-[var(--border)] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-primary)]"
            aria-label={
              theme === "light" ? "Switch to dark theme" : "Switch to light theme"
            }
          >
            {theme === "light" ? (
              <Moon className="w-5 h-5" />
            ) : (
              <Sun className="w-5 h-5" />
            )}
          </button>
        </div>

        <div className="hidden md:flex items-center gap-5">
          {prevCaseUrl && (
            <Link
              href={`/case-studies/${prevCaseUrl}`}
              className="text-[0.88rem] font-medium text-[var(--text-muted)] hover:text-[var(--color-primary)] inline-flex items-center gap-1.5 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-primary)] rounded-md px-1"
            >
              ← Previous Project
            </Link>
          )}
          {nextCaseUrl && (
            <Link
              href={`/case-studies/${nextCaseUrl}`}
              className="text-[0.88rem] font-medium text-[var(--color-primary)] hover:opacity-80 inline-flex items-center gap-1.5 transition-opacity focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-primary)] rounded-md px-1"
            >
              Next Project →
            </Link>
          )}
        </div>
      </nav>

      {/* Floating Mobile Bottom Navigation Dock */}
      <div className="fixed bottom-3 sm:bottom-4 left-0 right-0 z-[1000] px-3 sm:px-6 md:hidden pointer-events-none">
        <nav
          aria-label="Case Study Mobile Navigation"
          className="pointer-events-auto max-w-[400px] mx-auto rounded-full p-1.5 flex items-center justify-around shadow-[0_16px_40px_rgba(0,0,0,0.35)] border border-[var(--border)] bg-[var(--spec-bg)]/95 backdrop-blur-xl"
        >
          {prevCaseUrl ? (
            <Link
              href={`/case-studies/${prevCaseUrl}`}
              className="text-[0.78rem] font-medium text-[var(--text-muted)] px-3 py-2 rounded-full hover:bg-[var(--card-bg)] focus-visible:outline-2 focus-visible:outline-[var(--color-primary)]"
            >
              ← Prev
            </Link>
          ) : (
            <span className="text-[0.78rem] text-[var(--text-muted)] px-3 py-2">
              Prev
            </span>
          )}

          <span className="text-[0.75rem] font-bold text-[var(--color-primary)] px-2 font-mono">
            02/02
          </span>

          {nextCaseUrl ? (
            <Link
              href={`/case-studies/${nextCaseUrl}`}
              className="text-[0.78rem] font-medium text-[var(--color-primary)] px-3 py-2 rounded-full hover:bg-[var(--card-bg)] focus-visible:outline-2 focus-visible:outline-[var(--color-primary)]"
            >
              Next →
            </Link>
          ) : (
            <span className="text-[0.78rem] text-[var(--text-muted)] px-3 py-2">
              Next
            </span>
          )}
        </nav>
      </div>

      {/* Main Content */}
      <main className="w-full max-w-[1100px] mx-auto px-4 sm:px-6 md:px-8 pt-24 sm:pt-28 flex flex-col gap-20 sm:gap-28">
        {/* =========================================================
            HERO SECTION
           ========================================================= */}
        <motion.header
          initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: prefersReducedMotion ? 0 : 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col gap-6 text-left pt-2 sm:pt-4"
        >
          {/* Tags + Early Honest Concept Callout */}
          <div className="flex flex-wrap items-center gap-2">
            {["Kids Learning", "Concept", "Mobile UX", "2026"].map((tag) => (
              <span
                key={tag}
                className="text-[0.74rem] font-mono uppercase tracking-wider px-3 py-1 rounded-full bg-[var(--spec-bg)] border border-[var(--border)] text-[var(--text-muted-dark)]"
              >
                {tag}
              </span>
            ))}
            <span className="text-[0.74rem] font-mono uppercase tracking-wider px-3 py-1 rounded-full bg-[rgba(191,75,10,0.12)] border border-[rgba(191,75,10,0.35)] text-[var(--color-primary)] font-semibold">
              Concept · not tested with children
            </span>
          </div>

          {/* Title, Tagline & One-Line Summary */}
          <div className="flex flex-col gap-3">
            <p className="text-[1.05rem] sm:text-[1.18rem] font-semibold tracking-wide text-[var(--color-primary)]">
              Catch the mistake.
            </p>
            <h1 className="text-[2.5rem] sm:text-[3.5rem] md:text-[4.2rem] font-bold tracking-tight text-[var(--foreground)] leading-[1.08]">
              Mistake Monster
            </h1>
            <p className="text-[1.1rem] sm:text-[1.28rem] text-[var(--text-muted-dark)] leading-relaxed max-w-4xl font-normal">
              A kids&apos; learning app concept where the child checks the monster&apos;s work, instead of being tested.
            </p>
          </div>

          {/* Spec Row */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 p-4 sm:p-5 rounded-xl bg-[var(--spec-bg)] border border-[var(--border)] text-[0.84rem]">
            {heroSpecs.map((spec) => (
              <div key={spec.label} className="flex flex-col gap-1">
                <span className="text-[0.7rem] font-mono uppercase tracking-wider text-[var(--text-muted)] font-semibold">
                  {spec.label}
                </span>
                <span className="text-[var(--foreground)] font-medium leading-snug">
                  {spec.value}
                </span>
              </div>
            ))}
          </div>

          {/* Hero Visual: Mo (the purple monster) + Cover Image */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-5 items-stretch">
            <div className="md:col-span-5 rounded-2xl overflow-hidden border border-[var(--border)] bg-gradient-to-br from-[#1B1140] to-[#3A1F7A] p-6 flex flex-col items-center justify-between gap-4 shadow-xl">
              <div className="w-full flex items-center justify-between">
                <span className="text-[0.72rem] font-mono uppercase tracking-wider text-white/80">
                  Meet Mo
                </span>
                <span className="text-[0.72rem] font-mono px-2.5 py-0.5 rounded-full bg-white/10 text-white/90">
                  Character
                </span>
              </div>
              <div className="w-full max-w-[300px] flex items-center justify-center my-auto">
                <Image
                  src={mistakeMonsterImages.heroCharacter}
                  alt="Mo, the silly purple Mistake Monster with big brown eyes, floppy ears, striped horns, and a school backpack"
                  width={2400}
                  height={2640}
                  className="w-full h-auto object-contain rounded-xl"
                  priority
                />
              </div>
              <p className="text-[0.84rem] text-white/85 text-center leading-snug">
                Mo, the silly purple monster who makes mistakes on purpose.
              </p>
            </div>

            <div className="md:col-span-7 rounded-2xl overflow-hidden border border-[var(--border)] bg-[var(--spec-bg)] shadow-xl flex flex-col">
              <div className="w-full flex-1 bg-[#16140F] flex items-center justify-center">
                <Image
                  src={mistakeMonsterImages.coverScreen}
                  alt="Mistake Monster app cover screen featuring Mo and the Catch the mistake tagline"
                  width={2400}
                  height={2400}
                  className="w-full h-auto block"
                  priority
                />
              </div>
              <p className="px-4 py-3 text-[0.85rem] text-[var(--text-muted)] border-t border-[var(--border)]">
                Cover screen: Catch the mistake. Concept, not tested with children.
              </p>
            </div>
          </div>
        </motion.header>

        {/* =========================================================
            01 THE IDEA
           ========================================================= */}
        <section id="section-01" className="reveal flex flex-col gap-6 text-left">
          <div className="flex items-center gap-3">
            <span className="text-[1.8rem] sm:text-[2.2rem] font-mono font-bold text-[var(--color-primary)]">
              01
            </span>
            <h2 className="text-[1.8rem] sm:text-[2.2rem] font-bold text-[var(--foreground)] tracking-tight">
              The idea
            </h2>
          </div>

          <p className="text-[1.05rem] sm:text-[1.12rem] text-[var(--text-muted-dark)] leading-relaxed max-w-4xl">
            Most learning apps test the child, and a wrong answer feels like failing. I flipped it. Mo, a silly purple monster, makes mistakes on purpose, such as &ldquo;There are 4 apples!&rdquo; when there are 3. The child&apos;s job is to catch him.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div className="p-6 sm:p-7 rounded-2xl bg-[var(--section-bg-alt)] border border-[var(--border)] flex flex-col gap-2.5">
              <h3 className="text-[1.15rem] font-bold text-[var(--foreground)]">
                The child feels clever
              </h3>
              <p className="text-[0.98rem] text-[var(--text-muted-dark)] leading-relaxed">
                They spot the mistake; sometimes Mo is right and saying so counts too, so a child learns to check, not just guess &ldquo;wrong&rdquo;.
              </p>
            </div>

            <div className="p-6 sm:p-7 rounded-2xl bg-[var(--section-bg-alt)] border border-[var(--border)] flex flex-col gap-2.5">
              <h3 className="text-[1.15rem] font-bold text-[var(--foreground)]">
                No fail state
              </h3>
              <p className="text-[0.98rem] text-[var(--text-muted-dark)] leading-relaxed">
                No red and no fail screen; a soft peach card shows the answer and Mo is kind about it.
              </p>
            </div>
          </div>

          <div className="flex flex-col gap-2.5 w-full max-w-[660px] mx-auto pt-2">
            <ImageSlot
              label="Kind feedback screens"
              aspectRatio="auto"
              src={mistakeMonsterImages.kindFeedbackScreens}
              alt="Kind feedback screens showing a soft peach Oops Mo had a mistake card and a violet Nice catch rule card without any red fail screen"
            />
            <p className="text-[0.9rem] text-[var(--text-muted)] leading-relaxed px-1 text-center">
              Kind feedback in action: a soft peach explanation card when a child misses, and a gentle celebration rule card when they catch Mo&apos;s mistake.
            </p>
          </div>
        </section>

        {/* =========================================================
            02 HOW IT PLAYS
           ========================================================= */}
        <section id="section-02" className="reveal flex flex-col gap-6 text-left">
          <div className="flex items-center gap-3">
            <span className="text-[1.8rem] sm:text-[2.2rem] font-mono font-bold text-[var(--color-primary)]">
              02
            </span>
            <h2 className="text-[1.8rem] sm:text-[2.2rem] font-bold text-[var(--foreground)] tracking-tight">
              How it plays
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {/* Room 1: Number Room */}
            <div className="p-6 rounded-2xl bg-[var(--section-bg-alt)] border border-[var(--border)] flex flex-col justify-between gap-4">
              <div className="flex flex-col gap-2">
                <span className="text-[0.72rem] font-mono uppercase tracking-wider text-[var(--color-primary)] font-semibold">
                  Room 01
                </span>
                <h3 className="text-[1.2rem] font-bold text-[var(--foreground)]">
                  Number Room
                </h3>
                <p className="text-[0.96rem] text-[var(--text-muted-dark)] leading-relaxed">
                  Count the apples, add, compare piles; does Mo&apos;s number match what you see?
                </p>
              </div>
            </div>

            {/* Room 2: Word Room */}
            <div className="p-6 rounded-2xl bg-[var(--section-bg-alt)] border border-[var(--border)] flex flex-col justify-between gap-4">
              <div className="flex flex-col gap-2">
                <span className="text-[0.72rem] font-mono uppercase tracking-wider text-[var(--color-primary)] font-semibold">
                  Room 02
                </span>
                <h3 className="text-[1.2rem] font-bold text-[var(--foreground)]">
                  Word Room
                </h3>
                <p className="text-[0.96rem] text-[var(--text-muted-dark)] leading-relaxed">
                  Mo reads a sentence; tap the wrong word, pick the fix, then read a short rule card (plurals, matching verbs, past tense, look-alike words).
                </p>
              </div>
              <span className="self-start text-[0.72rem] font-mono px-2.5 py-1 rounded-full bg-[var(--spec-bg)] border border-[var(--border)] text-[var(--text-muted)]">
                Sample content, needs teacher review
              </span>
            </div>

            {/* Room 3: Time Machine */}
            <div className="p-6 rounded-2xl bg-[var(--section-bg-alt)] border border-[var(--border)] flex flex-col justify-between gap-4">
              <div className="flex flex-col gap-2">
                <span className="text-[0.72rem] font-mono uppercase tracking-wider text-[var(--color-primary)] font-semibold">
                  Room 03
                </span>
                <h3 className="text-[1.2rem] font-bold text-[var(--foreground)]">
                  Time Machine
                </h3>
                <p className="text-[0.96rem] text-[var(--text-muted-dark)] leading-relaxed">
                  Mo lines up events from history; swap the cards until the order is right, then the years show.
                </p>
              </div>
              <span className="self-start text-[0.72rem] font-mono px-2.5 py-1 rounded-full bg-[var(--spec-bg)] border border-[var(--border)] text-[var(--text-muted)]">
                Sample content, needs teacher review
              </span>
            </div>
          </div>

          <div className="p-5 sm:p-6 rounded-2xl bg-[var(--spec-bg)] border border-[var(--border)] flex flex-col gap-1">
            <span className="text-[0.74rem] font-mono uppercase tracking-wider text-[var(--color-primary)] font-semibold">
              Progression
            </span>
            <p className="text-[1rem] text-[var(--foreground)] leading-relaxed">
              Missions: 3 per room, with 1 to 3 stars (3 stars means no misses); a star opens the next mission.
            </p>
          </div>

          <div className="flex flex-col gap-2.5 w-full max-w-[660px] mx-auto pt-2">
            <ImageSlot
              label="Play screens"
              aspectRatio="auto"
              src={mistakeMonsterImages.playScreens}
              alt="Mistake Monster play screens showing Mo asking Is my sentence right with You're right and You're wrong buttons, then tapping the wrong word"
            />
            <p className="text-[0.9rem] text-[var(--text-muted)] leading-relaxed px-1 text-center">
              Play flow: Mo reads his sentence aloud and the child decides &ldquo;You&apos;re right!&rdquo; or &ldquo;You&apos;re wrong!&rdquo;, then taps the mistake.
            </p>
          </div>
        </section>

        {/* =========================================================
            03 MO, THE CHARACTER
           ========================================================= */}
        <section id="section-03" className="reveal flex flex-col gap-6 text-left">
          <div className="flex items-center gap-3">
            <span className="text-[1.8rem] sm:text-[2.2rem] font-mono font-bold text-[var(--color-primary)]">
              03
            </span>
            <h2 className="text-[1.8rem] sm:text-[2.2rem] font-bold text-[var(--foreground)] tracking-tight">
              Mo, the character
            </h2>
          </div>

          <div className="flex flex-col gap-2.5 w-full max-w-[680px] mx-auto">
            <ImageSlot
              label="Mo's three character drafts"
              aspectRatio="auto"
              maxScrollHeight="900px"
              src={mistakeMonsterImages.moThreeDrafts}
              alt="Mo's three character drafts: draft 1 a generic monster, draft 2 pencil horns, and draft 3 silly and furry final Mo"
            />
            <p className="text-[0.92rem] text-[var(--text-muted)] leading-relaxed px-1 text-center">
              Three drafts: draft 1 a generic monster, draft 2 pencil horns, draft 3 silly and furry (the final one).
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div className="p-6 sm:p-7 rounded-2xl bg-[var(--section-bg-alt)] border border-[var(--border)] flex flex-col gap-2">
              <span className="text-[0.74rem] font-mono uppercase tracking-wider text-[var(--color-primary)] font-semibold">
                Final Mo
              </span>
              <p className="text-[0.98rem] text-[var(--foreground)] leading-relaxed">
                Furry purple monster with big brown eyes, floppy uneven ears, gold-and-pink striped horns, one fang, a bandage on his cheek, a school backpack. He wakes up with a stretch, a yawn and a rub of his eye.
              </p>
            </div>

            <div className="p-6 sm:p-7 rounded-2xl bg-[var(--spec-bg)] border border-[var(--border)] flex flex-col gap-2">
              <span className="text-[0.74rem] font-mono uppercase tracking-wider text-[var(--text-muted)] font-semibold">
                Art provenance note
              </span>
              <p className="text-[0.98rem] text-[var(--text-muted-dark)] leading-relaxed">
                Mo is original vector art drawn from an AI-generated reference picture I chose; final art should be fully mine before any commercial use.
              </p>
            </div>
          </div>
        </section>

        {/* =========================================================
            04 DESIGN DECISIONS
           ========================================================= */}
        <section id="section-04" className="reveal flex flex-col gap-6 text-left">
          <div className="flex items-center gap-3">
            <span className="text-[1.8rem] sm:text-[2.2rem] font-mono font-bold text-[var(--color-primary)]">
              04
            </span>
            <h2 className="text-[1.8rem] sm:text-[2.2rem] font-bold text-[var(--foreground)] tracking-tight">
              Design decisions
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {designDecisions.map((item) => (
              <div
                key={item.num}
                className="p-6 rounded-2xl bg-[var(--section-bg-alt)] border border-[var(--border)] flex flex-col gap-3"
              >
                <div className="flex items-baseline gap-2.5">
                  <span className="text-[0.82rem] font-mono font-bold text-[var(--color-primary)] shrink-0">
                    {item.num}
                  </span>
                  <h3 className="text-[1.08rem] font-bold text-[var(--foreground)] leading-snug">
                    {item.decision}
                  </h3>
                </div>
                <p className="text-[0.96rem] text-[var(--text-muted-dark)] leading-relaxed">
                  {item.reason}
                </p>
              </div>
            ))}
          </div>

          <div className="flex flex-col gap-2.5 w-full max-w-[660px] mx-auto pt-2">
            <ImageSlot
              label="Mo's House and wardrobe screens"
              aspectRatio="auto"
              src={mistakeMonsterImages.houseAndWardrobeScreens}
              alt="Mo's House home screen with Up next card above rooms and Mo's wardrobe showing accessories unlocked by catching mistakes"
            />
            <p className="text-[0.9rem] text-[var(--text-muted)] leading-relaxed px-1 text-center">
              Cream dotted paper background, violet primary colour, borderless cards, &ldquo;Up next&rdquo; on top of Mo&apos;s House, and rewards unlocked in Mo&apos;s wardrobe.
            </p>
          </div>
        </section>

        {/* =========================================================
            05 GROWN-UP FLOW
           ========================================================= */}
        <section id="section-05" className="reveal flex flex-col gap-6 text-left">
          <div className="flex items-center gap-3">
            <span className="text-[1.8rem] sm:text-[2.2rem] font-mono font-bold text-[var(--color-primary)]">
              05
            </span>
            <h2 className="text-[1.8rem] sm:text-[2.2rem] font-bold text-[var(--foreground)] tracking-tight">
              Grown-up flow
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {grownUpSteps.map((s) => (
              <div
                key={s.step}
                className="p-5 rounded-2xl bg-[var(--section-bg-alt)] border border-[var(--border)] flex flex-col gap-2"
              >
                <span className="text-[0.72rem] font-mono uppercase tracking-wider text-[var(--color-primary)] font-semibold">
                  {s.step === "Entry" ? "Entry" : `Step ${s.step}`}
                </span>
                <h3 className="text-[1.04rem] font-bold text-[var(--foreground)]">
                  {s.title}
                </h3>
                <p className="text-[0.9rem] text-[var(--text-muted-dark)] leading-relaxed">
                  {s.detail}
                </p>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
            <div className="flex flex-col gap-2.5">
              <ImageSlot
                label="Grown-up sign-up and consent screens"
                aspectRatio="auto"
                src={mistakeMonsterImages.grownUpConsentScreens}
                alt="Grown-up sign-up screen with Google and email options alongside parental consent summary detailing data kept and data never collected"
              />
              <p className="text-[0.88rem] text-[var(--text-muted)] leading-relaxed px-1">
                Steps 1 &amp; 2: Grown-up sign-in (Google, email, or phone) and transparent parental consent before child setup.
              </p>
            </div>
            <div className="flex flex-col gap-2.5">
              <ImageSlot
                label="Child profile and badge screens"
                aspectRatio="auto"
                src={mistakeMonsterImages.childProfileBadgeScreens}
                alt="Child profile screen asking only for nickname and age 4 to 12 without surname, plus six animal helper badges"
              />
              <p className="text-[0.88rem] text-[var(--text-muted)] leading-relaxed px-1">
                Steps 3 &amp; 4: Nickname and age (4 to 12, no surname or photo) followed by six tap-only animal helper badges.
              </p>
            </div>
          </div>

          <div className="p-6 sm:p-7 rounded-2xl bg-[var(--section-bg-alt)] border border-[var(--border)] flex flex-col gap-2.5">
            <span className="text-[0.74rem] font-mono uppercase tracking-wider text-[var(--color-primary)] font-semibold">
              Grown-ups area
            </span>
            <p className="text-[0.98rem] text-[var(--foreground)] leading-relaxed">
              Progress, topics Mo noticed, break reminder, light or dark theme, comfort switches (Mo talks out loud, sound effects, background music, calm mode, high contrast, larger text), erase everything.
            </p>
          </div>

          <div className="p-5 sm:p-6 rounded-2xl bg-[var(--spec-bg)] border border-[var(--border)] flex flex-col gap-1.5">
            <span className="text-[0.74rem] font-mono uppercase tracking-wider text-[var(--text-muted)] font-semibold">
              Legal note
            </span>
            <p className="text-[0.96rem] text-[var(--text-muted-dark)] leading-relaxed">
              I designed the flow around parental consent for children&apos;s data, but I am a designer, not a lawyer; a real launch needs a legal review.
            </p>
          </div>
        </section>

        {/* =========================================================
            06 WALKTHROUGH VIDEOS
           ========================================================= */}
        <section id="section-06" className="reveal flex flex-col gap-6 text-left">
          <div className="flex items-center gap-3">
            <span className="text-[1.8rem] sm:text-[2.2rem] font-mono font-bold text-[var(--color-primary)]">
              06
            </span>
            <h2 className="text-[1.8rem] sm:text-[2.2rem] font-bold text-[var(--foreground)] tracking-tight">
              Walkthrough videos
            </h2>
          </div>

          <p className="text-[0.98rem] text-[var(--text-muted-dark)] leading-relaxed">
            Both prototype walkthroughs are recorded in 9:16 portrait with native player controls and captions already burned in.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
            {/* Video 1: Catching Mo's mistakes */}
            <div className="p-5 sm:p-6 rounded-2xl bg-[var(--section-bg-alt)] border border-[var(--border)] flex flex-col items-center gap-4">
              <div className="w-full flex items-center justify-between gap-2">
                <h3 className="text-[1.08rem] font-bold text-[var(--foreground)]">
                  Catching Mo&apos;s mistakes
                </h3>
                <span className="text-[0.74rem] font-mono px-2.5 py-1 rounded-full bg-[var(--spec-bg)] border border-[var(--border)] text-[var(--text-muted-dark)] shrink-0">
                  About 2.5 min
                </span>
              </div>

              <div className="w-full max-w-[300px] rounded-[28px] p-[6px] bg-[#1C1A16] border-[4px] border-[#2C2923] shadow-2xl">
                <div className="w-full aspect-[9/16] rounded-[20px] overflow-hidden bg-black">
                  <video
                    controls
                    preload="metadata"
                    playsInline
                    poster={mistakeMonsterImages.posterKids}
                    aria-label="Walkthrough video: Catching Mo's mistakes, about 2.5 minutes, captions burned in"
                    className="w-full h-full object-contain block"
                  >
                    <source
                      src={mistakeMonsterImages.videoKids}
                      type="video/mp4"
                    />
                    Your browser does not support the video tag.
                  </video>
                </div>
              </div>

              <p className="text-[0.86rem] text-[var(--text-muted)] text-center">
                Child play flow across rooms, kind feedback, and stars. Captions already burned in.
              </p>
            </div>

            {/* Video 2: For grown-ups */}
            <div className="p-5 sm:p-6 rounded-2xl bg-[var(--section-bg-alt)] border border-[var(--border)] flex flex-col items-center gap-4">
              <div className="w-full flex items-center justify-between gap-2">
                <h3 className="text-[1.08rem] font-bold text-[var(--foreground)]">
                  For grown-ups
                </h3>
                <span className="text-[0.74rem] font-mono px-2.5 py-1 rounded-full bg-[var(--spec-bg)] border border-[var(--border)] text-[var(--text-muted-dark)] shrink-0">
                  About 1.5 min
                </span>
              </div>

              <div className="w-full max-w-[300px] rounded-[28px] p-[6px] bg-[#1C1A16] border-[4px] border-[#2C2923] shadow-2xl">
                <div className="w-full aspect-[9/16] rounded-[20px] overflow-hidden bg-black">
                  <video
                    controls
                    preload="metadata"
                    playsInline
                    poster={mistakeMonsterImages.posterGrownups}
                    aria-label="Walkthrough video: For grown-ups, about 1.5 minutes, captions burned in"
                    className="w-full h-full object-contain block"
                  >
                    <source
                      src={mistakeMonsterImages.videoGrownups}
                      type="video/mp4"
                    />
                    Your browser does not support the video tag.
                  </video>
                </div>
              </div>

              <p className="text-[0.86rem] text-[var(--text-muted)] text-center">
                Hold-to-open gate, consent, child profile, and comfort switches. Captions already burned in.
              </p>
            </div>
          </div>
        </section>

        {/* =========================================================
            07 SCREENS
           ========================================================= */}
        <section id="section-07" className="reveal flex flex-col gap-6 text-left">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <span className="text-[1.8rem] sm:text-[2.2rem] font-mono font-bold text-[var(--color-primary)]">
                07
              </span>
              <h2 className="text-[1.8rem] sm:text-[2.2rem] font-bold text-[var(--foreground)] tracking-tight">
                Screens
              </h2>
            </div>

            {/* Gallery Controls */}
            <div className="flex items-center gap-2.5">
              <span className="text-[0.8rem] font-mono text-[var(--text-muted)] mr-1">
                {activeSlide + 1} / {mistakeMonsterGallery.length}
              </span>
              <button
                type="button"
                onClick={() => scrollToSlide(activeSlide - 1)}
                disabled={activeSlide === 0}
                aria-label="Previous screen"
                className="p-2.5 rounded-xl bg-[var(--section-bg-alt)] border border-[var(--border)] text-[var(--foreground)] disabled:opacity-35 disabled:cursor-not-allowed hover:border-[var(--color-primary)] hover:text-[var(--color-primary)] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-primary)]"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => scrollToSlide(activeSlide + 1)}
                disabled={activeSlide === mistakeMonsterGallery.length - 1}
                aria-label="Next screen"
                className="p-2.5 rounded-xl bg-[var(--section-bg-alt)] border border-[var(--border)] text-[var(--foreground)] disabled:opacity-35 disabled:cursor-not-allowed hover:border-[var(--color-primary)] hover:text-[var(--color-primary)] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-primary)]"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          <div
            role="region"
            aria-roledescription="carousel"
            aria-label="Mistake Monster screens gallery"
            tabIndex={0}
            onKeyDown={handleGalleryKeyDown}
            className="flex flex-col gap-4 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--color-primary)] rounded-2xl"
          >
            {/* Horizontal Scroll-Snap Track */}
            <div
              ref={galleryTrackRef}
              onScroll={handleGalleryScroll}
              className="w-full max-w-[760px] mx-auto flex overflow-x-auto snap-x snap-mandatory scroll-smooth no-scrollbar rounded-2xl border border-[var(--border)] bg-[var(--spec-bg)]"
            >
              {mistakeMonsterGallery.map((screen, idx) => (
                <figure
                  key={screen.id}
                  className="w-full shrink-0 snap-center flex flex-col"
                >
                  <div className="w-full bg-[#16140F] flex items-center justify-center">
                    <Image
                      src={screen.src}
                      alt={screen.alt}
                      width={screen.width}
                      height={screen.height}
                      className="w-full h-auto block"
                      loading={idx === 0 ? "eager" : "lazy"}
                    />
                  </div>
                  <figcaption className="p-4 sm:p-5 border-t border-[var(--border)] bg-[var(--section-bg-alt)] flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                    <div>
                      <span className="text-[0.72rem] font-mono uppercase tracking-wider text-[var(--color-primary)] font-semibold mr-2">
                        Screen {idx + 1}
                      </span>
                      <strong className="text-[0.98rem] text-[var(--foreground)]">
                        {screen.title}
                      </strong>
                    </div>
                    <p className="text-[0.9rem] text-[var(--text-muted-dark)]">
                      {screen.caption}
                    </p>
                  </figcaption>
                </figure>
              ))}
            </div>

            {/* Slide Quick-Jump Buttons */}
            <div className="flex flex-wrap items-center justify-center gap-2">
              {mistakeMonsterGallery.map((screen, idx) => (
                <button
                  key={screen.id}
                  type="button"
                  onClick={() => scrollToSlide(idx)}
                  aria-label={`View screen ${idx + 1}: ${screen.title}`}
                  aria-current={activeSlide === idx ? "true" : undefined}
                  className={`px-3 py-1.5 rounded-full text-[0.76rem] font-mono transition-all cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-primary)] ${
                    activeSlide === idx
                      ? "bg-[var(--color-primary)] text-white font-semibold"
                      : "bg-[var(--section-bg-alt)] border border-[var(--border)] text-[var(--text-muted-dark)] hover:border-[var(--color-primary)]"
                  }`}
                >
                  {idx + 1}. {screen.title}
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* =========================================================
            08 WHAT THIS IS, AND ISN'T
           ========================================================= */}
        <section id="section-08" className="reveal flex flex-col gap-6 text-left">
          <div className="flex items-center gap-3">
            <span className="text-[1.8rem] sm:text-[2.2rem] font-mono font-bold text-[var(--color-primary)]">
              08
            </span>
            <h2 className="text-[1.8rem] sm:text-[2.2rem] font-bold text-[var(--foreground)] tracking-tight">
              What this is, and isn&apos;t
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {honestNotes.map((note) => (
              <div
                key={note.label}
                className="p-5 sm:p-6 rounded-2xl bg-[var(--spec-bg)] border border-[var(--border)] flex flex-col gap-2"
              >
                <span className="text-[0.72rem] font-mono uppercase tracking-wider text-[var(--color-primary)] font-semibold">
                  {note.label}
                </span>
                <p className="text-[0.95rem] text-[var(--text-muted-dark)] leading-relaxed">
                  {note.text}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* =========================================================
            09 WHAT'S NEXT
           ========================================================= */}
        <section
          id="section-09"
          className="reveal flex flex-col gap-6 text-left border-t border-[var(--border)] pt-12"
        >
          <div className="flex items-center gap-3">
            <span className="text-[1.8rem] sm:text-[2.2rem] font-mono font-bold text-[var(--color-primary)]">
              09
            </span>
            <h2 className="text-[1.8rem] sm:text-[2.2rem] font-bold text-[var(--foreground)] tracking-tight">
              What&apos;s next
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {whatsNextItems.map((item, idx) => (
              <div
                key={idx}
                className="p-5 sm:p-6 rounded-2xl bg-[var(--section-bg-alt)] border border-[var(--border)] flex items-start gap-3"
              >
                <span className="text-[0.82rem] font-mono font-bold text-[var(--color-primary)] mt-0.5 shrink-0">
                  0{idx + 1}
                </span>
                <p className="text-[0.98rem] text-[var(--foreground)] leading-relaxed">
                  {item}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* =========================================================
            BOTTOM NAVIGATION: PREVIOUS / NEXT PROJECT
           ========================================================= */}
        <nav
          aria-label="Project pagination"
          className="reveal border-t border-[var(--border)] pt-10 pb-8 flex flex-col sm:flex-row items-center justify-between gap-4"
        >
          <Link
            href={`/case-studies/${prevCaseUrl}`}
            className="group flex flex-col items-start gap-1 p-4 rounded-xl hover:bg-[var(--section-bg-alt)] transition-all w-full sm:w-auto focus-visible:outline-2 focus-visible:outline-[var(--color-primary)]"
          >
            <span className="text-xs uppercase tracking-[2px] text-[var(--text-muted)] font-mono flex items-center gap-1 group-hover:text-[var(--color-primary)] transition-colors">
              <span aria-hidden="true">&larr;</span> Previous Project
            </span>
            <span className="text-lg font-bold text-[var(--foreground)] group-hover:text-[var(--color-primary)] transition-colors">
              {prevCaseName}
            </span>
          </Link>

          <Link
            href="/"
            className="px-4 py-2 rounded-full text-xs uppercase tracking-wider font-mono text-[var(--text-muted-dark)] hover:text-[var(--foreground)] border border-[var(--border)] hover:border-[var(--color-primary)] transition-all focus-visible:outline-2 focus-visible:outline-[var(--color-primary)]"
          >
            All Projects
          </Link>

          <Link
            href={`/case-studies/${nextCaseUrl}`}
            className="group flex flex-col items-end gap-1 p-4 rounded-xl hover:bg-[var(--section-bg-alt)] transition-all w-full sm:w-auto text-right focus-visible:outline-2 focus-visible:outline-[var(--color-primary)]"
          >
            <span className="text-xs uppercase tracking-[2px] text-[var(--text-muted)] font-mono flex items-center gap-1 group-hover:text-[var(--color-primary)] transition-colors">
              Next Project <span aria-hidden="true">&rarr;</span>
            </span>
            <span className="text-lg font-bold text-[var(--foreground)] group-hover:text-[var(--color-primary)] transition-colors">
              {nextCaseName}
            </span>
          </Link>
        </nav>
      </main>
    </div>
  );
}

export default MistakeMonsterCaseStudy;
