"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { splitWords } from "@/lib/gsap";

interface HeroProps {
  onBookClick: () => void;
}

export default function Hero({ onBookClick }: HeroProps) {
  const titleRef   = useRef<HTMLHeadingElement>(null);
  const taglineRef = useRef<HTMLParagraphElement>(null);
  const ctaRef     = useRef<HTMLButtonElement>(null);
  const scrollRef  = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (reducedMotion) {
      gsap.set(
        [titleRef.current, taglineRef.current, ctaRef.current, scrollRef.current],
        { opacity: 1 }
      );
      return;
    }

    const titleWords = titleRef.current ? splitWords(titleRef.current) : [];

    // Set initial hidden state via GSAP so CSS class opacity doesn't block the tween
    gsap.set([taglineRef.current, ctaRef.current, scrollRef.current], { opacity: 0, y: 20 });

    const tl = gsap.timeline({ delay: 0.1, defaults: { ease: "power3.out" } });

    tl.from(titleWords,         { y: "110%", duration: 0.8, stagger: 0.07 })
      .to(taglineRef.current,   { y: 0, opacity: 1, duration: 0.6 }, "-=0.3")
      .to(ctaRef.current,       { y: 0, opacity: 1, duration: 0.5 }, "-=0.3")
      .to(scrollRef.current,    { y: 0, opacity: 1, duration: 0.5 }, "-=0.2");

    return () => { tl.kill(); };
  }, []);

  // Magnetic CTA
  useEffect(() => {
    const btn = ctaRef.current;
    if (!btn) return;

    const onMove = (e: MouseEvent) => {
      const rect = btn.getBoundingClientRect();
      const x = (e.clientX - rect.left - rect.width / 2) * 0.35;
      const y = (e.clientY - rect.top - rect.height / 2) * 0.35;
      gsap.to(btn, { x, y, duration: 0.4, ease: "power2.out" });
    };
    const onLeave = () => {
      gsap.to(btn, { x: 0, y: 0, duration: 0.7, ease: "elastic.out(1, 0.4)" });
    };

    btn.addEventListener("mousemove", onMove);
    btn.addEventListener("mouseleave", onLeave);
    return () => {
      btn.removeEventListener("mousemove", onMove);
      btn.removeEventListener("mouseleave", onLeave);
    };
  }, []);

  return (
    <section
      id="hero"
      className="relative h-screen min-h-[680px] overflow-hidden flex items-center justify-center"
    >
      {/* ── Background image ──────────────────────────── */}
      <div
        className="absolute inset-0 z-0"
        style={{
          backgroundImage: "url('/hero-bg.png')",
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
        }}
        aria-hidden="true"
      />

      {/* ── Dark overlay for text legibility ─────────── */}
      <div
        className="absolute inset-0 z-[1]"
        style={{ background: "rgba(26, 26, 26, 0.55)" }}
        aria-hidden="true"
      />

      {/* ── Vignette edges ───────────────────────────── */}
      <div
        className="absolute inset-0 z-[2] pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 80% 80% at 50% 50%, transparent 40%, rgba(26,26,26,0.6) 100%)",
        }}
        aria-hidden="true"
      />

      {/* ── Hero content ─────────────────────────────── */}
      <div className="relative z-10 flex flex-col items-center text-center px-6 pointer-events-none">
        {/* Heading */}
        <h1
          ref={titleRef}
          className="font-display leading-none tracking-wide text-cream select-none opacity-100"
          style={{ fontSize: "clamp(42px, 8.5vw, 130px)", lineHeight: 0.9 }}
          aria-label="MO MEN'S SALON & SPA"
        >
          MO MEN&apos;S SALON &amp; SPA
        </h1>

        {/* Tagline */}
        <p
          ref={taglineRef}
          className="font-serif text-xl md:text-2xl text-cream italic mt-6"
        >
          Premium Men&apos;s Grooming &amp; Spa Experience in Addis Ababa
        </p>

        {/* Book button */}
        <button
          ref={ctaRef}
          onClick={onBookClick}
          data-cursor="Book"
          aria-label="Book your appointment at Mo Men's Salon & Spa"
          className="magnetic-btn btn-gold mt-10 pointer-events-auto"
        >
          Book an Appointment
        </button>
      </div>

      {/* ── Scroll button ────────────────────────────── */}
      <div
        ref={scrollRef}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 cursor-pointer pointer-events-auto"
        role="button"
        aria-label="Scroll down"
        tabIndex={0}
        onClick={() => {
          document.getElementById("about")?.scrollIntoView({ behavior: "smooth" });
        }}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ")
            document.getElementById("about")?.scrollIntoView({ behavior: "smooth" });
        }}
      >
        <span
          className="text-cream/60 uppercase tracking-widest"
          style={{ fontSize: "0.6rem", letterSpacing: "0.35em" }}
        >
          Scroll
        </span>
        {/* Animated chevron */}
        <svg
          width="20"
          height="20"
          viewBox="0 0 20 20"
          fill="none"
          className="animate-bounce text-gold"
          aria-hidden="true"
        >
          <path
            d="M5 7.5L10 12.5L15 7.5"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>

      {/* ── Bottom gold accent ────────────────────────── */}
      <div
        className="absolute bottom-0 left-0 right-0 h-px"
        style={{
          background:
            "linear-gradient(90deg, transparent, #C9A14A 40%, #C9A14A 60%, transparent)",
          opacity: 0.5,
        }}
        aria-hidden="true"
      />
    </section>
  );
}
