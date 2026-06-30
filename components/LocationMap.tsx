"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SHOP_INFO } from "@/lib/data";

gsap.registerPlugin(ScrollTrigger);

export default function LocationMap() {
  const sectionRef = useRef<HTMLElement>(null);
  const labelRef   = useRef<HTMLParagraphElement>(null);
  const titleRef   = useRef<HTMLHeadingElement>(null);
  const mapRef     = useRef<HTMLDivElement>(null);
  const infoRef    = useRef<HTMLDivElement>(null);
  const pinRef     = useRef<HTMLDivElement>(null);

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

      gsap.from(infoRef.current, {
        x: -30,
        opacity: 0,
        duration: 0.7,
        ease: "power3.out",
        scrollTrigger: { trigger: infoRef.current, start: "top 85%" },
      });

      gsap.from(mapRef.current, {
        x: 30,
        opacity: 0,
        duration: 0.7,
        ease: "power3.out",
        scrollTrigger: { trigger: mapRef.current, start: "top 85%" },
      });

      if (!reducedMotion) {
        // Pin drop animation
        gsap.from(pinRef.current, {
          y: -30,
          opacity: 0,
          duration: 0.8,
          ease: "bounce.out",
          scrollTrigger: { trigger: mapRef.current, start: "top 70%" },
        });
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="location"
      className="py-28 md:py-36 bg-beige overflow-hidden"
    >
      <div className="container mx-auto px-6 lg:px-16 max-w-7xl">

        {/* Heading */}
        <div className="text-center mb-16">
          <p ref={labelRef} className="section-label mb-4">
            Find Us
          </p>
          <h2
            ref={titleRef}
            className="font-display text-charcoal leading-none"
            style={{ fontSize: "clamp(52px, 8vw, 110px)" }}
          >
            VISIT THE SHOP
          </h2>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-start">

          {/* ── Info column ─────────────────────────── */}
          <div ref={infoRef} className="space-y-10">

            {/* Address */}
            <div>
              <p className="section-label mb-3">Address</p>
              <p className="font-display text-2xl text-charcoal leading-snug">
                {SHOP_INFO.address}
              </p>
            </div>

            {/* Hours */}
            <div>
              <p className="section-label mb-4">Hours</p>
              <ul className="space-y-3">
                {SHOP_INFO.hours.map((h) => (
                  <li
                    key={h.day}
                    className="flex items-center justify-between font-sans text-sm"
                  >
                    <span className="text-warm-gray">{h.day}</span>
                    <span
                      className={`font-semibold ${
                        h.time === "Closed" ? "text-mak-red" : "text-charcoal"
                      }`}
                    >
                      {h.time}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            {/* CTA buttons */}
            <div className="flex flex-col sm:flex-row gap-4">
              <a
                href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(SHOP_INFO.address)}`}
                target="_blank"
                rel="noopener noreferrer"
                data-cursor="Maps"
                className="magnetic-btn btn-primary text-center"
              >
                Get Directions
              </a>
              <a
                href={SHOP_INFO.socials.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                data-cursor="Chat"
                className="btn-outline-gold text-center rounded-full"
              >
                WhatsApp Us
              </a>
            </div>

            {/* Pin drop graphic */}
            <div ref={pinRef} className="flex items-center gap-3 pt-4">
              <div
                className="w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0"
                style={{ background: "#B0231F" }}
                aria-hidden="true"
              >
                <svg viewBox="0 0 24 24" fill="white" className="w-5 h-5">
                  <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z" />
                </svg>
              </div>
              <p className="font-sans text-sm text-warm-gray leading-snug">
                Located in the heart of the city.<br />
                Street parking available on Main St.
              </p>
            </div>
          </div>

          {/* ── Map column ──────────────────────────── */}
          <div
            ref={mapRef}
            className="relative w-full aspect-[4/3] rounded-2xl overflow-hidden shadow-xl"
          >
            <iframe
              src={SHOP_INFO.mapEmbedSrc}
              width="100%"
              height="100%"
              style={{ border: 0, filter: "saturate(0.7) contrast(1.05)" }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="MAK Barber Shop location on Google Maps"
            />

            {/* Gold frame accent */}
            <div
              className="absolute inset-0 rounded-2xl pointer-events-none"
              style={{ border: "2px solid rgba(201,161,74,0.25)" }}
              aria-hidden="true"
            />
          </div>

        </div>
      </div>
    </section>
  );
}
