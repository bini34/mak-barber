"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const LINKS = [
  { label: "About",    href: "#about"       },
  { label: "Team",     href: "#team"        },
  { label: "Gallery",  href: "#gallery"     },
  { label: "TikTok",   href: "#tiktok"      },
  { label: "Reviews",  href: "#reviews"     },
  { label: "Location", href: "#location"    },
];

export default function Navbar() {
  const navRef     = useRef<HTMLElement>(null);
  const menuRef    = useRef<HTMLDivElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);
  const menuLinksRef = useRef<HTMLDivElement>(null);

  const [menuOpen,  setMenuOpen]  = useState(false);
  const [scrolled,  setScrolled]  = useState(false);
  const [hidden,    setHidden]    = useState(false);

  // ── Hide/show on scroll direction ─────────────────────
  useEffect(() => {
    let lastY = 0;

    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 60);
      setHidden(y > lastY && y > 120);
      lastY = y;
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Apply show/hide transform via GSAP
  useEffect(() => {
    gsap.to(navRef.current, {
      y: hidden && !menuOpen ? "-100%" : "0%",
      duration: 0.4,
      ease: "power3.inOut",
    });
  }, [hidden, menuOpen]);

  // ── Mobile menu open / close ───────────────────────────
  const openMenu = useCallback(() => {
    setMenuOpen(true);
    document.body.style.overflow = "hidden";

    // Slide overlay in from the right
    gsap.set(menuRef.current, { x: "100%" });
    gsap.to(menuRef.current, { x: "0%", duration: 0.5, ease: "power4.out" });

    // Stagger the menu links in
    const links = menuLinksRef.current?.querySelectorAll<HTMLElement>(".menu-link");
    if (links?.length) {
      gsap.from(links, {
        x: 40, opacity: 0, duration: 0.45, stagger: 0.06,
        ease: "power3.out", delay: 0.2,
      });
    }
  }, []);

  const closeMenu = useCallback(() => {
    gsap.to(menuRef.current, {
      x: "100%",
      duration: 0.4,
      ease: "power4.in",
      onComplete: () => {
        setMenuOpen(false);
        document.body.style.overflow = "";
      },
    });
  }, []);

  const scrollTo = useCallback((href: string) => {
    closeMenu();
    setTimeout(() => {
      document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
    }, menuOpen ? 420 : 0);
  }, [closeMenu, menuOpen]);

  // Close on Escape key
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape" && menuOpen) closeMenu(); };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [menuOpen, closeMenu]);

  const isLight = !scrolled; // transparent over hero → use dark text on light bg

  return (
    <>
      {/* ── Main nav bar ──────────────────────────────────── */}
      <header
        ref={navRef}
        className="fixed top-0 left-0 right-0 z-[800]"
        style={{ willChange: "transform" }}
      >
        {/* Backdrop — only visible after scroll */}
        <div
          className="absolute inset-0 transition-all duration-500"
          style={{
            background: scrolled ? "rgba(247,243,236,0.92)" : "transparent",
            backdropFilter: scrolled ? "blur(12px)" : "none",
            borderBottom: scrolled ? "1px solid rgba(201,161,74,0.15)" : "none",
            boxShadow: scrolled ? "0 2px 24px rgba(26,26,26,0.06)" : "none",
          }}
          aria-hidden="true"
        />

        <div className="relative container mx-auto px-6 lg:px-16 max-w-7xl">
          <div className="flex items-center justify-between h-[72px]">

            {/* ── Logo ────────────────────────────────────── */}
           <button
          onClick={() => handleNavClick("#hero")}
          className="flex items-center group"
          aria-label="Back to top"
        >
          <img
            src="/logo.png"
            alt="SAMX Logo"
            className="h-12 md:h-14 w-auto object-contain transition-transform duration-300 group-hover:scale-105"
          />
        </button>

            {/* ── Desktop nav links ────────────────────────── */}
            <nav className="hidden lg:flex items-center gap-7" aria-label="Main navigation">
              {LINKS.map((link) => (
                <button
                  key={link.label}
                  onClick={() => scrollTo(link.href)}
                  data-cursor="Go"
                  className="relative font-sans text-[11px] tracking-[0.22em] uppercase text-warm-gray hover:text-charcoal transition-colors duration-200 cursor-none group"
                >
                  {link.label}
                  {/* underline hover */}
                  <span className="absolute -bottom-0.5 left-0 w-0 h-px bg-gold transition-all duration-300 group-hover:w-full" />
                </button>
              ))}
            </nav>

            {/* ── Desktop CTA ──────────────────────────────── */}
            <div className="hidden lg:block">
              <button
                onClick={() => scrollTo("#appointment")}
                data-cursor="Book"
                className="magnetic-btn btn-primary cursor-none"
                style={{ padding: "0.7rem 1.8rem", fontSize: "0.65rem" }}
              >
                Book Now
              </button>
            </div>

            {/* ── Mobile: Book + Hamburger ─────────────────── */}
            <div className="flex lg:hidden items-center gap-4">
              <button
                onClick={() => scrollTo("#appointment")}
                className="hidden items-center font-sans text-[10px] tracking-[0.25em] uppercase text-gold border border-gold/50 rounded-full px-4 py-2 cursor-none transition-colors hover:bg-gold hover:text-cream"
              >
                Book
              </button>

              {/* Hamburger */}
              <button
                onClick={menuOpen ? closeMenu : openMenu}
                aria-label={menuOpen ? "Close menu" : "Open menu"}
                aria-expanded={menuOpen}
                className="relative w-10 h-10 flex items-center justify-center cursor-none z-10"
              >
                <span className="sr-only">{menuOpen ? "Close" : "Open"} menu</span>
                <div className="w-6 flex flex-col gap-[5px]">
                  <span
                    className="block h-[1.5px] bg-charcoal origin-center transition-all duration-300"
                    style={{
                      transform: menuOpen ? "translateY(6.5px) rotate(45deg)" : "none",
                    }}
                  />
                  <span
                    className="block h-[1.5px] bg-charcoal transition-all duration-200"
                    style={{ opacity: menuOpen ? 0 : 1, transform: menuOpen ? "scaleX(0)" : "scaleX(1)" }}
                  />
                  <span
                    className="block h-[1.5px] bg-charcoal origin-center transition-all duration-300"
                    style={{
                      transform: menuOpen ? "translateY(-6.5px) rotate(-45deg)" : "none",
                    }}
                  />
                </div>
              </button>
            </div>

          </div>
        </div>
      </header>

      {/* ── Mobile full-screen menu ────────────────────────── */}
      <div
        ref={menuRef}
        className="fixed inset-0 z-[795] flex flex-col bg-cream lg:hidden"
        style={{ transform: "translateX(100%)" }}
        aria-hidden={!menuOpen}
        role="dialog"
        aria-label="Navigation menu"
      >
        {/* Top bar inside menu */}
        <div className="flex items-center justify-between px-6 h-[72px] border-b border-beige flex-shrink-0">
          <span className="font-display text-[28px] text-charcoal tracking-wide">MAK</span>
          <button
            onClick={closeMenu}
            aria-label="Close menu"
            className="w-10 h-10 flex items-center justify-center cursor-none"
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} className="w-6 h-6 text-charcoal">
              <path strokeLinecap="round" d="M6 6l12 12M6 18L18 6" />
            </svg>
          </button>
        </div>

        {/* Menu links */}
        <div
          ref={menuLinksRef}
          className="flex flex-col justify-center flex-1 px-8 gap-2 overflow-y-auto"
        >
          {[...LINKS, { label: "Book Now", href: "#appointment" }].map((link, i) => (
            <button
              key={link.label}
              onClick={() => scrollTo(link.href)}
              className={`menu-link text-left py-3 border-b cursor-none group transition-colors duration-150 ${
                link.label === "Book Now"
                  ? "border-transparent mt-4"
                  : "border-beige"
              }`}
            >
              {link.label === "Book Now" ? (
                <span className="inline-block font-sans text-sm font-semibold tracking-[0.25em] uppercase text-cream bg-charcoal rounded-full px-8 py-4 w-full text-center">
                  ✂ Book Your Cut
                </span>
              ) : (
                <div className="flex items-center justify-between">
                  <span className="font-display text-[clamp(32px,8vw,52px)] leading-none text-charcoal group-hover:text-gold transition-colors duration-200">
                    {link.label.toUpperCase()}
                  </span>
                  <span className="font-sans text-xs text-warm-gray opacity-0 group-hover:opacity-100 transition-opacity">
                    0{i + 1}
                  </span>
                </div>
              )}
            </button>
          ))}
        </div>

        {/* Footer strip */}
        <div className="px-8 py-6 border-t border-beige flex items-center justify-between flex-shrink-0">
          <p className="font-sans text-xs text-warm-gray tracking-wide">
            Sharp Looks. Real Craft.
          </p>
          <div className="flex gap-4">
            <a href="#" data-cursor="Instagram" className="font-sans text-xs text-warm-gray hover:text-gold transition-colors">IG</a>
            <a href="#" data-cursor="TikTok" className="font-sans text-xs text-warm-gray hover:text-gold transition-colors">TT</a>
          </div>
        </div>
      </div>

      {/* ── Backdrop scrim (tap to close) ─────────────────── */}
      {menuOpen && (
        <div
          className="fixed inset-0 z-[790] lg:hidden"
          onClick={closeMenu}
          aria-hidden="true"
        />
      )}
    </>
  );
}
