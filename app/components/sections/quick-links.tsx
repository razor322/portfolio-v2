"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  FileText,
  ExternalLink,
  Linkedin,
  Github,
  Mail,
  ChevronDown,
  Sparkles,
} from "lucide-react";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

const interests = [
  "Studying timeless brand design (Linear, Airbnb).",
  "Story-driven AAA games & cinema (RDR2, Interstellar).",
  "Custom mechanical keyboards.",
  "Cat George & Sunday runs.",
];

const narrativeAccordion = [
  {
    num: "01",
    tag: "WHAT I DO",
    title: "Product Design, Web, Mobile & AI Engineering",
    content: (
      <p className="pt-2 text-foreground/75 text-xs sm:text-sm leading-relaxed">
        Shipped 7+ production apps across web, mobile, and AI using 15+
        technologies including Next.js, Flutter, React, TypeScript, Laravel, and
        Docker.
      </p>
    ),
  },
  {
    num: "02",
    tag: "NOW",
    title: "Software Engineer at Halcom & Building Concepts",
    content: (
      <p className="pt-2 text-foreground/75 text-xs sm:text-sm leading-relaxed">
        Building full-stack features &amp; AI workflows at Halcom. On the side,
        exploring scalable concepts like Zenith inspired by Linear and Stripe.
      </p>
    ),
  },
  {
    num: "03",
    tag: "HOW IT STARTED",
    title: "Curiosity & Hands-On Engineering",
    content: (
      <p className="pt-2 text-foreground/75 text-xs sm:text-sm leading-relaxed">
        D-IV Software Engineering graduate from Politeknik Negeri Padang —
        focusing on shipping real production systems and learning fast.
      </p>
    ),
  },
  {
    num: "04",
    tag: "THINGS & INSPIRATION",
    title: "Interests Outside of Code",
    content: (
      <div className="pt-2">
        <ul className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
          {interests.map((item, idx) => (
            <li
              key={idx}
              className="flex items-start gap-2 text-foreground/75 text-xs"
            >
              <span className="text-foreground/40 font-mono text-xs shrink-0 select-none">
                ›
              </span>
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>
    ),
  },
];

export default function QuickLinks() {
  const sectionRef = useRef<HTMLElement>(null);
  const [openIdx, setOpenIdx] = useState<number | null>(0); // Item 0 ("What I do") open by default

  useEffect(() => {
    if (!sectionRef.current) return;

    const ctx = gsap.context(() => {
      const root = sectionRef.current;
      if (!root) return;

      gsap.from(".quick-links-anim", {
        scrollTrigger: {
          trigger: root,
          start: "top 80%",
        },
        y: 35,
        opacity: 0,
        duration: 0.7,
        stagger: 0.12,
        ease: "power2.out",
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const toggleAccordion = (index: number) => {
    setOpenIdx(openIdx === index ? null : index);
  };

  return (
    <section
      ref={sectionRef}
      id="resources"
      className="relative scroll-mt-24 bg-background py-16 sm:py-20 md:py-24 lg:py-28 overflow-hidden border-t border-border/50"
    >
      <div className="w-full max-w-[1920px] mx-auto px-4 sm:px-6 md:px-12 lg:px-20 xl:px-20">
        {/* Section Header */}
        <div className="mb-10 md:mb-14 space-y-3">
          <div className="flex min-w-0 items-center gap-2 sm:gap-3">
            <span className="stats-anim shrink-0 font-mono text-[9px] uppercase tracking-[0.28em] text-foreground/55 min-[375px]:text-[10px] sm:text-xs sm:tracking-[0.35em]">
              Overview
            </span>
            <div className="h-px max-w-lg flex-1 bg-border" />
          </div>

          <h2 className="quick-links-anim text-[clamp(2rem,4.5vw,4.5rem)] font-black uppercase leading-[0.9] tracking-tight text-foreground">
            Insights &amp; Resources
          </h2>

          <p className="quick-links-anim max-w-3xl text-sm sm:text-base text-foreground/70 leading-relaxed font-light italic">
            &quot;A deeper look into my development philosophy, personal
            journey, and key resources.&quot;
          </p>
        </div>

        {/* 2-Column Grid: FAQ Left + Documents & Quick Links Right (Strictly Aligned) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          {/* Left Column (7 Cols): Interactive Profile & FAQ Accordion */}
          <div className="lg:col-span-7 space-y-3 quick-links-anim flex flex-col justify-between">
            <div className="font-mono text-xs uppercase tracking-[0.25em] text-foreground/45 mb-1 block">
              INTERACTIVE PROFILE &amp; FAQ
            </div>

            <div className="space-y-3 flex-1 flex flex-col justify-between">
              {narrativeAccordion.map((item, idx) => {
                const isOpen = openIdx === idx;
                return (
                  <div
                    key={item.tag}
                    className={`border border-border rounded-xl transition-all duration-300 overflow-hidden ${
                      isOpen
                        ? "bg-muted/40 border-foreground/30 shadow-xs"
                        : "bg-muted/10 hover:bg-muted/20"
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => toggleAccordion(idx)}
                      className="w-full text-left p-4 sm:p-5 flex items-center justify-between gap-4 outline-none focus-visible:ring-2 focus-visible:ring-ring"
                      aria-expanded={isOpen}
                    >
                      <div className="space-y-1">
                        <div className="flex items-center gap-2 text-[10px] font-mono uppercase tracking-[0.25em] text-foreground/50">
                          <span>{item.num}</span>
                          <span>/</span>
                          <span className="font-bold text-foreground/70">
                            {item.tag}
                          </span>
                        </div>
                        <h3 className="font-mono text-xs sm:text-sm font-bold uppercase text-foreground tracking-wider leading-snug">
                          {item.title}
                        </h3>
                      </div>

                      <div
                        className={`p-1.5 rounded-full border border-border bg-background/60 shrink-0 transition-transform duration-300 ${
                          isOpen ? "rotate-180 bg-muted" : "rotate-0"
                        }`}
                      >
                        <ChevronDown className="w-4 h-4 text-foreground/70" />
                      </div>
                    </button>

                    {isOpen && (
                      <div className="px-4 pb-4 sm:px-5 sm:pb-5 border-t border-border/40 animate-in fade-in slide-in-from-top-2 duration-200">
                        {item.content}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right Column (5 Cols): Documents & Quick Links Card */}
          <div className="lg:col-span-5 space-y-3 quick-links-anim flex flex-col">
            <div className="font-mono text-xs uppercase tracking-[0.25em] text-foreground/45 mb-1 block">
              RESOURCES &amp; LINKS
            </div>

            {/* Documents & Quick Links Card (Stretched to match Left Height) */}
            <div className="p-5 sm:p-6 md:p-7 rounded-xl border border-border bg-muted/20 backdrop-blur-sm flex-1 flex flex-col justify-between">
              {/* Top Section */}
              <div className="space-y-4">
                <div className="font-mono text-xs uppercase tracking-[0.25em] text-foreground/50 font-semibold flex items-center justify-between">
                  <span>DOCUMENTS &amp; QUICK LINKS</span>
                  <Sparkles className="w-4 h-4 text-foreground/40" />
                </div>

                <div className="flex flex-col gap-3">
                  <a
                    href="https://bit.ly/portofolio_gybran"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between p-3.5 sm:p-4 rounded-lg border border-border bg-background/80 hover:bg-muted hover:border-foreground/30 font-mono text-xs uppercase tracking-wider font-bold text-foreground transition-all group"
                  >
                    <span className="flex items-center gap-3">
                      <FileText className="w-4 h-4 text-foreground/70" />
                      CURRICULUM VITAE
                    </span>
                    <ExternalLink className="w-4 h-4 text-foreground/40 group-hover:text-foreground group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
                  </a>

                  <a
                    href="https://bit.ly/portofolio_gybran"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between p-3.5 sm:p-4 rounded-lg border border-border bg-background/80 hover:bg-muted hover:border-foreground/30 font-mono text-xs uppercase tracking-wider font-bold text-foreground transition-all group"
                  >
                    <span className="flex items-center gap-3">
                      <ExternalLink className="w-4 h-4 text-foreground/70" />
                      PORTFOLIO DECK
                    </span>
                    <ExternalLink className="w-4 h-4 text-foreground/40 group-hover:text-foreground group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
                  </a>

                  <a
                    href="https://dev-portofolio-gybran.vercel.app/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between p-3.5 sm:p-4 rounded-lg border border-border bg-background/80 hover:bg-muted hover:border-foreground/30 font-mono text-xs uppercase tracking-wider font-bold text-foreground transition-all group"
                  >
                    <span className="flex items-center gap-3">
                      <ExternalLink className="w-4 h-4 text-foreground/70" />
                      PORTFOLIO WEB
                    </span>
                    <ExternalLink className="w-4 h-4 text-foreground/40 group-hover:text-foreground group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
                  </a>
                </div>
              </div>

              {/* Bottom Section */}
              <div className="pt-6">
                <div className="h-px w-full bg-border mb-4" />

                <div className="flex flex-col gap-3 font-mono text-xs text-foreground/65">
                  <a
                    href="https://linkedin.com/in/gybrannauval1309"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 hover:text-foreground transition-colors group"
                  >
                    <Linkedin className="w-4 h-4 text-foreground/50 shrink-0 group-hover:text-foreground transition-colors" />
                    <span className="truncate">
                      linkedin.com/in/gybrannauval1309
                    </span>
                  </a>
                  <a
                    href="https://github.com/razor322"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 hover:text-foreground transition-colors group"
                  >
                    <Github className="w-4 h-4 text-foreground/50 shrink-0 group-hover:text-foreground transition-colors" />
                    <span className="truncate">github.com/razor322</span>
                  </a>
                  <a
                    href="mailto:nauvalgybran@gmail.com"
                    className="flex items-center gap-3 hover:text-foreground transition-colors group"
                  >
                    <Mail className="w-4 h-4 text-foreground/50 shrink-0 group-hover:text-foreground transition-colors" />
                    <span className="truncate">nauvalgybran@gmail.com</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
