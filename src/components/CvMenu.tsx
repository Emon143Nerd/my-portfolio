"use client";

import { useEffect, useRef } from "react";
import { cvs } from "@/data/profile";
import { DownloadIcon } from "./Icons";

export default function CvMenu({ up = false }: { up?: boolean }) {
  const ref = useRef<HTMLDetailsElement>(null);
  useEffect(() => {
    const close = (e: Event) => {
      const d = ref.current;
      if (!d?.open) return;
      if (e instanceof KeyboardEvent ? e.key === "Escape" : !d.contains(e.target as Node)) d.open = false;
    };
    addEventListener("pointerdown", close);
    addEventListener("keydown", close);
    return () => { removeEventListener("pointerdown", close); removeEventListener("keydown", close); };
  }, []);
  return (
    <details ref={ref} className={up ? "cv cv-up" : "cv"}>
      <summary className="btn btn-line"><DownloadIcon /> Get my CV</summary>
      <ul>
        {cvs.map((c) => (
          <li key={c.href}><a href={c.href} target="_blank" rel="noopener">{c.label}</a></li>
        ))}
      </ul>
    </details>
  );
}
