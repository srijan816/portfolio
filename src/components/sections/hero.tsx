"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, Bot, Sparkles } from "lucide-react";
import { content } from "@/lib/content";
import { Button } from "@/components/ui/button";
import { KineticText } from "@/components/ui/kinetic-text";
import { cn } from "@/lib/utils";

/**
 * Hero — full viewport. Features a typing+glitch effect on the name, a
 * staggered tagline reveal, a rotating expertise subtitle, and dual CTAs.
 * The R3F neural field sits behind it via NeuralBackdrop in the root layout.
 */
export function Hero() {
  const { profile } = content;
  const [expertiseIndex, setExpertiseIndex] = useState(0);
  const [glitch, setGlitch] = useState(false);

  // Cycle through expertise strings
  useEffect(() => {
    const id = setInterval(() => {
      setExpertiseIndex((i) => (i + 1) % profile.expertise.length);
    }, 2400);
    return () => clearInterval(id);
  }, [profile.expertise.length]);

  // Glitch effect on the name every few seconds
  useEffect(() => {
    const id = setInterval(() => {
      setGlitch(true);
      setTimeout(() => setGlitch(false), 220);
    }, 4200);
    return () => clearInterval(id);
  }, []);

  return (
    <section
      id="top"
      className="relative flex min-h-[100svh] items-center justify-center overflow-hidden pt-24"
      aria-label="Hero"
    >
      <div className="relative z-10 mx-auto flex w-full max-w-6xl flex-col items-center px-4 text-center sm:px-6 lg:px-8">
        {/* Eyebrow */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="mb-6 inline-flex items-center gap-2 rounded-full border border-border-strong bg-bg-elev/60 px-3 py-1 text-xs uppercase tracking-widest text-muted backdrop-blur"
        >
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-cyan opacity-60" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-cyan" />
          </span>
          <span>Online · orchestrating systems</span>
        </motion.div>

        {/* Name with glitch */}
        <div className="relative">
          <h1 className="font-display text-5xl font-semibold leading-[0.95] tracking-tighter sm:text-6xl md:text-7xl lg:text-[7.5rem]">
            <KineticText text={profile.name} stagger={0.06} delay={0.2} />
          </h1>
          {/* Glitch ghost layer (purely decorative — span, not h1, to keep
              a single h1 on the page for SEO) */}
          <span
            aria-hidden="true"
            className={cn(
              "pointer-events-none absolute inset-0 font-display text-5xl font-semibold leading-[0.95] tracking-tighter sm:text-6xl md:text-7xl lg:text-[7.5rem]",
              "mix-blend-screen select-none"
            )}
            style={{
              color: glitch ? "var(--magenta)" : "transparent",
              transform: glitch ? "translate(3px, -1px)" : "translate(0,0)",
              transition: glitch
                ? "transform 60ms linear, color 60ms linear"
                : "transform 220ms ease, color 220ms ease",
              textShadow: glitch
                ? "-3px 0 var(--cyan), 3px 0 var(--purple)"
                : "none",
            }}
          >
            {profile.name}
          </span>
        </div>

        {/* Tagline */}
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 1.0 }}
          className="mt-8 max-w-2xl font-display text-xl font-light leading-snug text-text sm:text-2xl md:text-3xl"
        >
          {profile.tagline}
        </motion.p>

        {/* Rotating expertise */}
        <div className="mt-6 flex h-8 items-center text-base text-muted sm:text-lg">
          <span className="mr-2 opacity-60">Specialized in</span>
          <div className="relative h-7 w-[280px] overflow-hidden text-left sm:w-[420px]">
            <AnimatePresence mode="wait">
              <motion.span
                key={expertiseIndex}
                initial={{ y: 24, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: -24, opacity: 0 }}
                transition={{ duration: 0.4, ease: "easeOut" }}
                className="absolute inset-0 text-gradient"
              >
                {profile.expertise[expertiseIndex]}
              </motion.span>
            </AnimatePresence>
          </div>
        </div>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 1.3 }}
          className="mt-12 flex flex-col items-center gap-3 sm:flex-row sm:gap-4"
        >
          <a href="#projects" data-cursor="hover">
            <Button size="lg" className="px-7">
              <Sparkles className="h-4 w-4" />
              Explore my systems
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </Button>
          </a>
          <a href="#twin" data-cursor="hover">
            <Button size="lg" variant="secondary" className="px-7">
              <Bot className="h-4 w-4" />
              Talk to my digital twin
            </Button>
          </a>
        </motion.div>
      </div>

      {/* Scroll indicator — anchored to viewport bottom, not content block */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6, delay: 1.8 }}
        className="pointer-events-none absolute inset-x-0 bottom-[max(2rem,env(safe-area-inset-bottom,0px))] z-10 flex justify-center"
        aria-hidden
      >
        <div className="flex flex-col items-center gap-2 text-muted">
          <span className="text-[10px] uppercase tracking-[0.3em]">Scroll</span>
          <div className="relative h-10 w-px overflow-hidden bg-border-strong">
            <motion.div
              initial={{ y: -10 }}
              animate={{ y: 40 }}
              transition={{
                duration: 1.6,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="absolute left-0 top-0 h-3 w-px bg-cyan"
              style={{ boxShadow: "0 0 8px var(--cyan)" }}
            />
          </div>
        </div>
      </motion.div>

      {/* Bottom gradient fade so hero flows into the next section */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 bottom-0 z-[1] h-32 bg-gradient-to-b from-transparent to-bg"
      />
    </section>
  );
}
