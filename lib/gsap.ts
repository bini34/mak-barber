"use client";

import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Draggable } from "gsap/Draggable";

gsap.registerPlugin(ScrollTrigger, Draggable);

export { gsap, ScrollTrigger, Draggable };

let lenisInstance: InstanceType<typeof import("lenis").default> | null = null;

export async function initLenis(): Promise<typeof lenisInstance> {
  if (typeof window === "undefined") return null;
  if (lenisInstance) return lenisInstance;

  const { default: Lenis } = await import("lenis");

  const lenis = new Lenis({
    duration: 1.2,
    easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    smoothWheel: true,
  });

  // Sync Lenis scroll events with ScrollTrigger
  lenis.on("scroll", ScrollTrigger.update);

  // Drive Lenis from GSAP's ticker so they stay in lockstep
  gsap.ticker.add((time: number) => {
    lenis.raf(time * 1000);
  });

  gsap.ticker.lagSmoothing(0);

  lenisInstance = lenis;
  return lenis;
}

export function destroyLenis() {
  if (lenisInstance) {
    lenisInstance.destroy();
    lenisInstance = null;
  }
}

/** Wrap text node content into per-word clip-reveal spans */
export function splitWords(el: HTMLElement): HTMLElement[] {
  const words = (el.textContent || "").split(" ");
  el.innerHTML = words
    .map(
      (w) =>
        `<span class="clip-reveal"><span class="inner">${w}</span></span>`
    )
    .join(" ");
  return Array.from(el.querySelectorAll<HTMLElement>(".inner"));
}

/** Wrap text node content into per-character clip-reveal spans */
export function splitChars(el: HTMLElement): HTMLElement[] {
  const chars = (el.textContent || "").split("");
  el.innerHTML = chars
    .map((c) =>
      c === " "
        ? `<span class="inline-block">&nbsp;</span>`
        : `<span class="clip-reveal"><span class="inner">${c}</span></span>`
    )
    .join("");
  return Array.from(el.querySelectorAll<HTMLElement>(".inner"));
}
