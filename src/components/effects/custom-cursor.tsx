"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Custom glowing orb cursor: cyan ring + inner dot, scales on interactive
 * elements, hidden on touch devices via CSS.
 */
export function CustomCursor() {
  const ringRef = useRef<HTMLDivElement>(null);
  const dotRef = useRef<HTMLDivElement>(null);
  const [hidden, setHidden] = useState(false);
  const [variant, setVariant] = useState<"default" | "hover" | "text">("default");

  useEffect(() => {
    if (typeof window === "undefined") return;
    // Skip on touch
    if (window.matchMedia("(hover: none)").matches) {
      setHidden(true);
      return;
    }

    let mouseX = window.innerWidth / 2;
    let mouseY = window.innerHeight / 2;
    let ringX = mouseX;
    let ringY = mouseY;
    let dotX = mouseX;
    let dotY = mouseY;
    let raf = 0;

    const onMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
    };

    const onOver = (e: MouseEvent) => {
      const t = e.target as HTMLElement | null;
      if (!t) return;
      if (t.closest("a, button, [role='button'], input, textarea, select, [data-cursor='hover']")) {
        setVariant("hover");
      } else if (t.closest("[data-cursor='text'], p, h1, h2, h3, h4, h5, h6, li, span")) {
        setVariant("text");
      } else {
        setVariant("default");
      }
    };

    const onLeave = () => setHidden(true);
    const onEnter = () => setHidden(false);

    const tick = () => {
      // Dot follows tightly
      dotX += (mouseX - dotX) * 0.85;
      dotY += (mouseY - dotY) * 0.85;
      // Ring follows with inertia
      ringX += (mouseX - ringX) * 0.18;
      ringY += (mouseY - ringY) * 0.18;

      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${dotX}px, ${dotY}px, 0)`;
      }
      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${ringX}px, ${ringY}px, 0)`;
      }
      raf = requestAnimationFrame(tick);
    };

    document.addEventListener("mousemove", onMove, { passive: true });
    document.addEventListener("mouseover", onOver, { passive: true });
    document.addEventListener("mouseleave", onLeave);
    document.addEventListener("mouseenter", onEnter);
    raf = requestAnimationFrame(tick);

    return () => {
      document.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseover", onOver);
      document.removeEventListener("mouseleave", onLeave);
      document.removeEventListener("mouseenter", onEnter);
      cancelAnimationFrame(raf);
    };
  }, []);

  if (hidden) return null;

  const ringScale = variant === "hover" ? 1.8 : variant === "text" ? 0.5 : 1;
  const dotScale = variant === "hover" ? 0 : variant === "text" ? 0.4 : 1;
  const ringColor =
    variant === "hover" ? "var(--magenta)" : variant === "text" ? "var(--purple)" : "var(--cyan)";

  return (
    <>
      <div
        ref={ringRef}
        className="custom-cursor pointer-events-none fixed left-0 top-0 z-[200] mix-blend-difference"
        style={{
          width: 32,
          height: 32,
          marginLeft: -16,
          marginTop: -16,
          border: `1.5px solid ${ringColor}`,
          borderRadius: "9999px",
          transition: "width 200ms, height 200ms, margin 200ms, border-color 200ms",
          scale: ringScale.toString(),
          willChange: "transform",
        }}
        aria-hidden
      />
      <div
        ref={dotRef}
        className="custom-cursor pointer-events-none fixed left-0 top-0 z-[200]"
        style={{
          width: 5,
          height: 5,
          marginLeft: -2.5,
          marginTop: -2.5,
          background: "white",
          borderRadius: "9999px",
          transition: "opacity 150ms, width 200ms, height 200ms, margin 200ms",
          opacity: dotScale,
          willChange: "transform",
        }}
        aria-hidden
      />
    </>
  );
}
