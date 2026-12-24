import type { Metadata } from "next";
import Link from "next/link";
import { LandingScene } from "@/components/landing/LandingScene";

/**
 * Landing: a calm, game-like title screen in the town's 3D style.
 * Pick a path: the website (Read mode) or the illustrated town (Town mode).
 */

const TITLE = "Neha Sharma | Senior UI/UX Designer";
const DESCRIPTION =
  "Portfolio of Neha Sharma, Senior UI/UX Designer in Gurugram, India. Role-based dashboards, GovTech portals and B2B commerce for automotive and enterprise teams.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  openGraph: { title: TITLE, description: DESCRIPTION, type: "website", locale: "en_US" },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION },
};

export default function Landing() {
  return (
    <main className="landing">
      <div className="landing-art" aria-hidden="true">
        <LandingScene />
      </div>

      <section className="landing-content">
        <h1>
          Hello, wanderer!
          <span>Where shall we begin?</span>
        </h1>
        <p className="landing-proof">Honda · Mitsubishi FUSO · Digital Seva · NONA</p>

        <nav className="landing-cards" aria-label="Choose how to explore">
          <Link href="/read" className="landing-card">
            <span className="landing-card-head">
              <span className="landing-card-icon" aria-hidden="true">
                <svg viewBox="0 0 40 40" width="30" height="30">
                  <path d="M4 10 q8 -4 16 2 v22 q-8 -6 -16 -2 z" fill="#FFFFFF" stroke="#2E2418" strokeWidth="2.2" strokeLinejoin="round" />
                  <path d="M36 10 q-8 -4 -16 2 v22 q8 -6 16 -2 z" fill="#E2F1FA" stroke="#2E2418" strokeWidth="2.2" strokeLinejoin="round" />
                  <path d="M8 16 q5 -2 9 1 M8 21 q5 -2 9 1 M24 17 q4 -3 8 -1 M24 22 q4 -3 8 -1" stroke="#BF4B0A" strokeWidth="1.6" fill="none" />
                </svg>
              </span>
              <strong>Quick read</strong>
              <span className="landing-card-arrow" aria-hidden="true">→</span>
            </span>
            <em>The classic portfolio: selected work, experience and craft. A calm five-minute read.</em>
          </Link>

          <Link href="/town" className="landing-card">
            <span className="landing-card-head">
              <span className="landing-card-icon" aria-hidden="true">
                <svg viewBox="0 0 40 40" width="30" height="30">
                  <path d="M5 20 L20 7 L35 20" fill="#BF4B0A" stroke="#2E2418" strokeWidth="2.2" strokeLinejoin="round" />
                  <path d="M9 18 V34 H31 V18" fill="#FFFFFF" stroke="#2E2418" strokeWidth="2.2" strokeLinejoin="round" />
                  <rect x="17" y="24" width="7" height="10" fill="#7E4E28" stroke="#2E2418" strokeWidth="1.8" />
                  <rect x="25" y="5" width="5" height="9" fill="#9C4A2A" stroke="#2E2418" strokeWidth="1.8" />
                </svg>
              </span>
              <strong>Visit the town</strong>
              <span className="landing-card-arrow" aria-hidden="true">→</span>
            </span>
            <em>Walk through my illustrated town, where every building is a project I designed.</em>
          </Link>
        </nav>
      </section>

      <footer className="landing-foot">
        <p className="landing-name">
          <strong>Neha Sharma</strong>
          <span className="landing-name-sep" aria-hidden="true">·</span>
          <span>Senior UI/UX Designer</span>
          <span className="landing-name-sep" aria-hidden="true">·</span>
          <span>Gurugram, India</span>
          <span className="landing-name-sep landing-name-sep-resume" aria-hidden="true">·</span>
          <a className="landing-resume" href="/Neha_Sharma_Resume.pdf" target="_blank" rel="noreferrer">
            Résumé ↗
          </a>
          <span className="landing-name-break" aria-hidden="true" />
        </p>
      </footer>
    </main>
  );
}
