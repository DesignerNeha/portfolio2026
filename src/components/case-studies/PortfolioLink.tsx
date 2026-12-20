"use client";

import React, { useSyncExternalStore } from "react";
import Link from "next/link";

/**
 * Remembers which mode the visitor is exploring in (read mode or the town),
 * so a case study's "Back to portfolio" returns them to that same mode.
 * The town also remembers where they stood, so they land back at the house.
 */

const KEY = "portfolio-mode";
const READ_HREF = "/read#work";
const TOWN_HREF = "/town";

export function rememberPortfolioMode(mode: "read" | "town") {
  try {
    sessionStorage.setItem(KEY, mode);
  } catch {
    // storage blocked: back links simply go to read mode
  }
}

const getHref = () => {
  try {
    return sessionStorage.getItem(KEY) === "town" ? TOWN_HREF : READ_HREF;
  } catch {
    return READ_HREF;
  }
};
const subscribe = (onChange: () => void) => {
  window.addEventListener("storage", onChange);
  return () => window.removeEventListener("storage", onChange);
};

/** A link back to the portfolio mode the visitor came from. */
export default function PortfolioLink(props: Omit<React.ComponentProps<typeof Link>, "href">) {
  const href = useSyncExternalStore(subscribe, getHref, () => READ_HREF);
  return <Link {...props} href={href} />;
}
