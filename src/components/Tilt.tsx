"use client";

import { useRef } from "react";

/** Leans a surface toward the pointer in real 3D. Mouse only. */
export default function Tilt({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const move = (e: React.PointerEvent) => {
    const n = ref.current;
    if (!n || e.pointerType !== "mouse") return;
    const b = n.getBoundingClientRect();
    n.style.setProperty("--ry", `${((e.clientX - b.left) / b.width - 0.5) * 14}deg`);
    n.style.setProperty("--rx", `${((e.clientY - b.top) / b.height - 0.5) * -12}deg`);
  };
  const reset = () => { ref.current?.style.setProperty("--rx", "0deg"); ref.current?.style.setProperty("--ry", "0deg"); };
  return (
    <div className={`tilt ${className}`} onPointerMove={move} onPointerLeave={reset}>
      <div ref={ref} className="tilt-in">{children}</div>
    </div>
  );
}
