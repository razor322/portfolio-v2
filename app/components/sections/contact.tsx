"use client";

import { useRef, useState } from "react";
import { useGSAP } from "@/app/hooks/useGSAP";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Mail, Github, Linkedin, Instagram, ArrowUpRight, Copy, Check, MessageSquare, FileText } from "lucide-react";

if (typeof window !== "undefined") {
    gsap.registerPlugin(ScrollTrigger);
}

export default function Contact() {
    const [copied, setCopied] = useState(false);
    const emailRef = useRef<HTMLAnchorElement>(null);

    const socialLinks = [
        { name: "GitHub", icon: Github, url: "https://github.com/razor322" },
        { name: "LinkedIn", icon: Linkedin, url: "https://www.linkedin.com/in/gybrannauval1309/" },
        { name: "Instagram", icon: Instagram, url: "https://www.instagram.com/gybranz_32/" },
        { name: "Portfolio Deck", icon: FileText, url: "https://bit.ly/portofolio_gybran" },
    ];

    const copyEmail = (e: React.MouseEvent) => {
        e.preventDefault();
        navigator.clipboard.writeText("nauvalgybran@gmail.com");
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    const containerRef = useGSAP(() => {
        const tl = gsap.timeline({
            scrollTrigger: {
                trigger: containerRef.current,
                start: "top 70%",
                end: "bottom 80%",
            }
        });

        tl.from(".contact-header-text", {
            y: 100,
            opacity: 0,
            duration: 1,
            stagger: 0.15,
            ease: "power4.out"
        });

        tl.from(".contact-content", {
            y: 30,
            opacity: 0,
            duration: 0.8,
            stagger: 0.1,
            ease: "power2.out"
        }, "-=0.5");

        tl.from(".email-card", {
            scale: 0.9,
            opacity: 0,
            duration: 0.8,
            ease: "back.out(1.2)"
        }, "-=0.6");

        const emailCard = emailRef.current;
        if (emailCard) {
            emailCard.addEventListener("mouseenter", () => {
                gsap.to(emailCard, { scale: 1.02, duration: 0.3, ease: "power2.out" });
                gsap.to(".email-icon", { x: 5, y: -5, duration: 0.3 });
            });
            emailCard.addEventListener("mouseleave", () => {
                gsap.to(emailCard, { scale: 1, duration: 0.3, ease: "power2.out" });
                gsap.to(".email-icon", { x: 0, y: 0, duration: 0.3 });
            });
        }
    }, []);

    return (
        <section ref={containerRef} id="contact" className="contact-section relative w-full py-24 md:py-32 bg-background overflow-hidden">
            {/* Background Atmosphere */}
            <div className="absolute top-0 right-0 w-[520px] h-[520px] bg-foreground/4 blur-[110px] rounded-full pointer-events-none" />
            <div className="absolute bottom-0 left-0 w-[420px] h-[420px] bg-foreground/3 blur-[100px] rounded-full pointer-events-none" />

            <div className="max-w-[1920px] mx-auto px-4 sm:px-6 md:px-12 lg:px-20 relative z-10">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-start">
                    
                    {/* Left Column: Heading & Context */}
                    <div className="space-y-8 md:space-y-12">
                        <div className="space-y-2 overflow-hidden">
                            <div className="overflow-hidden">
                                <span className="contact-header-text block text-xs uppercase tracking-[0.3em] text-foreground/45 font-medium mb-4">
                                    Let&apos;s talk
                                </span>
                            </div>
                            <div className="overflow-hidden">
                                <h2 className="contact-header-text block text-[clamp(3.5rem,9vw,8rem)] font-black uppercase leading-[0.9] text-foreground">
                                    Contact
                                </h2>
                            </div>
                        </div>

                        <div className="space-y-8 max-w-md">
                            <p className="contact-content text-base sm:text-lg text-foreground/65 leading-relaxed font-light">
                                &quot;Let&apos;s build something thoughtful, useful, and ready to ship. If you have a project, role, or collaboration in mind, send me a message and I will get back to you.&quot;
                            </p>

                            {/* Primary Action Buttons */}
                            <div className="contact-content flex flex-wrap gap-3">
                                <a
                                    href="mailto:nauvalgybran@gmail.com"
                                    className="inline-flex items-center gap-2 px-5 py-3 rounded-full border border-foreground bg-foreground text-background font-mono text-xs uppercase tracking-widest hover:bg-foreground/85 transition-colors"
                                >
                                    <Mail className="w-4 h-4" />
                                    <span>Send an Email</span>
                                </a>
                                <a
                                    href="https://wa.me/6281371861309"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex items-center gap-2 px-5 py-3 rounded-full border border-border bg-muted/40 text-foreground font-mono text-xs uppercase tracking-widest hover:bg-muted hover:border-foreground/30 transition-colors"
                                >
                                    <MessageSquare className="w-4 h-4 text-emerald-500" />
                                    <span>WhatsApp</span>
                                </a>
                            </div>

                            {/* Social Icons */}
                            <div className="contact-content flex gap-3 pt-2">
                                {socialLinks.map((link) => (
                                    <a 
                                        key={link.name}
                                        href={link.url}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="group flex items-center justify-center w-11 h-11 rounded-full border border-border bg-muted/30 hover:bg-foreground hover:border-transparent transition-all duration-300"
                                        aria-label={link.name}
                                        title={link.name}
                                    >
                                        <link.icon className="w-4 h-4 text-foreground/60 group-hover:text-background transition-colors duration-300" />
                                    </a>
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* Right Column: Interactive Email Card */}
                    <div className="w-full h-full flex flex-col justify-center lg:pt-12">
                        <a 
                            ref={emailRef}
                            href="mailto:nauvalgybran@gmail.com"
                            className="email-card group relative block w-full h-[280px] lg:h-[380px] overflow-hidden bg-transparent border-t border-border hover:border-foreground/50 transition-colors duration-500 pt-8 sm:pt-12"
                        >
                            <div className="relative h-full flex flex-col justify-between z-10 px-2 sm:px-0">
                                <div className="flex justify-between items-start">
                                    <div className="p-0">
                                        <Mail className="w-8 h-8 text-foreground/50 group-hover:text-foreground transition-colors duration-500" />
                                    </div>
                                    <div className="email-icon">
                                        <ArrowUpRight className="w-8 h-8 text-foreground/35 group-hover:text-foreground group-hover:rotate-45 transition-all duration-300" />
                                    </div>
                                </div>

                                <div>
                                    <span className="text-xs uppercase tracking-[0.2em] text-foreground/45 mb-4 block">Drop me a line</span>
                                    <h3 className="flex flex-col text-xl sm:text-3xl md:text-4xl lg:text-3xl xl:text-4xl font-black uppercase text-foreground mb-8 leading-[0.9]">
                                        <span>nauvalgybran</span>
                                        <span className="text-foreground/50">@gmail.com</span>
                                    </h3>
                                    
                                    <button 
                                        onClick={copyEmail}
                                        className="inline-flex items-center gap-3 text-sm uppercase tracking-wider text-foreground/50 hover:text-foreground transition-all group/btn"
                                    >
                                        {copied ? (
                                            <>
                                                <Check className="w-4 h-4 text-emerald-400" />
                                                <span className="text-emerald-400">Email Copied</span>
                                            </>
                                        ) : (
                                            <>
                                                <Copy className="w-4 h-4" />
                                                <span className="group-hover/btn:underline decoration-foreground/30 underline-offset-4">Copy Address</span>
                                            </>
                                        )}
                                    </button>
                                </div>
                            </div>
                        </a>
                    </div>

                </div>
            </div>
        </section>
    );
}
