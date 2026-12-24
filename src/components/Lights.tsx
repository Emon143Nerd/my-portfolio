"use client";

import { useEffect } from "react";

/** One pointer light for the page. Cards in the same .lit group share it, so the glow spills onto neighbours. */
export default function Lights() {
  useEffect(() => {
    if (!matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let group: Element | null = null, hot: HTMLElement | null = null, raf = 0;
    let e: PointerEvent;
    const flat = () => { hot?.style.setProperty("--rx", "0deg"); hot?.style.setProperty("--ry", "0deg"); hot = null; };
    const run = () => {
      raf = 0;
      const at = e.target instanceof Element ? e.target : null;
      const g = at?.closest(".lit") ?? null;
      if (g !== group) { group?.classList.remove("on"); g?.classList.add("on"); group = g; }
      const card = at?.closest<HTMLElement>(".card") ?? null;
      if (card !== hot) flat();
      g?.querySelectorAll<HTMLElement>(".card").forEach((c) => {
        const b = c.getBoundingClientRect();
        c.style.setProperty("--mx", `${e.clientX - b.left}px`);
        c.style.setProperty("--my", `${e.clientY - b.top}px`);
        if (c === card && !calm) {
          hot = c;
          const k = Math.min(1, 420 / b.width);
          c.style.setProperty("--ry", `${((e.clientX - b.left) / b.width - 0.5) * 11 * k}deg`);
          c.style.setProperty("--rx", `${((e.clientY - b.top) / b.height - 0.5) * -9 * k}deg`);
        }
      });
    };
    const move = (ev: PointerEvent) => { e = ev; raf ||= requestAnimationFrame(run); };
    const leave = () => { group?.classList.remove("on"); group = null; flat(); };
    addEventListener("pointermove", move, { passive: true });
    document.documentElement.addEventListener("pointerleave", leave);
    return () => { removeEventListener("pointermove", move); document.documentElement.removeEventListener("pointerleave", leave); cancelAnimationFrame(raf); };
  }, []);
  return null;
}
