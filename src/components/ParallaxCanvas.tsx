"use client";

import { useEffect, useRef } from "react";

type Orb = {
  x: number;
  y: number;
  r: number;
  vx: number;
  vy: number;
  depth: number;
};

function rand(min: number, max: number) {
  return Math.random() * (max - min) + min;
}

export function ParallaxCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const stateRef = useRef({
    w: 0,
    h: 0,
    orbs: [] as Orb[],
    mouseX: 0,
    mouseY: 0,
    scrollY: 0,
    raf: 0,
  });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const s = stateRef.current;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      s.w = window.innerWidth;
      s.h = window.innerHeight;
      canvas.width = Math.floor(s.w * dpr);
      canvas.height = Math.floor(s.h * dpr);
      canvas.style.width = `${s.w}px`;
      canvas.style.height = `${s.h}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const targetCount = Math.round((s.w * s.h) / 90000);
      if (s.orbs.length === 0) {
        s.orbs = Array.from({ length: targetCount }).map(() => ({
          x: rand(0, s.w),
          y: rand(0, s.h),
          r: rand(14, 90),
          vx: rand(-0.12, 0.12),
          vy: rand(-0.08, 0.08),
          depth: rand(0.25, 1),
        }));
      }
    };

    const onMove = (e: PointerEvent) => {
      s.mouseX = e.clientX;
      s.mouseY = e.clientY;
    };
    const onScroll = () => {
      s.scrollY = window.scrollY || 0;
    };

    const draw = () => {
      ctx.clearRect(0, 0, s.w, s.h);

      const mx = (s.mouseX / Math.max(1, s.w) - 0.5) * 2;
      const my = (s.mouseY / Math.max(1, s.h) - 0.5) * 2;
      const scroll = s.scrollY;

      for (const o of s.orbs) {
        o.x += o.vx * o.depth;
        o.y += o.vy * o.depth;

        if (o.x < -120) o.x = s.w + 120;
        if (o.x > s.w + 120) o.x = -120;
        if (o.y < -120) o.y = s.h + 120;
        if (o.y > s.h + 120) o.y = -120;

        const px = o.x + mx * 22 * o.depth;
        const py = o.y + my * 18 * o.depth - (scroll * 0.06 * o.depth) % (s.h + 240);

        const grad = ctx.createRadialGradient(px, py, 0, px, py, o.r);
        grad.addColorStop(0, "rgba(212,175,55,0.10)");
        grad.addColorStop(0.5, "rgba(212,175,55,0.04)");
        grad.addColorStop(1, "rgba(0,0,0,0)");

        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(px, py, o.r, 0, Math.PI * 2);
        ctx.fill();

        // a thin metallic line for "archive" vibe
        ctx.strokeStyle = "rgba(212,175,55,0.10)";
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(px - o.r * 0.6, py + o.r * 0.25);
        ctx.lineTo(px + o.r * 0.8, py - o.r * 0.35);
        ctx.stroke();
      }

      s.raf = window.requestAnimationFrame(draw);
    };

    resize();
    draw();

    window.addEventListener("resize", resize, { passive: true });
    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("scroll", onScroll);
      window.cancelAnimationFrame(s.raf);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="fixed inset-0 -z-10 opacity-85"
    />
  );
}

