"use client";

import { useEffect, useRef } from "react";
import { motion, useInView, useScroll, useTransform } from "framer-motion";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/dist/ScrollTrigger";
import { useReducedMotion } from "@/hooks/use-reduced-motion";
import { content } from "@/lib/content";
import { SectionHeader } from "@/components/ui/section-header";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

/**
 * Experience timeline — vertical with a glowing connector line that draws
 * as you scroll (GSAP ScrollTrigger). Each entry fades in when reached.
 */
export function Timeline() {
  const reduced = useReducedMotion();
  const { timeline } = content;
  const containerRef = useRef<HTMLDivElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);
  const dotsRef = useRef<Array<HTMLDivElement | null>>([]);

  useEffect(() => {
    if (reduced || !containerRef.current || !lineRef.current) return;
    const ctx = gsap.context(() => {
      // Draw the connector line
      gsap.fromTo(
        lineRef.current,
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: "none",
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top 70%",
            end: "bottom 70%",
            scrub: 0.5,
          },
          transformOrigin: "top center",
        }
      );
      // Pulse each dot in as it enters viewport
      dotsRef.current.forEach((dot) => {
        if (!dot) return;
        gsap.fromTo(
          dot,
          { scale: 0.4, opacity: 0.2 },
          {
            scale: 1,
            opacity: 1,
            duration: 0.6,
            ease: "power2.out",
            scrollTrigger: { trigger: dot, start: "top 80%", toggleActions: "play none none reverse" },
          }
        );
      });
    }, containerRef);
    return () => ctx.revert();
  }, [reduced, timeline.length]);

  return (
    <section id="timeline" className="section" aria-label="Experience timeline">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Path"
          title="Experience timeline."
          description="A scroll-drawn thread through the last few years."
        />

        <div ref={containerRef} className="relative mt-16">
          {/* Connector line */}
          <div
            aria-hidden
            className="absolute left-4 top-0 bottom-0 w-px bg-border-strong md:left-1/2"
          />
          <div
            ref={lineRef}
            aria-hidden
            className="absolute left-4 top-0 bottom-0 w-px md:left-1/2"
            style={{
              background:
                "linear-gradient(180deg, var(--cyan), var(--purple), var(--magenta))",
              boxShadow: "0 0 12px color-mix(in oklab, var(--cyan) 60%, transparent)",
            }}
          />

          <ol className="space-y-12">
            {timeline.map((t, i) => {
              const isLeft = i % 2 === 0;
              return (
                <li
                  key={`${t.date}-${i}`}
                  className="relative grid grid-cols-9 items-start gap-4 md:gap-8"
                >
                  {/* Dot */}
                  <div
                    ref={(el) => {
                      dotsRef.current[i] = el;
                    }}
                    className="absolute left-4 top-1.5 z-10 -translate-x-1/2 md:left-1/2"
                    aria-hidden
                  >
                    <div className="h-3 w-3 rounded-full bg-gradient-primary shadow-[0_0_12px_var(--cyan)]" />
                  </div>

                  {/* Card */}
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-80px" }}
                    transition={{ duration: 0.5, delay: i * 0.05 }}
                    className={`col-span-9 ml-10 md:col-span-4 md:ml-0 ${
                      isLeft ? "md:col-start-1" : "md:col-start-6"
                    }`}
                  >
                    <div className="rounded-xl border border-border bg-bg-elev/60 p-5">
                      <div className="text-xs uppercase tracking-widest text-cyan">
                        {t.date}
                      </div>
                      <h3 className="mt-1 font-display text-lg font-semibold">
                        {t.role}
                      </h3>
                      <div className="text-sm text-muted">{t.org}</div>
                      <p className="mt-3 text-sm leading-relaxed text-text">
                        {t.description}
                      </p>
                    </div>
                  </motion.div>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
