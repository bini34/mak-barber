"use client";

import { useEffect, useRef, useCallback } from "react";
import { gsap } from "gsap";

export default function CustomCursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const labelRef = useRef<HTMLDivElement>(null);

  const setLabel = useCallback((text: string) => {
    if (!labelRef.current) return;
    labelRef.current.textContent = text;
    gsap.to(labelRef.current, { opacity: text ? 1 : 0, duration: 0.2 });
  }, []);

  useEffect(() => {
    // Hide on touch devices
    if (window.matchMedia("(hover: none)").matches) return;

    const dot = dotRef.current!;
    const ring = ringRef.current!;
    const label = labelRef.current!;

    let mouseX = 0, mouseY = 0;

    const onMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;

      gsap.to(dot, { x: mouseX, y: mouseY, duration: 0.1, ease: "none" });
      gsap.to(ring, { x: mouseX, y: mouseY, duration: 0.5, ease: "power2.out" });
      gsap.to(label, { x: mouseX + 20, y: mouseY + 12, duration: 0.15, ease: "none" });
    };

    const onEnterLink = (e: MouseEvent) => {
      const el = (e.target as HTMLElement).closest("[data-cursor]");
      const cursorLabel = el?.getAttribute("data-cursor") ?? "View";
      gsap.to(ring, { scale: 1.8, borderColor: "#C9A14A", duration: 0.3 });
      gsap.to(dot, { scale: 0, duration: 0.2 });
      setLabel(cursorLabel);
    };

    const onLeaveLink = () => {
      gsap.to(ring, { scale: 1, borderColor: "#C9A14A", duration: 0.3 });
      gsap.to(dot, { scale: 1, duration: 0.2 });
      setLabel("");
    };

    window.addEventListener("mousemove", onMove, { passive: true });

    // Attach to all interactive elements
    const links = document.querySelectorAll<HTMLElement>(
      "a, button, [data-cursor], .gallery-item, .magnetic-btn"
    );
    links.forEach((el) => {
      el.addEventListener("mouseenter", onEnterLink);
      el.addEventListener("mouseleave", onLeaveLink);
    });

    // Re-scan on DOM changes (for dynamically mounted steps)
    const observer = new MutationObserver(() => {
      document
        .querySelectorAll<HTMLElement>(
          "a, button, [data-cursor], .gallery-item, .magnetic-btn"
        )
        .forEach((el) => {
          el.removeEventListener("mouseenter", onEnterLink);
          el.removeEventListener("mouseleave", onLeaveLink);
          el.addEventListener("mouseenter", onEnterLink);
          el.addEventListener("mouseleave", onLeaveLink);
        });
    });
    observer.observe(document.body, { childList: true, subtree: true });

    return () => {
      window.removeEventListener("mousemove", onMove);
      links.forEach((el) => {
        el.removeEventListener("mouseenter", onEnterLink);
        el.removeEventListener("mouseleave", onLeaveLink);
      });
      observer.disconnect();
    };
  }, [setLabel]);

  return (
    <>
      <div ref={dotRef} className="cursor-dot" aria-hidden="true" />
      <div ref={ringRef} className="cursor-ring" aria-hidden="true" />
      <div ref={labelRef} className="cursor-label" aria-hidden="true" />
    </>
  );
}
