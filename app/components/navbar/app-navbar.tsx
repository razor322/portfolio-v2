"use client";

import Link from "next/link";
import {
  ArrowUpRight,
  Github,
  Instagram,
  Linkedin,
  Mail,
  Moon,
  Sun,
  X,
} from "lucide-react";
import { useTheme } from "next-themes";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";

/** Past this scroll offset the navbar gets a solid frosted surface; at the top it stays transparent. */
const NAV_SOLID_BG_SCROLL_PX = 24;

/** Match Tailwind `lg:` — desktop projects gallery / pin behavior. */
const NAV_PROJECTS_SUPPRESS_MQ = "(min-width: 1024px)";

const navItems = [
  { name: "ABOUT", href: "/#about", num: "01", desc: "Bio & Tech Matrix" },
  {
    name: "INSIGHTS",
    href: "/#resources",
    num: "02",
    desc: "Overview & Philosophy",
  },
  { name: "SKILLS", href: "/#skills", num: "03", desc: "Core Capabilities" },
  {
    name: "PROJECTS",
    href: "/#projects",
    num: "04",
    desc: "Selected Work & Systems",
  },
  {
    name: "EXPERIENCE",
    href: "/#experience",
    num: "05",
    desc: "Career & Roles Log",
  },
  { name: "CONTACT", href: "/#contact", num: "06", desc: "Get In Touch" },
];

const socialLinks = [
  {
    name: "GitHub",
    href: "https://github.com/razor322",
    icon: Github,
    label: "github.com/razor322",
  },
  {
    name: "LinkedIn",
    href: "https://linkedin.com/in/gybrannauval1309",
    icon: Linkedin,
    label: "linkedin.com/in/gybrannauval1309",
  },
  {
    name: "Instagram",
    href: "https://instagram.com/gybranz_32",
    icon: Instagram,
    label: "@gybranz_32",
  },
  {
    name: "Email",
    href: "mailto:nauvalgybran@gmail.com",
    icon: Mail,
    label: "nauvalgybran@gmail.com",
  },
];

export default function AppNavbar() {
  const { resolvedTheme, setTheme } = useTheme();
  const pathname = usePathname();
  const isProjectDetailPage =
    pathname.startsWith("/projects/") && pathname !== "/projects";
  const navRef = useRef<HTMLElement | null>(null);
  const [currentTime, setCurrentTime] = useState("");
  const [menuOpen, setMenuOpen] = useState(false);
  const [navHidden, setNavHidden] = useState(false);
  const [navSolidBg, setNavSolidBg] = useState(false);
  const [themeReady, setThemeReady] = useState(false);

  /** Home `#projects` visible on lg+: do not reveal navbar on scroll-up (immersive scrub section). */
  const projectsNavRevealSuppressedRef = useRef(false);

  useEffect(() => {
    setThemeReady(true);
  }, []);

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      const days = ["SUN", "MON", "TUE", "WED", "THU", "FRI", "SAT"];
      const day = days[now.getDay()];
      const hours = now.getHours();
      const minutes = now.getMinutes();
      const ampm = hours >= 12 ? "P.M" : "A.M";
      const displayHours = hours % 12 || 12;
      const displayMinutes = minutes.toString().padStart(2, "0");
      setCurrentTime(`${day} ${displayHours}:${displayMinutes} ${ampm}`);
    };

    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  // Lock body scroll when menu is open & close on ESC
  useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && menuOpen) {
        setMenuOpen(false);
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [menuOpen]);

  // On home (lg+), while #projects intersects the viewport: keep scroll-up from revealing the bar.
  useEffect(() => {
    if (pathname !== "/") {
      projectsNavRevealSuppressedRef.current = false;
      return;
    }

    if (
      typeof window === "undefined" ||
      typeof IntersectionObserver === "undefined"
    ) {
      return;
    }

    const section = document.getElementById("projects");
    if (!section) {
      projectsNavRevealSuppressedRef.current = false;
      return;
    }

    const mq = window.matchMedia(NAV_PROJECTS_SUPPRESS_MQ);

    const sync = (isIntersecting: boolean) => {
      projectsNavRevealSuppressedRef.current = mq.matches && isIntersecting;
    };

    const io = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) return;
        sync(entry.isIntersecting);
      },
      { threshold: [0, 0.02, 0.08, 0.15, 0.3], rootMargin: "0px" },
    );

    io.observe(section);

    const onMq = () => {
      if (!mq.matches) {
        projectsNavRevealSuppressedRef.current = false;
        return;
      }
      const r = section.getBoundingClientRect();
      const vh = window.innerHeight;
      const intersects = r.bottom > 0 && r.top < vh;
      sync(intersects);
    };

    mq.addEventListener("change", onMq);
    onMq();

    return () => {
      mq.removeEventListener("change", onMq);
      io.disconnect();
      projectsNavRevealSuppressedRef.current = false;
    };
  }, [pathname]);

  // Hide navbar on scroll down, show on scroll up; solid bar only after leaving the top
  useEffect(() => {
    let lastY = window.scrollY;
    setNavSolidBg(lastY > NAV_SOLID_BG_SCROLL_PX);

    const onScroll = () => {
      const currentY = window.scrollY;
      setNavSolidBg(currentY > NAV_SOLID_BG_SCROLL_PX);
      if (menuOpen) return; // don't hide while overlay is open

      if (currentY > lastY && currentY > 80) {
        setNavHidden(true);
      } else if (currentY < lastY) {
        if (!projectsNavRevealSuppressedRef.current) {
          setNavHidden(false);
        }
      }
      lastY = currentY;
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [menuOpen]);

  useEffect(() => {
    setNavSolidBg(window.scrollY > NAV_SOLID_BG_SCROLL_PX);
  }, [pathname]);

  useEffect(() => {
    const applyHeaderHeight = () => {
      const nav = navRef.current;
      if (!nav) return;
      const height = Math.ceil(nav.getBoundingClientRect().height);
      document.documentElement.style.setProperty(
        "--app-header-h",
        `${height}px`,
      );
    };

    applyHeaderHeight();
    window.addEventListener("resize", applyHeaderHeight, { passive: true });

    const nav = navRef.current;
    let observer: ResizeObserver | null = null;
    if (nav && typeof ResizeObserver !== "undefined") {
      observer = new ResizeObserver(() => applyHeaderHeight());
      observer.observe(nav);
    }

    return () => {
      window.removeEventListener("resize", applyHeaderHeight);
      observer?.disconnect();
    };
  }, []);



  const topTextClass = isProjectDetailPage
    ? "text-white/85"
    : "text-foreground/70";
  const topButtonClass = isProjectDetailPage
    ? "border-white/25 bg-white/10 text-white/90 hover:border-white/40 hover:bg-white/15"
    : "border-border bg-background text-foreground/80 hover:border-foreground/20 hover:bg-muted";
  const menuBarClass = isProjectDetailPage ? "bg-white" : "bg-foreground";
  const themeToggleClass = topButtonClass;

  /** Full-width default at the top of the page (no glass, no bar line). */
  const navSurfaceTopClass = "border-0 bg-transparent backdrop-blur-none";
  /** After scrolling: frosted glass only — no `border-b`. */
  const navSurfaceGlassClass = isProjectDetailPage
    ? "border-0 bg-black/45 backdrop-blur-xl backdrop-saturate-150"
    : "border-0 bg-background/65 backdrop-blur-xl backdrop-saturate-150";
  const navSurfaceClass = navSolidBg
    ? navSurfaceGlassClass
    : navSurfaceTopClass;

  return (
    <>
      <nav
        ref={navRef}
        data-shoot-ui="1"
        className={`fixed top-0 z-50 flex w-full min-w-0 items-center justify-between gap-2 py-2 pl-4 pr-3 will-change-transform transition-[transform,opacity,background-color,border-color] duration-350 ease-[cubic-bezier(0.22,1,0.36,1)] sm:gap-3 sm:py-3 sm:px-8 md:px-12 lg:px-20 ${navSurfaceClass} ${navHidden && !menuOpen ? "-translate-y-full opacity-0" : "translate-y-0 opacity-100"}`}
      >
        {/* Left - Logo */}
        <Link
          href="/"
          aria-label="Go to home"
          className="inline-flex min-w-0 shrink items-center group"
        >
          <span
            className={`${topTextClass} truncate font-semibold leading-[0.88] tracking-[-0.03em] text-[clamp(0.72rem,3.2vw,0.95rem)] sm:text-[clamp(0.78rem,1.35vw,0.95rem)] group-hover:text-foreground transition-colors`}
          >
            Gybran Nauval
          </span>
        </Link>

        {/* Right Side - Theme Toggle & Hamburger */}
        <div className="flex min-w-0 shrink-0 items-center gap-1.5 sm:gap-2 md:gap-2.5">

          <button
            type="button"
            onClick={() =>
              setTheme(resolvedTheme === "dark" ? "light" : "dark")
            }
            className={`inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border transition-colors ${themeToggleClass}`}
            aria-label={
              themeReady
                ? resolvedTheme === "dark"
                  ? "Switch to light theme"
                  : "Switch to dark theme"
                : "Toggle color theme"
            }
          >
            {themeReady ? (
              resolvedTheme === "dark" ? (
                <Sun className="h-4 w-4" aria-hidden />
              ) : (
                <Moon className="h-4 w-4" aria-hidden />
              )
            ) : (
              <Moon className="h-4 w-4 opacity-0" aria-hidden />
            )}
          </button>

          {/* Menu Toggle Button */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className={`relative z-60 flex h-9 w-9 shrink-0 flex-col items-center justify-center gap-[5px] rounded-lg border transition-colors ${topButtonClass}`}
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={menuOpen}
          >
            <span
              className={`block w-4 h-[1.5px] ${menuBarClass} transition-all duration-300 origin-center ${
                menuOpen ? "rotate-45 translate-y-[6.5px]" : ""
              }`}
            />
            <span
              className={`block w-4 h-[1.5px] ${menuBarClass} transition-all duration-300 ${
                menuOpen ? "opacity-0 scale-x-0" : "opacity-100"
              }`}
            />
            <span
              className={`block w-4 h-[1.5px] ${menuBarClass} transition-all duration-300 origin-center ${
                menuOpen ? "-rotate-45 -translate-y-[6.5px]" : ""
              }`}
            />
          </button>
        </div>
      </nav>

      {/* Full-Screen Modern Menu Overlay */}
      <div
        data-shoot-ui="1"
        className={`fixed inset-0 z-55 overflow-y-auto overscroll-contain transition-all duration-500 ${
          menuOpen
            ? "opacity-100 pointer-events-auto visible"
            : "opacity-0 pointer-events-none invisible"
        }`}
        role="dialog"
        aria-modal="true"
        aria-label="Navigation menu"
      >
        {/* Backdrop Glass */}
        <div
          className="fixed inset-0 bg-background/95 backdrop-blur-2xl transition-opacity duration-500"
          onClick={() => setMenuOpen(false)}
        />

        {/* Ambient Subtle Gradients */}
        <div className="pointer-events-none fixed -top-32 -left-32 h-96 w-96 rounded-full bg-foreground/[0.03] blur-[100px]" />
        <div className="pointer-events-none fixed -bottom-32 -right-32 h-96 w-96 rounded-full bg-foreground/[0.03] blur-[100px]" />

        {/* Menu Container */}
        <div className="relative min-h-screen w-full flex flex-col justify-between p-5 sm:p-8 md:p-12 lg:px-20 lg:py-14 max-w-[1920px] mx-auto z-10">
          {/* Top Bar inside Menu */}
          <div className="flex items-center justify-between w-full border-b border-border/40 pb-5">
            <Link
              href="/"
              onClick={() => setMenuOpen(false)}
              className="inline-flex items-center gap-2 group"
            >
              <span className="h-2 w-2 rounded-full bg-primary" />
              <span className="font-mono text-xs uppercase tracking-[0.25em] text-foreground/80 group-hover:text-foreground transition-colors">
                GYBRAN NAUVAL · PORTFOLIO
              </span>
            </Link>

            <button
              onClick={() => setMenuOpen(false)}
              className="group inline-flex items-center gap-2 rounded-lg border border-border px-3 py-1.5 text-xs font-mono uppercase tracking-wider text-foreground/70 hover:border-foreground/40 hover:text-foreground hover:bg-muted transition-all"
              aria-label="Close menu"
            >
              <span>CLOSE</span>
              <X className="h-3.5 w-3.5 transition-transform group-hover:rotate-90" />
            </button>
          </div>

          {/* Center Main Content Grid */}
          <div className="my-auto py-10 sm:py-12 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
            {/* Left Column: Primary Navigation List */}
            <div className="lg:col-span-7 xl:col-span-8 flex flex-col space-y-1 sm:space-y-2">
              <span className="font-mono text-[10px] uppercase tracking-[0.35em] text-foreground/40 mb-3 block">
                [ NAVIGATION // DIRECTORY ]
              </span>

              {navItems.map((item, i) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                  className={`group relative flex items-baseline justify-between py-2 sm:py-3 border-b border-border/30 transition-all duration-300 ${
                    menuOpen
                      ? "opacity-100 translate-x-0"
                      : "opacity-0 -translate-x-6"
                  }`}
                  style={{
                    transitionDelay: menuOpen ? `${120 + i * 50}ms` : "0ms",
                  }}
                >
                  <div className="flex items-baseline gap-3 sm:gap-6">
                    <span className="font-mono text-xs sm:text-sm text-foreground/35 group-hover:text-primary transition-colors">
                      {item.num}
                    </span>
                    <span className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black uppercase tracking-tight text-foreground/75 group-hover:text-foreground group-hover:translate-x-2 transition-all duration-300">
                      {item.name}
                    </span>
                  </div>

                  <div className="hidden sm:flex items-center gap-3">
                    <span className="font-mono text-xs text-foreground/40 group-hover:text-foreground/70 transition-colors">
                      {item.desc}
                    </span>
                    <ArrowUpRight className="h-4 w-4 text-foreground/30 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300" />
                  </div>
                </Link>
              ))}
            </div>

            {/* Right Column: Secondary Actions, Socials & Live Info */}
            <div
              className={`lg:col-span-5 xl:col-span-4 flex flex-col space-y-8 transition-all duration-500 ${
                menuOpen
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-6"
              }`}
              style={{ transitionDelay: menuOpen ? "320ms" : "0ms" }}
            >
              {/* Quick Actions Card */}
              <div className="rounded-xl border border-border/60 bg-muted/30 p-5 sm:p-6 space-y-4">
                <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-foreground/45 block">
                  Quick Access
                </span>

                <div className="grid grid-cols-1 gap-2.5">
                  <Link
                    href="/projects"
                    onClick={() => setMenuOpen(false)}
                    className="group flex items-center justify-between rounded-lg border border-border/60 bg-background px-4 py-3 text-xs font-semibold uppercase tracking-wider text-foreground hover:border-foreground/30 hover:bg-muted transition-all"
                  >
                    <span>View All Projects</span>
                    <ArrowUpRight className="h-4 w-4 text-foreground/50 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </Link>

                  <Link
                    href="/#contact"
                    onClick={() => setMenuOpen(false)}
                    className="group flex items-center justify-between rounded-lg bg-foreground px-4 py-3 text-xs font-semibold uppercase tracking-wider text-background hover:bg-foreground/85 transition-all"
                  >
                    <span>Start a Project</span>
                    <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </Link>
                </div>
              </div>

              {/* Connect & Socials */}
              <div className="space-y-3">
                <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-foreground/45 block">
                  Connect &amp; Follow
                </span>

                <div className="grid grid-cols-2 gap-2">
                  {socialLinks.map((soc) => {
                    const Icon = soc.icon;
                    return (
                      <a
                        key={soc.name}
                        href={soc.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group flex items-center gap-2.5 rounded-lg border border-border/50 bg-background/50 px-3 py-2.5 text-xs text-foreground/70 hover:border-foreground/30 hover:text-foreground hover:bg-muted transition-all"
                      >
                        <Icon className="h-3.5 w-3.5 shrink-0 text-foreground/50 group-hover:text-foreground transition-colors" />
                        <span className="truncate font-mono text-[11px] uppercase tracking-wider">
                          {soc.name}
                        </span>
                      </a>
                    );
                  })}
                </div>
              </div>

              {/* Status / Availability */}
              <div className="border-t border-border/40 pt-4 flex flex-col gap-2">
                <div className="flex items-center gap-2">
                  <span className="relative flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
                  </span>
                  <span className="font-mono text-[11px] uppercase tracking-wider text-foreground/70">
                    Available for full-time &amp; contract
                  </span>
                </div>
                <p className="font-mono text-[10px] uppercase tracking-widest text-foreground/40 pl-4">
                  Padang, Indonesia · GMT+7
                </p>
              </div>
            </div>
          </div>

          {/* Bottom Bar inside Menu */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-3 border-t border-border/40 pt-5 text-xs font-mono text-foreground/40">
            <span className="tracking-wider">
              © {new Date().getFullYear()} GYBRAN NAUVAL
            </span>
            <span className="tracking-widest uppercase tabular-nums">
              {currentTime}
            </span>
          </div>
        </div>
      </div>
    </>
  );
}