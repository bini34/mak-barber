"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { splitWords } from "@/lib/gsap";

gsap.registerPlugin(ScrollTrigger);

const STATS = [
  { value: 9,    suffix: "+", label: "Years of craft" },
  { value: 4500, suffix: "",  label: "Clients served" },
  { value: 15,   suffix: "",  label: "Awards & mentions" },
];

export default function About() {
  const sectionRef  = useRef<HTMLElement>(null);
  const imageRef    = useRef<HTMLDivElement>(null);
  const labelRef    = useRef<HTMLParagraphElement>(null);
  const titleRef    = useRef<HTMLHeadingElement>(null);
  const body1Ref    = useRef<HTMLParagraphElement>(null);
  const body2Ref    = useRef<HTMLParagraphElement>(null);
  const statsRef    = useRef<HTMLDivElement>(null);
  const counterRefs = useRef<(HTMLSpanElement | null)[]>([]);

  useEffect(() => {
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const titleWords = titleRef.current ? splitWords(titleRef.current) : [];

    const ctx = gsap.context(() => {
      if (reducedMotion) return;

      // Image parallax + scale on scroll
      gsap.fromTo(
        imageRef.current,
        { scale: 1.08, y: 40 },
        {
          scale: 1,
          y: -40,
          ease: "none",
          scrollTrigger: {
            trigger: imageRef.current,
            start: "top bottom",
            end: "bottom top",
            scrub: 1.5,
          },
        }
      );

      // Text reveal timeline
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 70%",
        },
        defaults: { ease: "power3.out" },
      });

      tl.from(labelRef.current, { y: 16, opacity: 0, duration: 0.5 })
        .from(titleWords, { y: "110%", duration: 0.75, stagger: 0.06 }, "-=0.2")
        .from(body1Ref.current, { y: 20, opacity: 0, duration: 0.6 }, "-=0.3")
        .from(body2Ref.current, { y: 20, opacity: 0, duration: 0.6 }, "-=0.4");

      // Animated counters
      STATS.forEach((stat, i) => {
        const el = counterRefs.current[i];
        if (!el) return;
        gsap.from(
          { val: 0 },
          {
            val: stat.value,
            duration: 2,
            ease: "power2.out",
            scrollTrigger: {
              trigger: statsRef.current,
              start: "top 85%",
              once: true,
            },
            onUpdate() {
              el.textContent = Math.round((this as unknown as { val: number }).val)
                .toLocaleString() + stat.suffix;
            },
            onComplete() {
              el.textContent = stat.value.toLocaleString() + stat.suffix;
            },
          }
        );
      });

      gsap.from(statsRef.current?.children ?? [], {
        y: 20,
        opacity: 0,
        stagger: 0.15,
        duration: 0.6,
        ease: "power3.out",
        scrollTrigger: { trigger: statsRef.current, start: "top 85%" },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="about"
      className="relative py-28 md:py-36 bg-cream overflow-hidden"
    >
      {/* Decorative background number */}
      <span
        className="absolute right-0 top-1/2 -translate-y-1/2 font-display text-[20vw] text-beige leading-none select-none pointer-events-none"
        aria-hidden="true"
        style={{ opacity: 0.35, lineHeight: 1 }}
      >
        MO
      </span>

      <div className="container mx-auto px-6 lg:px-16 max-w-7xl">
        <div className="grid lg:grid-cols-2 gap-16 xl:gap-24 items-center">

          {/* ── Image column ─────────────────────────── */}
          <div className="relative aspect-[4/5] overflow-hidden rounded-2xl bg-beige order-2 lg:order-1">
            <div ref={imageRef} className="absolute inset-0 overflow-hidden rounded-2xl">
              {/* TODO: Replace with real shop interior photo */}
              <Image
                src="/mak.png"
                alt="Mo Men's Salon & Spa interior"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
                priority={false}
              />
            </div>
            {/* Gold corner accents */}
            <div
              className="absolute top-4 left-4 w-12 h-12 border-t-2 border-l-2 border-gold rounded-tl pointer-events-none"
              aria-hidden="true"
            />
            <div
              className="absolute bottom-4 right-4 w-12 h-12 border-b-2 border-r-2 border-gold rounded-br pointer-events-none"
              aria-hidden="true"
            />
          </div>

          {/* ── Text column ──────────────────────────── */}
          <div className="order-1 lg:order-2">
            <p ref={labelRef} className="section-label mb-5">
              About Mo Men&apos;s Salon &amp; Spa
            </p>

            <h2
              ref={titleRef}
              className="font-display leading-none text-charcoal mb-8"
              style={{ fontSize: "clamp(52px, 7vw, 96px)", lineHeight: 0.9 }}
            >
              COMPLETE GROOMING &amp; WELLNESS
            </h2>

            <span className="gold-line mb-8 block" />

            <p
              ref={body1Ref}
              className="font-sans text-warm-gray text-lg leading-relaxed mb-5"
            >
              Mo Men&apos;s Salon &amp; Spa is a premier grooming and wellness
              destination for men in Addis Ababa. Combining traditional
              barbering techniques with contemporary spa treatments, we provide
              a complete grooming experience under one roof.
            </p>

            <p
              ref={body2Ref}
              className="font-sans text-warm-gray text-lg leading-relaxed mb-14"
            >
              Our experienced professionals specialize in precision haircuts,
              beard styling, skincare, scalp treatments, and wellness services —
              all delivered in a comfortable, male-focused environment with
              exceptional attention to hygiene and detail.
            </p>

            {/* Stats */}
            
          </div>

        </div>
      </div>
    </section>
  );
}
