"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { GALLERY_IMAGES } from "@/lib/data";

gsap.registerPlugin(ScrollTrigger);

export default function Gallery() {
  const sectionRef  = useRef<HTMLElement>(null);
  const trackRef    = useRef<HTMLDivElement>(null);
  const labelRef    = useRef<HTMLParagraphElement>(null);
  const titleRef    = useRef<HTMLHeadingElement>(null);
  const [lightbox, setLightbox] = useState<typeof GALLERY_IMAGES[0] | null>(null);
  const isMobile = typeof window !== "undefined" && window.innerWidth < 768;

  useEffect(() => {
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const ctx = gsap.context(() => {
      // Heading reveal
      gsap.from([labelRef.current, titleRef.current], {
        y: 20,
        opacity: 0,
        stagger: 0.15,
        duration: 0.7,
        ease: "power3.out",
        scrollTrigger: { trigger: sectionRef.current, start: "top 80%" },
      });

      if (reducedMotion || window.innerWidth < 768) return;

      // Horizontal scroll pinning
      const track = trackRef.current!;
      const totalScroll = track.scrollWidth - window.innerWidth + 128; // 128 = padding

      gsap.to(track, {
        x: () => -totalScroll,
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          pin: true,
          start: "top top",
          end: () => `+=${totalScroll}`,
          scrub: 1,
          anticipatePin: 1,
          invalidateOnRefresh: true,
        },
      });

      // Stagger fade-in for all gallery items
      gsap.from(".gallery-item", {
        scale: 0.88,
        opacity: 0,
        duration: 0.5,
        stagger: 0.06,
        ease: "power2.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 80%",
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [isMobile]);

  // Close lightbox on Escape
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") setLightbox(null); };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <>
      <section
        ref={sectionRef}
        id="gallery"
        className="bg-charcoal py-28 md:py-0 md:min-h-screen overflow-hidden"
      >
        {/* ── Heading (visible before pin starts) ─── */}
        <div className="container mx-auto px-6 lg:px-16 max-w-7xl pt-28 pb-16">
          <div className="flex items-end justify-between">
            <div>
              <p ref={labelRef} className="section-label text-gold mb-4">
                The Work
              </p>
              <h2
                ref={titleRef}
                className="font-display text-cream leading-none"
                style={{ fontSize: "clamp(56px, 8vw, 110px)" }}
              >
                OUR GALLERY
              </h2>
            </div>
            <p className="hidden md:block font-sans text-warm-gray text-sm">
              ← Scroll to explore
            </p>
          </div>
        </div>

        {/* ── Horizontal scroll track ─────────────── */}
        <div className="overflow-hidden pb-20">
          <div
            ref={trackRef}
            className="gallery-track px-8 md:px-16"
            style={{ width: "max-content" }}
          >
            {GALLERY_IMAGES.map((img) => (
              <div
                key={img.id}
                className="gallery-item"
                style={{ width: "clamp(240px, 28vw, 420px)", height: "clamp(300px, 38vw, 560px)" }}
                onClick={() => setLightbox(img)}
                data-cursor="View"
                role="button"
                tabIndex={0}
                aria-label={`View ${img.alt}`}
                onKeyDown={(e) => e.key === "Enter" && setLightbox(img)}
              >
                <Image
                  src={img.src}
                  alt={img.alt}
                  width={img.width}
                  height={img.height}
                  className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                  sizes="28vw"
                />
              </div>
            ))}
          </div>
        </div>

        {/* Mobile fallback: touch-scrollable grid */}
        <div className="md:hidden grid grid-cols-2 gap-3 px-6 pb-16">
          {GALLERY_IMAGES.map((img) => (
            <div
              key={img.id}
              className="gallery-item relative aspect-square"
              onClick={() => setLightbox(img)}
            >
              <Image
                src={img.src}
                alt={img.alt}
                fill
                className="object-cover"
                sizes="50vw"
              />
            </div>
          ))}
        </div>
      </section>

      {/* ── Lightbox ─────────────────────────────── */}
      {lightbox && (
        <div
          className="lightbox-overlay"
          onClick={() => setLightbox(null)}
          role="dialog"
          aria-label={`Viewing: ${lightbox.alt}`}
          aria-modal="true"
        >
          <button
            className="absolute top-6 right-8 font-sans text-cream text-2xl z-10 cursor-none"
            onClick={() => setLightbox(null)}
            aria-label="Close lightbox"
          >
            ✕
          </button>
          <div
            className="relative max-w-3xl w-full mx-6"
            onClick={(e) => e.stopPropagation()}
          >
            <Image
              src={lightbox.src}
              alt={lightbox.alt}
              width={lightbox.width}
              height={lightbox.height}
              className="w-full h-auto rounded-xl"
              priority
            />
          </div>
        </div>
      )}
    </>
  );
}
