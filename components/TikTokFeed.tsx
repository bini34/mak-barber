"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { TIKTOK_VIDEOS, SHOP_INFO } from "@/lib/data";

gsap.registerPlugin(ScrollTrigger);

function TikTokCard({ videoId, index }: { videoId: string; username: string; index: number }) {
  return (
    <div
      className="tiktok-card flex-shrink-0 overflow-hidden rounded-2xl bg-charcoal"
      style={{ width: "clamp(240px, 22vw, 320px)", aspectRatio: "9/16" }}
      data-cursor="Watch"
    >
      <iframe
        src={`https://www.tiktok.com/embed/v2/${videoId}`}
        className="w-full h-full border-none"
        scrolling="no"
        allowFullScreen
        allow="encrypted-media; autoplay"
        title={`Mo Men's Salon & Spa TikTok video ${index + 1}`}
        loading="lazy"
      />
    </div>
  );
}

export default function TikTokFeed() {
  const sectionRef = useRef<HTMLElement>(null);
  const labelRef   = useRef<HTMLParagraphElement>(null);
  const titleRef   = useRef<HTMLHeadingElement>(null);
  const trackRef   = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

      gsap.from([labelRef.current, titleRef.current], {
        y: 20,
        opacity: 0,
        stagger: 0.15,
        duration: 0.7,
        ease: "power3.out",
        scrollTrigger: { trigger: sectionRef.current, start: "top 80%" },
      });

      if (reducedMotion) return;

      gsap.from(".tiktok-card", {
        y: 50,
        opacity: 0,
        scale: 0.94,
        stagger: 0.1,
        duration: 0.7,
        ease: "power3.out",
        scrollTrigger: { trigger: trackRef.current, start: "top 85%" },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="tiktok"
      className="py-28 md:py-36 bg-beige overflow-hidden"
    >
      <div className="container mx-auto px-6 lg:px-16 max-w-7xl">

        {/* Heading */}
        <div className="text-center mb-16">
          <p ref={labelRef} className="section-label mb-4">
            Follow the Cuts
          </p>
          <h2
            ref={titleRef}
            className="font-display text-charcoal leading-none mb-6"
            style={{ fontSize: "clamp(52px, 8vw, 110px)" }}
          >
            ON TIKTOK
          </h2>
          <a
            href={SHOP_INFO.socials.tiktok}
            target="_blank"
            rel="noopener noreferrer"
            data-cursor="Follow"
            className="inline-flex items-center gap-2 font-sans text-sm text-warm-gray hover:text-charcoal transition-colors tracking-wider"
          >
            <span>@momens_salon_spa</span>
            <span className="text-gold">→</span>
          </a>
        </div>

        {/* Horizontal scroll track */}
        <div
          ref={trackRef}
          className="tiktok-track flex gap-5 overflow-x-auto snap-x snap-mandatory pb-4"
          style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
        >
          {TIKTOK_VIDEOS.map((v, i) => (
            <div key={v.id} className="snap-center">
              <TikTokCard videoId={v.id} username={v.username} index={i} />
            </div>
          ))}
        </div>

        {/* Note about placeholder IDs */}
        <p className="mt-8 text-center font-sans text-xs text-warm-gray/60">
          {/* TODO: Remove this note once real TikTok video IDs are added */}
          Videos will load once real TikTok IDs are configured in <code>lib/data.ts</code>
        </p>

      </div>
    </section>
  );
}
