"use client";

import { useRef } from "react";
import { ArrowUpRight, Smartphone } from "lucide-react";

type Project = {
  name: string;
  type: string;
  highlight: string;
  tags: readonly string[];
  cta: { label: string; href: string };
  mock: "ios" | "web";
};

function clamp(n: number, min: number, max: number) {
  return Math.max(min, Math.min(max, n));
}

export function ProjectCard({ project }: { project: Project }) {
  const ref = useRef<HTMLDivElement | null>(null);

  const onMove = (e: React.PointerEvent) => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width;
    const py = (e.clientY - r.top) / r.height;
    const rx = clamp((0.5 - py) * 10, -9, 9);
    const ry = clamp((px - 0.5) * 12, -10, 10);
    el.style.transform = `perspective(900px) rotateX(${rx}deg) rotateY(${ry}deg) translateZ(0)`;
  };

  const onLeave = () => {
    const el = ref.current;
    if (!el) return;
    el.style.transform = "perspective(900px) rotateX(0deg) rotateY(0deg)";
  };

  return (
    <div
      ref={ref}
      onPointerMove={onMove}
      onPointerLeave={onLeave}
      data-cursor="stick"
      className="group relative rounded-2xl border p-6 transition-transform duration-200 will-change-transform"
      style={{
        borderColor: "var(--border)",
        background:
          "linear-gradient(135deg, rgba(255,255,255,0.04), rgba(255,255,255,0.02))",
        boxShadow: "0 0 0 1px rgba(212,175,55,0.06), 0 30px 80px rgba(0,0,0,0.55)",
      }}
    >
      <div className="absolute inset-0 rounded-2xl opacity-0 transition-opacity duration-300 group-hover:opacity-100">
        <div
          className="absolute inset-0 rounded-2xl"
          style={{
            background:
              "radial-gradient(600px 300px at 20% 10%, rgba(212,175,55,0.18), transparent 55%)",
          }}
        />
      </div>

      <div className="relative flex flex-col gap-6 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <div
            className="text-[11px] tracking-[0.28em] text-zinc-400"
            style={{ fontFamily: "var(--font-tech)" }}
          >
            {project.type}
          </div>
          <h3 className="mt-2 text-2xl font-semibold tracking-tight text-zinc-50">
            {project.name}
          </h3>
          <p className="mt-3 max-w-[52ch] text-sm leading-6 text-zinc-300">
            {project.highlight}
          </p>

          <div className="mt-5 flex flex-wrap gap-2">
            {project.tags.map((t) => (
              <span
                key={t}
                className="rounded-full border px-3 py-1 text-[11px] text-zinc-300"
                style={{
                  borderColor: "rgba(212,175,55,0.22)",
                  background: "rgba(0,0,0,0.28)",
                  fontFamily: "var(--font-tech)",
                }}
              >
                {t}
              </span>
            ))}
          </div>
        </div>

        <div className="relative shrink-0 self-start sm:self-auto">
          {project.mock === "ios" ? (
            <div
              className="relative h-44 w-28 rounded-[22px] border"
              style={{
                borderColor: "rgba(212,175,55,0.28)",
                background:
                  "linear-gradient(180deg, rgba(212,175,55,0.10), rgba(0,0,0,0.2))",
              }}
              aria-label="iOS mockup"
            >
              <div className="absolute inset-2 rounded-[18px] bg-black/55" />
              <div className="absolute left-1/2 top-2 h-1 w-10 -translate-x-1/2 rounded-full bg-zinc-700/60" />
              <div className="absolute bottom-3 left-1/2 -translate-x-1/2 text-[10px] text-zinc-400">
                iOS
              </div>
              <Smartphone className="absolute right-3 top-3 h-4 w-4 text-[var(--gold)] opacity-80" />
            </div>
          ) : (
            <div
              className="relative h-44 w-full max-w-[18rem] rounded-xl border sm:w-64"
              style={{
                borderColor: "rgba(212,175,55,0.22)",
                background:
                  "linear-gradient(135deg, rgba(255,255,255,0.05), rgba(0,0,0,0.18))",
              }}
              aria-label="Web mockup"
            >
              <div className="absolute inset-3 rounded-lg bg-black/40" />
              <div className="absolute left-5 top-5 flex gap-1.5">
                <span className="h-2 w-2 rounded-full bg-zinc-600" />
                <span className="h-2 w-2 rounded-full bg-zinc-700" />
                <span className="h-2 w-2 rounded-full bg-zinc-800" />
              </div>
            </div>
          )}
        </div>
      </div>

      <a
        href={project.cta.href}
        className="relative mt-7 inline-flex items-center gap-2 text-sm font-medium text-zinc-100"
        style={{ fontFamily: "var(--font-tech)" }}
      >
        <span
          className="rounded-full border px-4 py-2 transition-colors"
          style={{
            borderColor: "rgba(212,175,55,0.35)",
            background: "rgba(212,175,55,0.06)",
          }}
        >
          {project.cta.label}
        </span>
        <ArrowUpRight className="h-4 w-4 text-[var(--gold)]" />
      </a>
    </div>
  );
}

