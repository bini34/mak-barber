"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SHOP_INFO } from "@/lib/data";

gsap.registerPlugin(ScrollTrigger);

const NAV_LINKS = [
  { label: "About",       href: "#about"       },
  { label: "Our Team",    href: "#team"         },
  { label: "Gallery",     href: "#gallery"      },
  { label: "On TikTok",  href: "#tiktok"       },
  { label: "Reviews",     href: "#reviews"      },
  { label: "Location",    href: "#location"     },
  { label: "Book Now",    href: "#appointment"  },
];

// SVG social icons
const InstagramIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5" aria-hidden="true">
    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
  </svg>
);

const TikTokIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5" aria-hidden="true">
    <path d="M19.59 6.69a4.83 4.83 0 01-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 01-2.88 2.5 2.89 2.89 0 01-2.89-2.89 2.89 2.89 0 012.89-2.89c.28 0 .54.04.79.1V9.01a6.33 6.33 0 00-.79-.05 6.34 6.34 0 00-6.34 6.34 6.34 6.34 0 006.34 6.34 6.34 6.34 0 006.33-6.34V8.69a8.19 8.19 0 004.79 1.52V6.76a4.85 4.85 0 01-1.02-.07z"/>
  </svg>
);

const WhatsAppIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5" aria-hidden="true">
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
  </svg>
);

export default function Footer() {
  const footerRef = useRef<HTMLElement>(null);
  const logoRef   = useRef<HTMLDivElement>(null);
  const lineRef   = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (reducedMotion) return;

      gsap.from(logoRef.current, {
        y: 20, opacity: 0, duration: 0.8, ease: "power3.out",
        scrollTrigger: { trigger: footerRef.current, start: "top 90%" },
      });

      gsap.from(lineRef.current, {
        scaleX: 0, duration: 1, ease: "power3.out",
        scrollTrigger: { trigger: footerRef.current, start: "top 90%" },
      });

      gsap.from(".footer-col", {
        y: 20, opacity: 0, stagger: 0.1, duration: 0.7, ease: "power3.out",
        scrollTrigger: { trigger: footerRef.current, start: "top 85%" },
      });
    }, footerRef);

    return () => ctx.revert();
  }, []);

  const scrollTo = (href: string) => {
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <footer
      ref={footerRef}
      className="relative bg-charcoal text-cream overflow-hidden pt-24 pb-10"
    >
      {/* Animated gold top line */}
      <div
        ref={lineRef}
        className="absolute top-0 left-0 right-0 h-[2px] origin-left"
        style={{ background: "linear-gradient(90deg, transparent, #C9A14A 30%, #D4B96A 70%, transparent)" }}
        aria-hidden="true"
      />

      {/* Background decorative text */}
      <div
        className="absolute inset-0 flex items-end justify-center pointer-events-none overflow-hidden"
        aria-hidden="true"
      >
        <span
          className="font-display text-[18vw] leading-none select-none"
          style={{ color: "rgba(255,255,255,0.025)", lineHeight: 0.8 }}
        >
          MO MEN&apos;S
        </span>
      </div>

      <div className="relative container mx-auto px-6 lg:px-16 max-w-7xl">

        {/* Logo / brand block */}
        <div ref={logoRef} className="text-center mb-20">
          <p className="font-display text-cream" style={{ fontSize: "clamp(36px, 6vw, 80px)", lineHeight: 0.9 }}>
            MO MEN&apos;S SALON &amp; SPA
          </p>
          <p className="font-serif text-warm-gray italic mt-3 text-lg">
            Premium Men&apos;s Grooming &amp; Wellness
          </p>
        </div>

        {/* Grid: nav + hours + social */}
        <div className="grid md:grid-cols-3 gap-12 mb-20">

          {/* Navigation */}
          <div className="footer-col">
            <p className="section-label text-gold mb-6">Navigation</p>
            <ul className="space-y-3">
              {NAV_LINKS.map((link) => (
                <li key={link.label}>
                  <button
                    onClick={() => scrollTo(link.href)}
                    data-cursor="Go"
                    className="font-sans text-sm text-cream/60 hover:text-gold transition-colors cursor-none tracking-wide"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Hours */}
          <div className="footer-col">
            <p className="section-label text-gold mb-6">Hours</p>
            <ul className="space-y-3">
              {SHOP_INFO.hours.map((h) => (
                <li key={h.day} className="flex justify-between font-sans text-sm gap-4">
                  <span className="text-cream/60">{h.day}</span>
                  <span className={h.time === "Closed" ? "text-mak-red" : "text-cream"}>
                    {h.time}
                  </span>
                </li>
              ))}
            </ul>
            <div className="mt-6">
              <p className="section-label text-gold mb-3">Address</p>
              <p className="font-sans text-sm text-cream/60 leading-relaxed">
                {SHOP_INFO.address}
              </p>
            </div>
          </div>

          {/* Social */}
          <div className="footer-col">
            <p className="section-label text-gold mb-6">Connect</p>
            <div className="space-y-4">
              <a
                href={SHOP_INFO.socials.instagram}
                target="_blank"
                rel="noopener noreferrer"
                data-cursor="Instagram"
                className="flex items-center gap-3 font-sans text-sm text-cream/60 hover:text-gold transition-colors cursor-none group"
              >
                <span className="w-8 h-8 rounded-full bg-cream/10 group-hover:bg-gold/20 flex items-center justify-center transition-colors">
                  <InstagramIcon />
                </span>
                @momens_salon_spa
              </a>

              <a
                href={SHOP_INFO.socials.tiktok}
                target="_blank"
                rel="noopener noreferrer"
                data-cursor="TikTok"
                className="flex items-center gap-3 font-sans text-sm text-cream/60 hover:text-gold transition-colors cursor-none group"
              >
                <span className="w-8 h-8 rounded-full bg-cream/10 group-hover:bg-gold/20 flex items-center justify-center transition-colors">
                  <TikTokIcon />
                </span>
                @momens_salon_spa
              </a>

              <a
                href={SHOP_INFO.socials.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                data-cursor="Chat"
                className="flex items-center gap-3 font-sans text-sm text-cream/60 hover:text-gold transition-colors cursor-none group"
              >
                <span className="w-8 h-8 rounded-full bg-cream/10 group-hover:bg-gold/20 flex items-center justify-center transition-colors">
                  <WhatsAppIcon />
                </span>
                WhatsApp Us
              </a>
            </div>

            {/* CTA */}
            <div className="mt-10">
              <button
                onClick={() => scrollTo("#appointment")}
                data-cursor="Book"
                className="magnetic-btn btn-gold w-full"
              >
                Book Now
              </button>
            </div>
          </div>

        </div>

        {/* Bottom bar */}
        <div className="border-t border-cream/10 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="font-sans text-xs text-cream/30 tracking-wider">
            © 2026 Mo Men&apos;s Salon &amp; Spa. All Rights Reserved.
          </p>
          <p className="font-sans text-xs text-cream/20 tracking-wider">
            Premium Men&apos;s Grooming &amp; Wellness · Addis Ababa, Ethiopia
          </p>
        </div>

      </div>
    </footer>
  );
}
