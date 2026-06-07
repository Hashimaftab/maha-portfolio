"use client";

import { useEffect, type RefObject } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export function useScrollReveal(
  selector: string,
  options?: {
    y?: number;
    stagger?: number;
    start?: string;
  }
) {
  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReducedMotion) return;

    const elements = document.querySelectorAll(selector);
    if (!elements.length) return;

    const ctx = gsap.context(() => {
      gsap.from(elements, {
        opacity: 0,
        y: options?.y ?? 40,
        duration: 0.7,
        stagger: options?.stagger ?? 0.1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: elements[0]?.parentElement ?? elements[0],
          start: options?.start ?? "top 85%",
          once: true,
          toggleActions: "play none none none",
        },
      });
    });

    return () => ctx.revert();
  }, [selector, options?.y, options?.stagger, options?.start]);
}

export function useParallax(ref: RefObject<HTMLElement | null>, speed = 0.3) {
  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.to(el, {
        y: () => speed * 100,
        ease: "none",
        scrollTrigger: {
          trigger: el,
          start: "top bottom",
          end: "bottom top",
          scrub: true,
        },
      });
    });

    return () => ctx.revert();
  }, [ref, speed]);
}

export function useTimelineDraw(
  lineRef: RefObject<HTMLElement | null>,
  itemsRef: RefObject<HTMLElement | null>
) {
  useEffect(() => {
    const line = lineRef.current;
    const items = itemsRef.current;
    if (!line || !items) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.from(line, {
        scaleY: 0,
        transformOrigin: "top center",
        duration: 1,
        ease: "power2.out",
        scrollTrigger: {
          trigger: items,
          start: "top 80%",
          once: true,
          toggleActions: "play none none none",
        },
      });
    });

    return () => ctx.revert();
  }, [lineRef, itemsRef]);
}
