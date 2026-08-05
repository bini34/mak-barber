"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { BARBERS, type Barber } from "@/lib/data";

gsap.registerPlugin(ScrollTrigger);

function BarberCard({ barber }: { barber: Barber; index: number }) {
  const cardRef    = useRef<HTMLDivElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);
  const imageRef   = useRef<HTMLDivElement>(null);

  // 3D tilt on mouse move
  useEffect(() => {
    const card = cardRef.current;
    if (!card) return;

    const onMove = (e: MouseEvent) => {
      const rect = card.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width  - 0.5;
      const y = (e.clientY - rect.top)  / rect.height - 0.5;
      gsap.to(card, {
        rotateY: x * 14,
        rotateX: -y * 10,
        duration: 0.4,
        ease: "power2.out",
        transformPerspective: 800,
      });
    };

    const onLeave = () => {
      gsap.to(card, { rotateY: 0, rotateX: 0, duration: 0.6, ease: "elastic.out(1, 0.5)" });
    };

    const onEnter = () => {
      gsap.to(overlayRef.current, { opacity: 1, y: 0, duration: 0.35, ease: "power2.out" });
      gsap.to(imageRef.current, { scale: 1.06, duration: 0.4, ease: "power2.out" });
    };

    const onLeaveCard = () => {
      gsap.to(overlayRef.current, { opacity: 0, y: 12, duration: 0.3 });
      gsap.to(imageRef.current, { scale: 1, duration: 0.4, ease: "power2.out" });
    };

    card.addEventListener("mousemove",  onMove);
    card.addEventListener("mouseleave", onLeave);
    card.addEventListener("mouseenter", onEnter);
    card.addEventListener("mouseleave", onLeaveCard);

    return () => {
      card.removeEventListener("mousemove",  onMove);
      card.removeEventListener("mouseleave", onLeave);
      card.removeEventListener("mouseenter", onEnter);
      card.removeEventListener("mouseleave", onLeaveCard);
    };
  }, []);

  return (
    <div
      ref={cardRef}
      data-cursor="View"
      className="team-card relative overflow-hidden rounded-2xl bg-beige cursor-none"
      style={{ transformStyle: "preserve-3d" }}
    >
      {/* Photo */}
      <div
        ref={imageRef}
        className="relative aspect-[3/4] overflow-hidden"
      >
        {/* TODO: Replace with real barber photo */}
        <Image
          src={barber.photo}
          alt={barber.name}
          fill
          sizes="(max-width: 768px) 100vw, 33vw"
          className="object-cover"
        />
        {/* Gradient overlay always visible at bottom */}
        <div
          className="absolute bottom-0 left-0 right-0 h-1/2 pointer-events-none"
          style={{
            background: "linear-gradient(to top, rgba(26,26,26,0.7) 0%, transparent 100%)",
          }}
          aria-hidden="true"
        />
      </div>

      {/* Base info (always visible at bottom of card) */}
      <div className="absolute bottom-0 left-0 right-0 p-6 text-cream z-10">
        <p className="font-display text-3xl leading-none">{barber.name}</p>
        <p className="font-sans text-xs text-gold tracking-widest uppercase mt-1">
          {barber.role}
        </p>
      </div>

      {/* Hover overlay */}
      <div
        ref={overlayRef}
        className="absolute inset-0 flex flex-col justify-end p-6 z-20"
        style={{
          background: "linear-gradient(to top, rgba(26,26,26,0.92) 40%, rgba(26,26,26,0.2) 100%)",
          opacity: 0,
          transform: "translateY(12px)",
        }}
      >
        <p className="font-display text-3xl leading-none text-cream">
          {barber.name}
        </p>
        <p className="font-sans text-xs text-gold tracking-widest uppercase mt-1 mb-3">
          {barber.role} &mdash; {barber.specialty}
        </p>
        <p className="font-sans text-sm text-white/80 leading-relaxed mb-4">
          {barber.bio}
        </p>
        <div className="flex gap-3">
          <a
            href={`https://instagram.com/${barber.instagram.replace("@", "")}`}
            target="_blank"
            rel="noopener noreferrer"
            data-cursor="Instagram"
            className="font-sans text-xs text-gold/80 hover:text-gold tracking-wider transition-colors"
          >
            {barber.instagram}
          </a>
          <span className="text-white/30">·</span>
          <a
            href={`https://tiktok.com/${barber.tiktok.replace("@", "@")}`}
            target="_blank"
            rel="noopener noreferrer"
            data-cursor="TikTok"
            className="font-sans text-xs text-gold/80 hover:text-gold tracking-wider transition-colors"
          >
            {barber.tiktok}
          </a>
        </div>
      </div>
    </div>
  );
}

export default function Team() {
  const sectionRef = useRef<HTMLElement>(null);
  const titleRef   = useRef<HTMLHeadingElement>(null);
  const labelRef   = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (reducedMotion) return;

      gsap.from([labelRef.current, titleRef.current], {
        y: 24,
        opacity: 0,
        stagger: 0.15,
        duration: 0.7,
        ease: "power3.out",
        scrollTrigger: { trigger: sectionRef.current, start: "top 75%" },
      });

      gsap.from(".team-card", {
        y: 60,
        opacity: 0,
        stagger: 0.12,
        duration: 0.8,
        ease: "power3.out",
        scrollTrigger: { trigger: ".team-card", start: "top 85%" },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="team"
      className="py-28 md:py-36 bg-beige overflow-hidden"
    >
      <div className="container mx-auto px-6 lg:px-16 max-w-7xl">

        {/* Heading */}
        <div className="text-center mb-16">
          <p ref={labelRef} className="section-label mb-4">
            Our Team
          </p>
          <h2
            ref={titleRef}
            className="font-display text-charcoal leading-none"
            style={{ fontSize: "clamp(60px, 9vw, 120px)" }}
          >
            MEET THE SPECIALISTS
          </h2>
        </div>

        {/* Cards grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {BARBERS.map((barber, i) => (
            <BarberCard key={barber.id} barber={barber} index={i} />
          ))}
        </div>

      </div>
    </section>
  );
}
