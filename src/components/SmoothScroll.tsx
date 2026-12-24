"use client";

import { useEffect } from "react";
import Lenis from "lenis";

/** Eased wheel scrolling, plus the --scroll value the header progress line reads. */
export default function SmoothScroll() {
  useEffect(() => {
    const root = document.documentElement;
    const progress = () => root.style.setProperty("--scroll", String(scrollY / Math.max(1, root.scrollHeight - innerHeight)));
    addEventListener("scroll", progress, { passive: true });
    progress();
    let lenis: Lenis | undefined;
    if (!matchMedia("(prefers-reduced-motion: reduce)").matches) lenis = new Lenis({ autoRaf: true, lerp: 0.11, anchors: true });
    return () => { removeEventListener("scroll", progress); lenis?.destroy(); };
  }, []);
  return null;
}
