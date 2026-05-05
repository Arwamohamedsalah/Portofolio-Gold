"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";

type Point = { x: number; y: number };

function isFinePointer() {
  if (typeof window === "undefined") return false;
  return window.matchMedia?.("(hover: hover) and (pointer: fine)")?.matches;
}

export function CustomCursor() {
  const ringRef = useRef<HTMLDivElement | null>(null);
  const dotRef = useRef<HTMLDivElement | null>(null);
  const pos = useRef<Point>({ x: 0, y: 0 });
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    setEnabled(isFinePointer());
  }, []);

  useEffect(() => {
    if (!enabled) return;
    const ring = ringRef.current;
    const dot = dotRef.current;
    if (!ring || !dot) return;

    gsap.set([ring, dot], { xPercent: -50, yPercent: -50 });

    const onMove = (e: PointerEvent) => {
      pos.current = { x: e.clientX, y: e.clientY };
      gsap.to(dot, { x: e.clientX, y: e.clientY, duration: 0.06, ease: "none" });
      gsap.to(ring, { x: e.clientX, y: e.clientY, duration: 0.22, ease: "power3.out" });
    };

    const onDown = () => gsap.to(ring, { scale: 0.85, duration: 0.15, ease: "power2.out" });
    const onUp = () => gsap.to(ring, { scale: 1, duration: 0.2, ease: "power2.out" });

    const onOver = (e: Event) => {
      const target = e.target as HTMLElement | null;
      if (!target) return;
      const clickable = target.closest?.(
        "a,button,[role='button'],[data-cursor='stick']"
      ) as HTMLElement | null;
      if (!clickable) return;

      const rect = clickable.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;

      gsap.to(ring, { width: 52, height: 52, opacity: 1, duration: 0.18, ease: "power2.out" });
      gsap.to(ring, { x: cx, y: cy, duration: 0.22, ease: "power3.out" });
    };

    const onOut = () => {
      gsap.to(ring, { width: 34, height: 34, duration: 0.18, ease: "power2.out" });
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerdown", onDown, { passive: true });
    window.addEventListener("pointerup", onUp, { passive: true });
    document.addEventListener("pointerover", onOver, { passive: true });
    document.addEventListener("pointerout", onOut, { passive: true });

    return () => {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointerup", onUp);
      document.removeEventListener("pointerover", onOver);
      document.removeEventListener("pointerout", onOut);
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <>
      <div
        ref={dotRef}
        className="pointer-events-none fixed left-0 top-0 z-[80] h-1.5 w-1.5 rounded-full"
        style={{
          background: "var(--gold)",
          boxShadow: "0 0 18px rgba(212,175,55,0.55)",
        }}
      />
      <div
        ref={ringRef}
        className="pointer-events-none fixed left-0 top-0 z-[79] h-[34px] w-[34px] rounded-full"
        style={{
          border: "1px solid rgba(212,175,55,0.85)",
          boxShadow:
            "0 0 26px rgba(212,175,55,0.22), inset 0 0 18px rgba(212,175,55,0.14)",
          background: "rgba(212,175,55,0.04)",
          backdropFilter: "blur(6px)",
        }}
      />
    </>
  );
}

