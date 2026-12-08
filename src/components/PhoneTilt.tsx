"use client";

import { useRef } from "react";

/**
 * Wraps the hero phone in a 3D tilt that follows the pointer.
 * Idle float is handled in CSS (.phone-float); this adds the pointer tilt.
 */
export default function PhoneTilt({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);

  function onMove(e: React.PointerEvent<HTMLDivElement>) {
    const el = ref.current;
    if (!el || e.pointerType === "touch") return;
    const r = el.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    el.style.setProperty("--ry", `${x * 18}deg`);
    el.style.setProperty("--rx", `${-y * 14}deg`);
    el.style.setProperty("--gx", `${(x + 0.5) * 100}%`);
    el.style.setProperty("--gy", `${(y + 0.5) * 100}%`);
  }

  function onLeave() {
    const el = ref.current;
    if (!el) return;
    el.style.setProperty("--ry", "0deg");
    el.style.setProperty("--rx", "0deg");
  }

  return (
    <div className="phone-stage" onPointerMove={onMove} onPointerLeave={onLeave}>
      <div ref={ref} className="phone-tilt">
        {children}
        <div aria-hidden="true" className="phone-glare" />
      </div>
    </div>
  );
}
