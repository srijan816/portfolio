"use client";

import { motion } from "framer-motion";
import { MapPin, Sparkle, Quote } from "lucide-react";
import { content } from "@/lib/content";
import { SectionHeader } from "@/components/ui/section-header";
import { AnimatedCounter } from "@/components/ui/animated-counter";
import { KineticText } from "@/components/ui/kinetic-text";

/**
 * About — two-column layout (portrait + bio) followed by animated stat tiles.
 * Portrait is an animated SVG with a pulsing gradient border + neural nodes.
 */
export function About() {
  const { profile } = content;

  return (
    <section id="about" className="section" aria-label="About">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="About"
          title="The orchestrator."
          description="A short version of the longer story."
        />

        <div className="mt-14 grid gap-12 md:grid-cols-12 md:gap-16">
          {/* Portrait */}
          <div className="md:col-span-5">
            <PortraitFrame />
            <div className="mt-4 flex items-center gap-2 text-sm text-muted">
              <MapPin className="h-4 w-4" />
              {profile.location}
              {profile.pronouns ? (
                <span className="ml-2 text-dim">· {profile.pronouns}</span>
              ) : null}
            </div>
          </div>

          {/* Bio + stats */}
          <div className="md:col-span-7">
            <div className="relative rounded-2xl border border-border bg-bg-elev/40 p-6 sm:p-8">
              <Quote className="absolute right-6 top-6 h-7 w-7 text-cyan opacity-30" />
              <div className="space-y-5 text-base leading-relaxed text-text sm:text-lg">
                {profile.bio.map((para, i) => (
                  <motion.p
                    key={i}
                    initial={{ opacity: 0, y: 12 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-60px" }}
                    transition={{ duration: 0.6, delay: 0.05 * i }}
                    className="[&_strong]:text-gradient [&_strong]:font-semibold"
                  >
                    {para}
                  </motion.p>
                ))}
              </div>
            </div>

            <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-4">
              {profile.stats.map((s, i) => (
                <motion.div
                  key={s.label}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-40px" }}
                  transition={{ duration: 0.5, delay: 0.05 * i }}
                  className="rounded-xl border border-border bg-bg-elev/40 p-4 text-center"
                >
                  <div className="font-display text-3xl font-semibold text-gradient sm:text-4xl">
                    <AnimatedCounter to={s.value} suffix={s.suffix} />
                  </div>
                  <div className="mt-1 text-xs text-muted">{s.label}</div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>

        {/* Tagline below the grid */}
        <div className="mt-20 text-center">
          <KineticText
            text="If it can't be measured, it can't be orchestrated."
            className="font-display text-xl text-text sm:text-2xl md:text-3xl"
            stagger={0.03}
          />
        </div>
      </div>
    </section>
  );
}

function PortraitFrame() {
  return (
    <div className="relative mx-auto aspect-square w-full max-w-sm">
      {/* Pulsing gradient border */}
      <div
        aria-hidden
        className="absolute -inset-1 rounded-3xl bg-gradient-primary opacity-90 blur-[2px]"
        style={{ animation: "pulse 3.5s ease-in-out infinite" }}
      />
      <div
        aria-hidden
        className="absolute -inset-3 rounded-3xl bg-gradient-primary opacity-30 blur-2xl"
      />
      <style jsx>{`
        @keyframes pulse {
          0%, 100% { opacity: 0.6; }
          50% { opacity: 1; }
        }
      `}</style>
      <div className="relative h-full w-full overflow-hidden rounded-3xl border border-border-strong bg-bg-elev">
        <svg
          viewBox="0 0 480 480"
          className="h-full w-full"
          aria-label="Stylized portrait"
        >
          <defs>
            <linearGradient id="ab-bg" x1="0" y1="0" x2="480" y2="480">
              <stop stopColor="#0a0a0a" />
              <stop offset="1" stopColor="#161025" />
            </linearGradient>
            <linearGradient id="ab-line" x1="0" y1="0" x2="480" y2="0">
              <stop stopColor="#00F0FF" />
              <stop offset="0.5" stopColor="#A855F7" />
              <stop offset="1" stopColor="#FF2E9F" />
            </linearGradient>
            <radialGradient id="ab-glow" cx="240" cy="200" r="200" gradientUnits="userSpaceOnUse">
              <stop stopColor="#A855F7" stopOpacity="0.35" />
              <stop offset="1" stopColor="#A855F7" stopOpacity="0" />
            </radialGradient>
          </defs>
          <rect width="480" height="480" fill="url(#ab-bg)" />
          <rect width="480" height="480" fill="url(#ab-glow)" />

          {/* silhouette */}
          <g transform="translate(240,260)" stroke="url(#ab-line)" strokeWidth="2" fill="rgba(255,255,255,0.04)">
            <circle cx="0" cy="-50" r="80" />
            <path d="M -120 200 C -120 100, -60 50, 0 50 C 60 50, 120 100, 120 200 Z" />
          </g>

          {/* neural nodes */}
          <g>
            {[
              { x: 130, y: 150, d: 0 },
              { x: 100, y: 240, d: 0.3 },
              { x: 380, y: 150, d: 0.6 },
              { x: 410, y: 240, d: 0.9 },
              { x: 240, y: 100, d: 1.2 },
            ].map((n, i) => (
              <circle
                key={i}
                cx={n.x}
                cy={n.y}
                r="4"
                fill="#00F0FF"
                style={{
                  filter: "drop-shadow(0 0 6px #00F0FF)",
                  animation: `pulse 2.5s ease-in-out ${n.d}s infinite`,
                }}
              />
            ))}
            <g stroke="url(#ab-line)" strokeWidth="1" strokeOpacity="0.5" fill="none">
              <line x1="130" y1="150" x2="240" y2="100" />
              <line x1="100" y1="240" x2="240" y2="100" />
              <line x1="380" y1="150" x2="240" y2="100" />
              <line x1="410" y1="240" x2="240" y2="100" />
            </g>
          </g>

          <text x="240" y="450" textAnchor="middle" fontFamily="ui-monospace, monospace" fontSize="14" fill="#8A8A8A">
            S · orchestrator
          </text>
        </svg>
      </div>

      {/* Corner sparkle */}
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ delay: 0.4, duration: 0.6 }}
        className="absolute -bottom-3 -right-3 grid h-12 w-12 place-items-center rounded-full border border-border-strong bg-bg-elev"
        aria-hidden
      >
        <Sparkle className="h-5 w-5 text-cyan" />
      </motion.div>
    </div>
  );
}
