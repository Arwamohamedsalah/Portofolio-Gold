"use client";

import { useEffect, useMemo, useRef } from "react";

type Bubble = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
  label: string;
};

function rand(min: number, max: number) {
  return Math.random() * (max - min) + min;
}

export function SkillCloud({ skills }: { skills: readonly string[] }) {
  const hostRef = useRef<HTMLDivElement | null>(null);
  const bubblesRef = useRef<Bubble[]>([]);
  const mouseRef = useRef({ x: 0, y: 0, active: false });
  const rafRef = useRef<number>(0);

  const seeded = useMemo(() => skills.slice(0, 16), [skills]);

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;

    const rect = () => host.getBoundingClientRect();
    const init = () => {
      const r = rect();
      bubblesRef.current = seeded.map((label, idx) => {
        const base = 18 + (idx % 3) * 6;
        return {
          label,
          r: base + rand(0, 10),
          x: rand(60, Math.max(120, r.width - 60)),
          y: rand(60, Math.max(120, r.height - 60)),
          vx: rand(-0.35, 0.35),
          vy: rand(-0.28, 0.28),
        };
      });
    };

    init();

    const onMove = (e: PointerEvent) => {
      const r = rect();
      mouseRef.current = { x: e.clientX - r.left, y: e.clientY - r.top, active: true };
    };
    const onLeave = () => (mouseRef.current.active = false);

    host.addEventListener("pointermove", onMove, { passive: true });
    host.addEventListener("pointerleave", onLeave, { passive: true });

    const step = () => {
      const r = rect();
      const nodes = Array.from(host.querySelectorAll<HTMLElement>("[data-bubble]"));
      const mouse = mouseRef.current;
      const b = bubblesRef.current;

      for (let i = 0; i < b.length; i++) {
        const o = b[i]!;
        const pad = 16;

        // mild repulsion from mouse
        if (mouse.active) {
          const dx = o.x - mouse.x;
          const dy = o.y - mouse.y;
          const d = Math.hypot(dx, dy);
          const influence = Math.max(0, 140 - d) / 140;
          if (influence > 0) {
            o.vx += (dx / Math.max(1, d)) * influence * 0.28;
            o.vy += (dy / Math.max(1, d)) * influence * 0.24;
          }
        }

        // drift
        o.x += o.vx;
        o.y += o.vy;
        o.vx *= 0.985;
        o.vy *= 0.985;

        // soft bounds
        const maxX = Math.max(pad + o.r, r.width - pad - o.r);
        const maxY = Math.max(pad + o.r, r.height - pad - o.r);
        if (o.x < pad + o.r) {
          o.x = pad + o.r;
          o.vx = Math.abs(o.vx) * 0.75;
        } else if (o.x > maxX) {
          o.x = maxX;
          o.vx = -Math.abs(o.vx) * 0.75;
        }
        if (o.y < pad + o.r) {
          o.y = pad + o.r;
          o.vy = Math.abs(o.vy) * 0.75;
        } else if (o.y > maxY) {
          o.y = maxY;
          o.vy = -Math.abs(o.vy) * 0.75;
        }

        const el = nodes[i];
        if (el) {
          el.style.transform = `translate3d(${o.x}px, ${o.y}px, 0)`;
        }
      }

      rafRef.current = window.requestAnimationFrame(step);
    };

    rafRef.current = window.requestAnimationFrame(step);

    const ro = new ResizeObserver(() => init());
    ro.observe(host);

    return () => {
      host.removeEventListener("pointermove", onMove);
      host.removeEventListener("pointerleave", onLeave);
      window.cancelAnimationFrame(rafRef.current);
      ro.disconnect();
    };
  }, [seeded]);

  return (
    <div
      ref={hostRef}
      className="relative h-[320px] w-full overflow-hidden rounded-2xl border"
      style={{
        borderColor: "var(--border)",
        background:
          "radial-gradient(700px 300px at 20% 0%, rgba(212,175,55,0.10), transparent 55%), rgba(255,255,255,0.02)",
      }}
    >
      <div className="absolute inset-0 lux-noise opacity-90" aria-hidden="true" />
      {seeded.map((label) => (
        <div
          key={label}
          data-bubble
          className="absolute left-0 top-0 -translate-x-1/2 -translate-y-1/2 rounded-full px-4 py-2 text-[12px] tracking-wide"
          style={{
            border: "1px solid rgba(212,175,55,0.35)",
            background: "rgba(0,0,0,0.35)",
            boxShadow: "0 0 26px rgba(212,175,55,0.10)",
            fontFamily: "var(--font-tech)",
            color: "rgba(244,244,245,0.92)",
            backdropFilter: "blur(10px)",
            userSelect: "none",
          }}
        >
          {label}
        </div>
      ))}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 p-4 text-xs text-zinc-400">
        Move your cursor — skills react in real-time.
      </div>
    </div>
  );
}

