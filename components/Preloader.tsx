"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import Image from "next/image";
interface PreloaderProps {
  onComplete: () => void;
}

export default function Preloader({ onComplete }: PreloaderProps) {
  const overlayRef = useRef<HTMLDivElement>(null);
  const logoRef = useRef<HTMLDivElement>(null);
  const taglineRef = useRef<HTMLParagraphElement>(null);
  const swipeRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

    // Letter-by-letter reveal of "MAK"
    const letters = logoRef.current?.querySelectorAll(".letter");

    tl.set(overlayRef.current, { opacity: 1 })
      .from(letters ?? [], {
        y: 60,
        opacity: 0,
        duration: 0.7,
        stagger: 0.08,
      })
      .from(
        taglineRef.current,
        { opacity: 0, y: 10, duration: 0.5 },
        "-=0.2"
      )
      .to(progressRef.current, { scaleX: 1, duration: 0.8, ease: "power2.inOut" }, "-=0.3")
      // Hold then exit
      .to({}, { duration: 0.4 })
      .to(swipeRef.current, {
        x: "101%",
        duration: 0.7,
        ease: "power4.inOut",
      })
      .to(
        overlayRef.current,
        {
          y: "-101%",
          duration: 0.8,
          ease: "power4.inOut",
          onComplete,
        },
        "-=0.5"
      );

    return () => { tl.kill(); };
  }, [onComplete]);

  return (
    <div ref={overlayRef} className="preloader" aria-hidden="true">
      {/* Gold swipe element */}
      <div
        ref={swipeRef}
        className="absolute inset-0"
        style={{
          background: "linear-gradient(135deg, #C9A14A 0%, #D4B96A 100%)",
          transform: "translateX(-101%)",
          zIndex: 1,
        }}
      />

      {/* Content */}
      <div className="relative z-10 text-center select-none">
        {/* Logo */}
          <div className="flex justify-center">
            <Image
              src="/logo.png" // Replace with your logo path
              alt="Clearway Logo"
              width={220}
              height={80}
              priority
              className="h-auto w-44 md:w-56 object-contain"
            />
          </div>


        {/* Progress bar */}
        <div className="mt-10 mx-auto w-32 h-[1px] bg-white/20 overflow-hidden rounded">
          <div
            ref={progressRef}
            className="h-full bg-gold origin-left"
            style={{ transform: "scaleX(0)" }}
          />
        </div>
      </div>
    </div>
  );
}
