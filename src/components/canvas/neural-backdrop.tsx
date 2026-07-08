"use client";

import { NeuralField } from "./neural-field";

/**
 * Subtle neural / particle field rendered behind the entire site.
 * Vanilla 2D canvas — no WebGL, no three.js, no R3F. Loads instantly,
 * runs buttery-smooth on any device, and matches the PRD's "subtle 3D
 * look" with the same connection lines + mouse-reactivity.
 */
export function NeuralBackdrop() {
  return (
    <div
      aria-hidden
      className="pointer-events-none fixed inset-0 z-0 opacity-60"
      style={{
        maskImage:
          "radial-gradient(ellipse 80% 60% at 50% 0%, black 30%, transparent 80%)",
        WebkitMaskImage:
          "radial-gradient(ellipse 80% 60% at 50% 0%, black 30%, transparent 80%)",
      }}
    >
      <NeuralField />
    </div>
  );
}
