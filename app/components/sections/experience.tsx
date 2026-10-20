"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { Briefcase, MapPin } from "lucide-react";
import { motion } from "framer-motion";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

const DESKTOP_MQ = "(min-width: 1024px)";

const experiences = [
  {
    id: "EXP-003",
    title: "Software Developer",
    company: "PT. Halcom Inovasi Teknologi",
    location: "Padang, Sumatra Barat (On-site)",
    period: "JAN 2026 — PRESENT",
    year: "2026",
    roleType: "Full-time | Full-stack Developer",
    description:
      "Delivering tailor-made web applications using a modern stack. Collaborating with developer teams to accelerate client delivery through rapid prototyping, modern UI components, and optimized AI workflows.",
    achievements: [
      "Collaborated with a developer team to build custom web applications, utilizing Laravel for robust APIs and Next.js for high-performance frontends.",
      "Created highly interactive designs and prototypes using modern UI components and animation libraries to secure project alignment and early client sign-offs.",
      "Leveraged AI agents to accelerate development cycles by an estimated 20%, establishing structured upfront planning and precise execution for faster workflows.",
    ],
    tech: [
      "Next.js",
      "Laravel",
      "PostgreSQL",
      "Tailwind CSS",
      "AI Integration",
      "Docker",
    ],
  },
  {
    id: "EXP-002",
    title: "Intern Mobile Engineer",
    company: "PT. Bejana Investidata Globalindo (Bigio)",
    location: "Malang, Jawa Timur (On-site)",
    period: "AGUSTUS 2024 — DESEMBER 2024",
    year: "2024",
    roleType: "Internship | Mobile Engineering",
    description:
      "Shipped mobile products with cross-functional teams, enforcing code review discipline and production-ready delivery standards.",
    achievements: [
      "Translated product requirements into Flutter implementations alongside designers and product managers, reducing feature-to-prototype cycle time.",
      "Enforced code review practices that reduced post-release bug reports and improved team code quality.",
      "Launched a production mobile app (Raisehand) now used for daily employee attendance across the organization.",
    ],
    tech: ["Flutter", "Dart", "Firebase", "REST API", "Git"],
  },
  {
    id: "EXP-001",
    title: "Intern Full Stack Developer",
    company: "PT. Kabau Sirah Semen Padang",
    location: "Padang, Sumatra Barat (On-site)",
    period: "SEPTEMBER 2023 — JUNI 2024",
    year: "2023",
    roleType: "Internship | Full Stack Development",
    description:
      "Built reservation and booking systems with Laravel, handling full-stack delivery from database design to production deployment over 10 months.",
    achievements: [
      "Developed a meeting room reservation system from scratch — database schema, REST API, authentication, and responsive UI — used daily by internal teams.",
      "Executed full development lifecycle across design, implementation, and testing using Laravel MVC architecture and MySQL.",
      "Delivered API integrations and booking features through cross-team collaboration, shipping production code over a 10-month engagement.",
    ],
    tech: ["Laravel", "PHP", "MySQL", "HTML", "CSS", "JavaScript"],
  },
];

export default function Experience() {
  const sectionRef = useRef<HTMLElement>(null);
  const viewportRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const activeExp = useMemo(() => experiences[activeIndex], [activeIndex]);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();

      mm.add(DESKTOP_MQ, () => {
        const viewport = viewportRef.current;
        const track = trackRef.current;
        if (!viewport || !track) return () => {};

        const pinScrollPx = () =>
          Math.round(window.innerHeight * (1.6 + experiences.length * 0.4));

        const tl = gsap.fromTo(
          track,
          { y: 0 },
          {
            y: () => -Math.max(0, track.scrollHeight - viewport.clientHeight),
            ease: "none",
            scrollTrigger: {
              trigger: section,
              start: "center center",
              end: () => `+=${pinScrollPx()}`,
              pin: true,
              pinSpacing: true,
              pinType: "transform",
              scrub: 0.38,
              anticipatePin: 1,
              invalidateOnRefresh: true,
              fastScrollEnd: true,
              onUpdate: (self) => {
                const p = self.progress;
                const count = experiences.length;
                const idx =
                  count <= 1
                    ? 0
                    : Math.min(Math.round(p * (count - 1)), count - 1);
                setActiveIndex(idx);
              },
            },
          },
        );

        return () => {
          tl.scrollTrigger?.kill();
        };
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="experience"
      className="experience-section scroll-mt-24 bg-background text-foreground"
      aria-label="Experience"
    >
      <div className="mx-auto w-full max-w-[1920px] px-5 py-16 sm:px-8 sm:py-20 md:px-12 lg:px-14 lg:py-24 xl:px-18 2xl:max-w-none 2xl:pl-24 2xl:pr-24">
        {/* ——— Mobile (< lg): Stacked list ——— */}
        <div className="lg:hidden">
          <div className="flex min-w-0 items-center gap-2 sm:gap-3">
            <span className="shrink-0 font-mono text-[9px] uppercase tracking-[0.28em] text-foreground/55 min-[375px]:text-[10px] sm:text-xs sm:tracking-[0.35em]">
              Experience
            </span>
            <div className="h-px min-w-0 flex-1 bg-border" />
          </div>

          <h2 className="mt-4 text-3xl font-black uppercase leading-[0.95] tracking-tighter text-foreground sm:text-4xl md:text-5xl">
            Experience
          </h2>

          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-foreground/55 sm:text-base md:text-lg">
            Operational roles, processes, and technical outcomes across real
            deployments and production systems.
          </p>

          <div className="mt-12 flex flex-col gap-8 sm:mt-14">
            {experiences.map((exp, index) => (
              <article
                key={exp.id}
                className={`border border-border p-6 md:p-8 rounded-sm transition-colors duration-300 ${index === 0 ? "border-l-2 border-l-foreground/20 bg-muted/40" : "bg-muted/20"}`}
              >
                <div className="flex flex-wrap items-center justify-between gap-2 text-foreground/60 text-xs md:text-sm font-medium mb-4 pb-4 border-b border-border/60">
                  <div className="flex items-center gap-2 text-foreground font-mono text-xs uppercase tracking-widest font-bold">
                    <span>[{exp.id}]</span>
                    <span>—</span>
                    <span>{exp.period}</span>
                  </div>
                  <span className="text-foreground/45 font-mono text-[11px] uppercase tracking-wider">
                    {exp.roleType}
                  </span>
                </div>

                <h3
                  className={`font-black text-foreground tracking-tight leading-tight mb-2 ${index === 0 ? "text-2xl md:text-3xl" : "text-xl md:text-2xl"}`}
                >
                  {exp.title}
                </h3>

                <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-foreground/70 text-xs md:text-sm font-mono uppercase tracking-wider mb-4">
                  <span className="flex items-center gap-1.5 text-foreground/80 font-bold">
                    <Briefcase className="w-3.5 h-3.5 text-foreground/50 shrink-0" />
                    {exp.company}
                  </span>
                  <span className="flex items-center gap-1.5 text-foreground/50">
                    <MapPin className="w-3.5 h-3.5 text-foreground/35 shrink-0" />
                    {exp.location}
                  </span>
                </div>

                <p className="text-foreground/65 text-sm md:text-base leading-relaxed max-w-3xl mb-5">
                  {exp.description}
                </p>

                <div className="mb-5 border-t border-border/50 pt-4">
                  <span className="text-[10px] font-mono uppercase tracking-widest text-foreground/40 block mb-3">
                    Key Outcomes
                  </span>
                  <div className="space-y-2">
                    {exp.achievements.map((item, i) => (
                      <div
                        key={i}
                        className="flex items-start gap-2.5 text-xs sm:text-sm text-foreground/70"
                      >
                        <span
                          className="mt-2 h-1 w-1 shrink-0 rounded-full bg-foreground/40"
                          aria-hidden
                        />
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="flex flex-wrap gap-1.5">
                  {exp.tech.map((tech) => (
                    <span
                      key={tech}
                      className="text-[10px] md:text-xs px-2.5 py-1 bg-foreground/[0.04] text-foreground/55 border border-border/60 font-mono uppercase tracking-wider"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </div>

        {/* ——— Desktop (>= lg): Pinned Left + Scrubbing Right Gallery ——— */}
        <div className="hidden gap-8 lg:flex lg:flex-row lg:items-start lg:gap-12 xl:gap-16">
          {/* Left Column — Header + Timeline */}
          <div className="flex w-full shrink-0 flex-col pt-2 lg:w-[min(100%,380px)] xl:w-[420px]">
            <div className="flex min-w-0 items-center gap-2 sm:gap-3">
              <span className="shrink-0 font-mono text-[9px] uppercase tracking-[0.28em] text-foreground/55 min-[375px]:text-[10px] sm:text-xs sm:tracking-[0.35em]">
                Experience
              </span>
              <div className="h-px min-w-0 flex-1 bg-border" />
            </div>

            <h2 className="mt-5 text-[clamp(2.2rem,4.2vw,4.5rem)] font-black uppercase leading-[0.95] text-foreground tracking-tight">
              Experience
            </h2>

            <p className="mt-4 text-sm text-foreground/55 leading-relaxed max-w-sm lg:text-base">
              Operational roles, processes, and technical outcomes across real
              deployments and production systems.
            </p>

            {/* Timeline */}
            <div className="mt-10 flex flex-col gap-0">
              {experiences.map((exp, index) => {
                const isActive = activeIndex === index;
                return (
                  <div
                    key={exp.id}
                    className="relative flex items-start gap-4 group"
                  >
                    {/* Vertical line + dot */}
                    <div className="relative flex flex-col items-center shrink-0 w-4">
                      {/* Dot */}
                      <span className="relative z-10 mt-1.5 h-3 w-3 rounded-full border-2 border-foreground/20 bg-background">
                        {isActive && (
                          <motion.span
                            layoutId="experience-timeline-dot"
                            className="absolute inset-0.5 rounded-full bg-foreground"
                            transition={{
                              type: "spring",
                              stiffness: 420,
                              damping: 30,
                              mass: 0.6,
                            }}
                          />
                        )}
                      </span>
                      {/* Line connector */}
                      {index < experiences.length - 1 && (
                        <div className="w-px flex-1 bg-border/60 min-h-8" />
                      )}
                    </div>

                    {/* Content */}
                    <div className="pb-6 -mt-0.5 min-w-0">
                      <p
                        className={`font-mono text-[10px] uppercase tracking-[0.2em] transition-colors duration-300 ${isActive ? "text-foreground/70" : "text-foreground/35"}`}
                      >
                        {exp.year}
                      </p>
                      <p
                        className={`mt-0.5 text-sm font-bold tracking-tight transition-colors duration-300 leading-snug ${isActive ? "text-foreground" : "text-foreground/40"}`}
                      >
                        {exp.title}
                      </p>
                      <p
                        className={`mt-0.5 font-mono text-[10px] uppercase tracking-wider transition-colors duration-300 ${isActive ? "text-foreground/50" : "text-foreground/25"}`}
                      >
                        {exp.company}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Period range */}
            <div className="mt-2 flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.25em] text-foreground/30">
              <span>2023</span>
              <div className="h-px flex-1 bg-border/40" />
              <span>Present</span>
            </div>
          </div>

          {/* Right Column: Viewport & Scrub Track */}
          <div className="min-h-0 flex-1">
            <div
              ref={viewportRef}
              className="relative w-full overflow-hidden h-[min(82vh,850px)] rounded-sm"
            >
              <div
                ref={trackRef}
                className="absolute inset-x-0 top-0 flex flex-col gap-6 lg:gap-7 will-change-transform pb-6"
              >
                {experiences.map((exp, index) => {
                  const isActive = activeIndex === index;
                  const isCurrent = index === 0;
                  return (
                    <article
                      key={exp.id}
                      className={`border p-6 md:p-8 rounded-sm transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                        isCurrent
                          ? "border-l-2 border-l-foreground/25 border-t border-r border-b border-border bg-muted/35"
                          : "border-border bg-muted/20"
                      } ${isActive ? "opacity-100 shadow-sm" : "opacity-60"}`}
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2 text-foreground/60 text-xs md:text-sm font-medium mb-4 pb-4 border-b border-border/50">
                        <div className="flex items-center gap-2 text-foreground font-mono text-xs uppercase tracking-widest font-bold">
                          <span className="text-foreground/50">[{exp.id}]</span>
                          <span className="text-foreground/25">—</span>
                          <span>{exp.period}</span>
                        </div>
                        <span className="text-foreground/40 font-mono text-[11px] uppercase tracking-wider">
                          {exp.roleType}
                        </span>
                      </div>

                      <h3
                        className={`font-black text-foreground tracking-tight leading-tight mb-2 ${isCurrent ? "text-2xl md:text-3xl lg:text-4xl" : "text-xl md:text-2xl lg:text-3xl"}`}
                      >
                        {exp.title}
                      </h3>

                      <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-foreground/70 text-xs md:text-sm font-mono uppercase tracking-wider mb-4">
                        <span className="flex items-center gap-1.5 text-foreground/80 font-bold">
                          <Briefcase className="w-3.5 h-3.5 text-foreground/50 shrink-0" />
                          {exp.company}
                        </span>
                        <span className="flex items-center gap-1.5 text-foreground/50">
                          <MapPin className="w-3.5 h-3.5 text-foreground/35 shrink-0" />
                          {exp.location}
                        </span>
                      </div>

                      <p className="text-foreground/65 text-sm md:text-base leading-relaxed max-w-3xl mb-5">
                        {exp.description}
                      </p>

                      {/* Achievements — flattened, no nested card */}
                      <div className="mb-5 border-t border-border/40 pt-4">
                        <span className="text-[10px] font-mono uppercase tracking-widest text-foreground/35 block mb-3">
                          Key Outcomes
                        </span>
                        <div className="space-y-2.5">
                          {exp.achievements.map((item, i) => (
                            <div
                              key={i}
                              className="flex items-start gap-2.5 text-xs sm:text-sm text-foreground/70"
                            >
                              <span
                                className="mt-[7px] h-1 w-1 shrink-0 rounded-full bg-foreground/40"
                                aria-hidden
                              />
                              <span className="leading-relaxed">{item}</span>
                            </div>
                          ))}
                        </div>
                      </div>

                      <div className="flex flex-wrap gap-1.5">
                        {exp.tech.map((tech) => (
                          <span
                            key={tech}
                            className="text-[10px] md:text-xs px-2.5 py-1 bg-foreground/[0.04] text-foreground/55 border border-border/50 font-mono uppercase tracking-wider transition-colors"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </article>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
