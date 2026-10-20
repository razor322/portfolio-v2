"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
    gsap.registerPlugin(ScrollTrigger);
}

export function useGSAP(
    animationFn: () => void,
    dependencies: any[] = [],
    customScope?: React.RefObject<Element | null>
) {
    const defaultScope = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const targetRef = customScope ?? defaultScope;
        const scopeEl = targetRef.current;

        const ctx = gsap.context(() => {
            animationFn();
        }, scopeEl ?? undefined);

        return () => {
            ctx.revert();
        };
    }, dependencies);

    return defaultScope;
}
