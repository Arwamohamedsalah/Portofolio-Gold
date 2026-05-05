"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Motion, fadeUp } from "@/components/Motion";

gsap.registerPlugin(ScrollTrigger);

type Experience = {
  period: string;
  title: string;
  description: string;
};

export function ExperienceTimeline({ items }: { items: readonly Experience[] }) {
  const wrapRef = useRef<HTMLDivElement | null>(null);
  const lineRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const wrap = wrapRef.current;
    const line = lineRef.current;
    if (!wrap || !line) return;

    gsap.set(line, { scaleY: 0, transformOrigin: "top" });

    const st = ScrollTrigger.create({
      trigger: wrap,
      start: "top 70%",
      end: "bottom 55%",
      scrub: true,
      onUpdate: (self) => {
        gsap.to(line, { scaleY: self.progress, duration: 0.1, overwrite: true });
      },
    });

    return () => {
      st.kill();
    };
  }, []);

  return (
    <div ref={wrapRef} className="relative">
      <div className="absolute left-3 top-1 h-full w-px" aria-hidden="true">
        <div
          ref={lineRef}
          className="h-full w-px"
          style={{
            background:
              "linear-gradient(to bottom, rgba(212,175,55,0.95), rgba(212,175,55,0.10))",
            boxShadow: "0 0 26px rgba(212,175,55,0.25)",
          }}
        />
      </div>

      <ol className="space-y-8 pl-12">
        {items.map((it, i) => (
          <Motion.li
            key={it.period}
            className="relative"
            custom={i}
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-10% 0px -20% 0px" }}
          >
            <div
              className="absolute left-0 top-1 h-2.5 w-2.5 -translate-x-[34px] rounded-full"
              style={{
                background: "var(--gold)",
                boxShadow: "0 0 18px rgba(212,175,55,0.45)",
              }}
              aria-hidden="true"
            />
            <div
              className="text-[11px] tracking-[0.28em] text-zinc-400"
              style={{ fontFamily: "var(--font-tech)" }}
            >
              {it.period}
            </div>
            <div className="mt-2 text-lg font-semibold text-zinc-50">{it.title}</div>
            <div className="mt-2 text-sm leading-6 text-zinc-300">{it.description}</div>
          </Motion.li>
        ))}
      </ol>
    </div>
  );
}

