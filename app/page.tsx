"use client";

import { useEffect, useState, useCallback } from "react";

// ── Eagerly loaded (critical path) ───────────────────────
import Hero         from "@/components/Hero";
import Navbar       from "@/components/Navbar";
import Preloader    from "@/components/Preloader";
import CustomCursor from "@/components/CustomCursor";
import StickyBookButton from "@/components/StickyBookButton";

// ── Lazily loaded (below-fold sections) ──────────────────
import dynamic from "next/dynamic";

const About       = dynamic(() => import("@/components/About"));
const Team        = dynamic(() => import("@/components/Team"));
const Gallery     = dynamic(() => import("@/components/Gallery"));
const TikTokFeed  = dynamic(() => import("@/components/TikTokFeed"));
const Reviews     = dynamic(() => import("@/components/Reviews"));
const LocationMap = dynamic(() => import("@/components/LocationMap"));
const Appointment = dynamic(() => import("@/components/Appointment"));
const Footer      = dynamic(() => import("@/components/Footer"));

export default function Home() {
  const [preloaderDone, setPreloaderDone] = useState(false);

  // Init Lenis smooth scroll after preloader exits
  useEffect(() => {
    if (!preloaderDone) return;

    (async () => {
      const { initLenis } = await import("@/lib/gsap");
      await initLenis();
    })();
  }, [preloaderDone]);

  // Scroll to #appointment section
  const scrollToBooking = useCallback(() => {
    document.getElementById("appointment")?.scrollIntoView({ behavior: "smooth" });
  }, []);

  return (
    <>
      {/* Custom cursor (desktop only) */}
      <CustomCursor />

      {/* Navigation — rendered outside preloader so it animates in after */}
      {preloaderDone && <Navbar />}

      {/* Animated preloader */}
      {!preloaderDone && (
        <Preloader onComplete={() => setPreloaderDone(true)} />
      )}

      {/* Main content — rendered immediately but hidden under preloader */}
      <main
        className="relative"
        style={{ visibility: preloaderDone ? "visible" : "hidden" }}
        aria-hidden={!preloaderDone}
      >
        {/* 1. Hero */}
        <Hero onBookClick={scrollToBooking} />

        {/* 2. About */}
        <About />

        {/* 3. Team */}
        <Team />

        {/* 4. Gallery */}
        <Gallery />

        {/* 5. TikTok feed */}
        <TikTokFeed />

        {/* 6. Reviews */}
        <Reviews />

        {/* 7. Appointment booking */}
        <Appointment />

        {/* 8. Location / map */}
        <LocationMap />


        {/* 9. Footer */}
        <Footer />
      </main>

      {/* Sticky booking button (appears after scrolling past hero) */}
      {preloaderDone && <StickyBookButton />}
    </>
  );
}
