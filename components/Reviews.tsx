"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { REVIEWS } from "@/lib/data";

gsap.registerPlugin(ScrollTrigger);

function Stars({ rating }: { rating: number }) {
  return (
    <div className="flex gap-1" aria-label={`${rating} out of 5 stars`}>
      {Array.from({ length: 5 }).map((_, i) => (
        <svg
          key={i}
          viewBox="0 0 20 20"
          fill="currentColor"
          className={`w-4 h-4 ${i < rating ? "text-gold" : "text-dark-beige"}`}
          aria-hidden="true"
        >
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.286 3.958a1 1 0 00.95.69h4.162c.969 0 1.372 1.24.588 1.81l-3.37 2.448a1 1 0 00-.364 1.118l1.286 3.958c.3.921-.755 1.688-1.54 1.118l-3.37-2.448a1 1 0 00-1.175 0l-3.37 2.448c-.784.57-1.838-.197-1.539-1.118l1.286-3.958a1 1 0 00-.364-1.118L2.05 9.385c-.784-.57-.38-1.81.588-1.81h4.162a1 1 0 00.95-.69L9.049 2.927z" />
        </svg>
      ))}
    </div>
  );
}

export default function Reviews() {
  const sectionRef   = useRef<HTMLElement>(null);
  const trackRef     = useRef<HTMLDivElement>(null);
  const labelRef     = useRef<HTMLParagraphElement>(null);
  const titleRef     = useRef<HTMLHeadingElement>(null);
  const [active, setActive] = useState(0);

  // Auto-advance carousel
  useEffect(() => {
    const interval = setInterval(() => {
      setActive((prev) => (prev + 1) % REVIEWS.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  // Scroll to active card
  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    const card = track.children[active] as HTMLElement;
    if (!card) return;
    const offset = card.offsetLeft - (track.offsetWidth / 2) + (card.offsetWidth / 2);
    gsap.to(track, { scrollLeft: offset, duration: 0.7, ease: "power3.out" });
  }, [active]);

  // Entrance animations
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

      if (!reducedMotion) {
        gsap.from(".review-card", {
          y: 40,
          opacity: 0,
          stagger: 0.1,
          duration: 0.7,
          ease: "power3.out",
          scrollTrigger: { trigger: trackRef.current, start: "top 85%" },
        });
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="reviews"
      className="py-28 md:py-36 bg-cream overflow-hidden"
    >
      {/* Subtle pattern background */}
      <div
        className="absolute inset-0 pointer-events-none"
        aria-hidden="true"
        style={{
          backgroundImage: `repeating-linear-gradient(
            45deg,
            transparent,
            transparent 40px,
            rgba(201,161,74,0.04) 40px,
            rgba(201,161,74,0.04) 41px
          )`,
        }}
      />

      <div className="relative container mx-auto px-6 lg:px-16 max-w-7xl">

        {/* Heading */}
        <div className="text-center mb-16">
          <p ref={labelRef} className="section-label mb-4">
            Client Love
          </p>
          <h2
            ref={titleRef}
            className="font-display text-charcoal leading-none"
            style={{ fontSize: "clamp(52px, 8vw, 110px)" }}
          >
            WHAT THEY SAY
          </h2>

          {/* Overall rating */}
          <div className="flex items-center justify-center gap-3 mt-6">
            <Stars rating={5} />
            <span className="font-sans text-sm text-warm-gray">
              5.0 · {REVIEWS.length}+ Reviews
            </span>
          </div>
        </div>

        {/* Carousel track */}
        <div
          ref={trackRef}
          className="flex gap-5 overflow-x-auto snap-x snap-mandatory pb-4"
          style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
        >
          {REVIEWS.map((review, i) => (
            <div
              key={review.id}
              onClick={() => setActive(i)}
              data-cursor="Read"
              className={`review-card flex-shrink-0 snap-center rounded-2xl p-8 transition-[box-shadow,transform] duration-300 cursor-none ${
                i === active
                  ? "bg-charcoal text-cream shadow-2xl scale-[1.02]"
                  : "bg-beige text-charcoal"
              }`}
              style={{ width: "clamp(300px, 38vw, 480px)" }}
            >
              {/* Stars */}
              <div className={i === active ? "[&_svg]:text-gold" : ""}>
                <Stars rating={review.rating} />
              </div>

              {/* Quote */}
              <blockquote className="mt-5 mb-6">
                <p
                  className={`font-serif text-lg leading-relaxed italic ${
                    i === active ? "text-cream" : "text-charcoal"
                  }`}
                >
                  &ldquo;{review.text}&rdquo;
                </p>
              </blockquote>

              {/* Author */}
              <div className="mt-auto">
                <p className={`font-sans text-sm font-semibold ${i === active ? "text-gold" : "text-charcoal"}`}>
                  {review.name}
                </p>
                <p className={`font-sans text-xs ${i === active ? "text-cream/50" : "text-warm-gray"}`}>
                  {review.date}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Dots */}
        <div className="flex justify-center gap-2 mt-8">
          {REVIEWS.map((_, i) => (
            <button
              key={i}
              onClick={() => setActive(i)}
              aria-label={`Review ${i + 1}`}
              className={`rounded-full transition-all duration-300 ${
                i === active ? "w-6 h-2 bg-gold" : "w-2 h-2 bg-dark-beige"
              }`}
            />
          ))}
        </div>

      </div>
    </section>
  );
}
