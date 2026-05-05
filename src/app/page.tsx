"use client";

import { Motion, fadeUp } from "@/components/Motion";
import { ExperienceTimeline } from "@/components/ExperienceTimeline";
import { ProjectCard } from "@/components/ProjectCard";
import { SkillCloud } from "@/components/SkillCloud";
import Image from "next/image";
import {
  about,
  education,
  experiences,
  identity,
  projects,
  skillBubbles,
  techStack,
  uxCaseStudies,
} from "@/lib/data";
import type { Variants } from "framer-motion";
import { ArrowDown, Code, Link2, Mail, MapPin, Phone } from "lucide-react";

const nameBounce: Variants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.04, delayChildren: 0.1 },
  },
};

const letter: Variants = {
  hidden: { opacity: 0, y: 18, rotateX: 18 },
  visible: {
    opacity: 1,
    y: 0,
    rotateX: 0,
    transition: { type: "spring", stiffness: 520, damping: 20, mass: 0.7 },
  },
};

function GoldRule() {
  return (
    <div
      aria-hidden="true"
      className="h-px w-full"
      style={{
        background:
          "linear-gradient(90deg, transparent, rgba(212,175,55,0.55), transparent)",
      }}
    />
  );
}

function Container({ children }: { children: React.ReactNode }) {
  return <div className="mx-auto w-full max-w-6xl px-6">{children}</div>;
}

function Section({
  id,
  eyebrow,
  title,
  children,
}: {
  id: string;
  eyebrow: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section id={id} className="scroll-mt-24 py-20 md:py-28">
      <Container>
        <div className="mb-10">
          <div
            className="text-[11px] tracking-[0.30em] text-zinc-400"
            style={{ fontFamily: "var(--font-tech)" }}
          >
            {eyebrow}
          </div>
          <div className="mt-4 flex items-end justify-between gap-6">
            <h2 className="text-3xl font-semibold tracking-tight text-zinc-50 md:text-4xl">
              {title}
            </h2>
            <div className="hidden w-64 md:block">
              <GoldRule />
            </div>
          </div>
        </div>
        {children}
      </Container>
    </section>
  );
}

export default function Home() {
  const letters = identity.name.split("");

  return (
    <div className="flex flex-1 flex-col">
      <header className="sticky top-0 z-40 border-b border-white/5 bg-black/45 backdrop-blur-xl">
        <Container>
          <div className="flex h-16 items-center justify-between">
            <a
              href="#top"
              className="group inline-flex items-center gap-3"
              data-cursor="stick"
            >
              <span
                className="inline-flex h-8 w-8 items-center justify-center rounded-full border"
                style={{
                  borderColor: "rgba(212,175,55,0.35)",
                  background: "rgba(212,175,55,0.06)",
                }}
              >
                <span
                  className="text-xs font-bold tracking-widest"
                  style={{ color: "var(--gold)", fontFamily: "var(--font-tech)" }}
                >
                  A
                </span>
              </span>
              <span className="text-sm font-medium text-zinc-100">
                {identity.name}
              </span>
            </a>

            <nav className="hidden items-center gap-6 md:flex">
              {[
                ["About", "#about"],
                ["Education", "#education"],
                ["Experience", "#experience"],
                ["Projects", "#projects"],
                ["Case Studies", "#case-studies"],
                ["Stack", "#stack"],
                ["Contact", "#contact"],
              ].map(([label, href]) => (
                <a
                  key={href}
                  href={href}
                  data-cursor="stick"
                  className="text-xs tracking-[0.26em] text-zinc-300 hover:text-zinc-100"
                  style={{ fontFamily: "var(--font-tech)" }}
                >
                  {label}
                </a>
              ))}
            </nav>
          </div>
        </Container>
      </header>

      <main id="top" className="relative">
        <div className="lux-noise">
          {/* HERO */}
          <section className="relative overflow-hidden pb-12 pt-20 md:pt-28">
            <Container>
              <div className="grid gap-10 md:grid-cols-[1.1fr_.9fr] md:items-end">
                <div>
                  <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs text-zinc-300">
                    <MapPin className="h-4 w-4 text-[var(--gold)]" />
                    <span style={{ fontFamily: "var(--font-tech)" }}>
                      {identity.location}
                    </span>
                  </div>

                  <div className="mt-7 flex flex-wrap items-center gap-5">
                    <div
                      className="relative h-28 w-28 overflow-hidden rounded-full border md:h-36 md:w-36"
                      style={{
                        borderColor: "rgba(212,175,55,0.24)",
                        boxShadow: "0 0 0 1px rgba(212,175,55,0.10), 0 30px 80px rgba(0,0,0,0.55)",
                        background:
                          "radial-gradient(140px 140px at 35% 25%, rgba(212,175,55,0.18), rgba(255,255,255,0.03) 55%, rgba(0,0,0,0.28))",
                      }}
                    >
                      <Image
                        src={identity.photoSrc}
                        alt={identity.name}
                        fill
                        priority
                        sizes="(min-width: 768px) 144px, 112px"
                        style={{ objectFit: "cover", objectPosition: "50% 25%" }}
                      />
                    </div>

                    <Motion.div
                      variants={nameBounce}
                      initial="hidden"
                      animate="visible"
                      className="text-5xl font-semibold leading-[1.03] tracking-tight text-zinc-50 md:text-6xl"
                      aria-label={identity.name}
                    >
                      {letters.map((ch, i) => (
                        <Motion.span
                          key={`${ch}-${i}`}
                          variants={letter}
                          className="inline-block"
                        >
                          {ch === " " ? "\u00A0" : ch}
                        </Motion.span>
                      ))}
                    </Motion.div>
                  </div>

                  <Motion.p
                    custom={0}
                    variants={fadeUp}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: "-10% 0px -20% 0px" }}
                    className="mt-6 max-w-xl text-base leading-7 text-zinc-300 md:text-lg"
                  >
                    {identity.focus}
                  </Motion.p>

                  <div className="mt-7 flex flex-wrap items-center gap-3">
                    <a
                      href={identity.links.linkedin}
                      target="_blank"
                      rel="noreferrer"
                      data-cursor="stick"
                      className="inline-flex items-center gap-2 rounded-full border px-5 py-3 text-sm"
                      style={{
                        borderColor: "rgba(212,175,55,0.45)",
                        background: "rgba(212,175,55,0.08)",
                        fontFamily: "var(--font-tech)",
                      }}
                    >
                      <Link2 className="h-4 w-4 text-[var(--gold)]" />
                      LinkedIn
                    </a>
                    <a
                      href={identity.links.github}
                      target="_blank"
                      rel="noreferrer"
                      data-cursor="stick"
                      className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-5 py-3 text-sm text-zinc-100 hover:bg-white/8"
                      style={{ fontFamily: "var(--font-tech)" }}
                    >
                      <Code className="h-4 w-4 text-zinc-200" />
                      GitHub
                    </a>
                    <a
                      href="#contact"
                      data-cursor="stick"
                      className="ml-1 inline-flex items-center gap-2 text-sm text-zinc-300 hover:text-zinc-100"
                      style={{ fontFamily: "var(--font-tech)" }}
                    >
                      Contact <ArrowDown className="h-4 w-4 text-[var(--gold)]" />
                    </a>
                  </div>
                </div>

                <div className="md:justify-self-end">
                  <div
                    className="relative overflow-hidden rounded-2xl border p-7"
                    style={{
                      borderColor: "rgba(212,175,55,0.22)",
                      background:
                        "linear-gradient(180deg, rgba(255,255,255,0.04), rgba(255,255,255,0.02))",
                    }}
                  >
                    <div
                      className="text-[11px] tracking-[0.30em] text-zinc-400"
                      style={{ fontFamily: "var(--font-tech)" }}
                    >
                      TITLES
                    </div>
                    <ul className="mt-5 space-y-3">
                      {identity.titles.map((t, i) => (
                        <Motion.li
                          key={t}
                          custom={i}
                          variants={fadeUp}
                          initial="hidden"
                          whileInView="visible"
                          viewport={{ once: true, margin: "-10% 0px -20% 0px" }}
                          className="text-lg font-medium text-zinc-100"
                        >
                          {t}
                        </Motion.li>
                      ))}
                    </ul>
                    <div className="mt-6">
                      <GoldRule />
                    </div>
                    <div className="mt-5 flex flex-wrap items-center gap-3 text-xs text-zinc-400">
                      <span
                        className="rounded-full border px-3 py-1"
                        style={{
                          borderColor: "rgba(212,175,55,0.22)",
                          background: "rgba(0,0,0,0.22)",
                          fontFamily: "var(--font-tech)",
                        }}
                      >
                        MERN
                      </span>
                      <span
                        className="rounded-full border px-3 py-1"
                        style={{
                          borderColor: "rgba(212,175,55,0.22)",
                          background: "rgba(0,0,0,0.22)",
                          fontFamily: "var(--font-tech)",
                        }}
                      >
                        React Native
                      </span>
                      <span
                        className="rounded-full border px-3 py-1"
                        style={{
                          borderColor: "rgba(212,175,55,0.22)",
                          background: "rgba(0,0,0,0.22)",
                          fontFamily: "var(--font-tech)",
                        }}
                      >
                        User-Centric Design
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-12 opacity-60">
                <GoldRule />
              </div>
            </Container>
          </section>

          {/* ABOUT */}
          <Section id="about" eyebrow="ABOUT" title={about.headline}>
            <div className="grid gap-10 md:grid-cols-2 md:items-start">
              <Motion.div
                custom={0}
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-10% 0px -20% 0px" }}
                className="text-base leading-7 text-zinc-300"
              >
                {about.summary.map((p) => (
                  <p key={p} className="mt-4 first:mt-0">
                    {p}
                  </p>
                ))}
              </Motion.div>

              <ul className="space-y-4">
                {about.bullets.map((b, i) => (
                  <Motion.li
                    key={b}
                    custom={i}
                    variants={fadeUp}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: "-10% 0px -20% 0px" }}
                    className="rounded-xl border border-white/10 bg-white/5 p-5 text-sm leading-6 text-zinc-200"
                  >
                    <span style={{ color: "var(--gold)" }}>▸</span>{" "}
                    <span className="text-zinc-300">{b}</span>
                  </Motion.li>
                ))}
              </ul>
            </div>
          </Section>

          {/* EDUCATION */}
          <Section id="education" eyebrow="EDUCATION" title="Education">
            <div className="grid gap-4">
              {education.map((e, i) => (
                <Motion.div
                  key={`${e.period}-${e.title}`}
                  custom={i}
                  variants={fadeUp}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, margin: "-10% 0px -20% 0px" }}
                  className="rounded-2xl border border-white/10 bg-white/5 p-6"
                >
                  <div
                    className="text-[11px] tracking-[0.28em] text-zinc-400"
                    style={{ fontFamily: "var(--font-tech)" }}
                  >
                    {e.period}
                  </div>
                  <div className="mt-2 text-lg font-semibold text-zinc-50">{e.title}</div>
                  <div className="mt-2 text-sm leading-6 text-zinc-300">{e.org}</div>
                </Motion.div>
              ))}
            </div>
          </Section>

          {/* EXPERIENCE */}
          <Section id="experience" eyebrow="EXPERIENCE" title="ITI internships (2024–2026)">
            <ExperienceTimeline items={experiences} />
          </Section>

          {/* PROJECTS */}
          <Section id="projects" eyebrow="SELECTED WORK" title="Projects portfolio">
            <div className="grid gap-6 md:grid-cols-2">
              {projects.map((p) => (
                <ProjectCard key={p.name} project={p} />
              ))}
            </div>
          </Section>

          {/* UI/UX CASE STUDIES */}
          <Section id="case-studies" eyebrow="UI/UX" title="Case studies & prototyping">
            <div className="grid gap-6 md:grid-cols-3">
              {uxCaseStudies.map((cs, i) => (
                <Motion.a
                  key={cs.name}
                  href={cs.href}
                  data-cursor="stick"
                  custom={i}
                  variants={fadeUp}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, margin: "-10% 0px -20% 0px" }}
                  className="rounded-2xl border p-6"
                  style={{
                    borderColor: "rgba(212,175,55,0.18)",
                    background:
                      "linear-gradient(135deg, rgba(255,255,255,0.04), rgba(255,255,255,0.02))",
                  }}
                >
                  <div
                    className="text-[11px] tracking-[0.30em] text-zinc-400"
                    style={{ fontFamily: "var(--font-tech)" }}
                  >
                    FIGMA PROCESS
                  </div>
                  <div className="mt-3 text-xl font-semibold text-zinc-50">{cs.name}</div>
                  <div className="mt-3 text-sm leading-6 text-zinc-300">{cs.description}</div>
                  <div
                    className="mt-5 inline-flex items-center gap-2 text-sm text-zinc-200"
                    style={{ fontFamily: "var(--font-tech)" }}
                  >
                    Open <span style={{ color: "var(--gold)" }}>↗</span>
                  </div>
                </Motion.a>
              ))}
            </div>
          </Section>

          {/* TECH STACK */}
          <Section id="stack" eyebrow="STACK" title="Tech stack & tools">
            <div className="grid gap-8 md:grid-cols-2">
              <div className="grid gap-4 sm:grid-cols-2">
                {Object.entries(techStack).map(([k, list]) => (
                  <div
                    key={k}
                    className="h-full rounded-2xl border border-white/10 bg-white/5 p-5"
                  >
                    <div
                      className="text-[11px] tracking-[0.30em] text-zinc-400"
                      style={{ fontFamily: "var(--font-tech)" }}
                    >
                      {k.toUpperCase()}
                    </div>
                    <div className="mt-4 flex flex-wrap gap-2">
                      {list.map((t) => (
                        <span
                          key={t}
                          className="rounded-full border px-3 py-1 text-[11px] text-zinc-300"
                          style={{
                            borderColor: "rgba(212,175,55,0.22)",
                            background: "rgba(0,0,0,0.24)",
                            fontFamily: "var(--font-tech)",
                          }}
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
              <div>
                <SkillCloud skills={skillBubbles} />
              </div>
            </div>
          </Section>

          {/* CONTACT */}
          <footer id="contact" className="border-t border-white/5 py-16 md:py-20">
            <Container>
              <div className="grid gap-10 md:grid-cols-2 md:items-end">
                <div>
                  <div
                    className="text-[11px] tracking-[0.30em] text-zinc-400"
                    style={{ fontFamily: "var(--font-tech)" }}
                  >
                    CONTACT
                  </div>
                  <div className="mt-4 text-3xl font-semibold tracking-tight text-zinc-50">
                    Let’s build something that feels expensive.
                  </div>
                  <div className="mt-4 max-w-lg text-sm leading-6 text-zinc-300">
                    I’m available for frontend, mobile, and UI/UX collaborations — where craft,
                    clarity, and motion matter.
                  </div>
                </div>

                <div
                  className="rounded-2xl border p-7"
                  style={{
                    borderColor: "rgba(212,175,55,0.24)",
                    background:
                      "radial-gradient(900px 300px at 20% 0%, rgba(212,175,55,0.14), transparent 55%), rgba(255,255,255,0.03)",
                  }}
                >
                  <div className="space-y-4 text-sm text-zinc-200">
                    <a
                      href={`mailto:${identity.email}`}
                      data-cursor="stick"
                      className="flex items-center gap-3 rounded-xl border border-white/10 bg-black/30 px-4 py-3 hover:bg-black/40"
                      style={{ fontFamily: "var(--font-tech)" }}
                    >
                      <Mail className="h-4 w-4 text-[var(--gold)]" />
                      {identity.email}
                    </a>
                    <a
                      href="#"
                      data-cursor="stick"
                      className="flex items-center gap-3 rounded-xl border border-white/10 bg-black/30 px-4 py-3"
                      style={{ fontFamily: "var(--font-tech)" }}
                    >
                      <Phone className="h-4 w-4 text-[var(--gold)]" />
                      {identity.phone}
                    </a>
                  </div>

                  <div className="mt-6 opacity-70">
                    <GoldRule />
                  </div>

                  <div className="mt-6 flex items-center gap-3">
                    <a
                      href={identity.links.linkedin}
                      target="_blank"
                      rel="noreferrer"
                      data-cursor="stick"
                      className="inline-flex items-center gap-2 rounded-full border px-4 py-2 text-xs text-zinc-100"
                      style={{
                        borderColor: "rgba(212,175,55,0.32)",
                        background: "rgba(212,175,55,0.08)",
                        fontFamily: "var(--font-tech)",
                      }}
                    >
                      <Link2 className="h-4 w-4 text-[var(--gold)]" />
                      LinkedIn
                    </a>
                    <a
                      href={identity.links.github}
                      target="_blank"
                      rel="noreferrer"
                      data-cursor="stick"
                      className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs text-zinc-100"
                      style={{ fontFamily: "var(--font-tech)" }}
                    >
                      <Code className="h-4 w-4 text-zinc-200" />
                      GitHub
                    </a>
                  </div>
                </div>
              </div>

              <div className="mt-12 text-xs text-zinc-500" style={{ fontFamily: "var(--font-tech)" }}>
                © {new Date().getFullYear()} {identity.name}. Luxury Archive theme.
              </div>
            </Container>
          </footer>
        </div>
      </main>
    </div>
  );
}
