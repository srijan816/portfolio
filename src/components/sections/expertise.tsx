"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import * as Lucide from "lucide-react";
import { content } from "@/lib/content";
import { SectionHeader } from "@/components/ui/section-header";
import { cn } from "@/lib/utils";
import type { Skill } from "@/data/types";

/**
 * Expertise — masonry/grid of skill cards. Each card has a progress ring
 * that animates from 0 to the skill's proficiency on enter, and lifts on hover.
 */
export function Expertise() {
  const { skills } = content;

  return (
    <section id="expertise" className="section" aria-label="Expertise and skills">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Expertise"
          title="The system builder's stack."
          description="Each track is a real production system — not a tutorial."
        />

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {skills.map((s, i) => (
            <SkillCard key={s.id} skill={s} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}

function SkillCard({ skill, index }: { skill: Skill; index: number }) {
  const Icon = (Lucide as unknown as Record<string, Lucide.LucideIcon>)[
    skill.icon
  ] ?? Lucide.Sparkles;
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.5, delay: index * 0.06 }}
      whileHover={{ y: -6 }}
      className="group relative overflow-hidden rounded-2xl border border-border bg-bg-elev/40 p-6 transition-shadow duration-300 hover:border-cyan/40 hover:shadow-[0_0_32px_color-mix(in_oklab,var(--cyan)_20%,transparent)]"
      data-cursor="hover"
    >
      {/* hover gradient backdrop */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
        style={{
          background:
            "radial-gradient(ellipse at top right, color-mix(in oklab, var(--cyan) 12%, transparent), transparent 60%)",
        }}
      />

      <div className="relative flex items-start gap-4">
        {/* Progress ring + icon */}
        <div className="relative shrink-0">
          <ProgressRing value={inView ? skill.progress : 0} />
          <div
            className="absolute inset-0 grid place-items-center"
            style={{
              filter: "drop-shadow(0 0 8px color-mix(in oklab, var(--cyan) 35%, transparent))",
            }}
          >
            <motion.div
              animate={inView ? { scale: [1, 1.08, 1] } : {}}
              transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
              className="grid h-10 w-10 place-items-center rounded-xl border border-border-strong bg-bg-elev-2 text-cyan"
            >
              <Icon className="h-5 w-5" />
            </motion.div>
          </div>
        </div>

        <div className="min-w-0 flex-1">
          <h3 className="font-display text-lg font-semibold leading-tight">
            {skill.title}
          </h3>
          <p className="mt-1 text-xs text-muted">
            {skill.progress}% production-grade
          </p>
        </div>
      </div>

      <ul className="relative mt-5 space-y-2">
        {skill.bullets.map((b, j) => (
          <li
            key={j}
            className={cn(
              "relative pl-4 text-sm text-muted transition-colors duration-200 group-hover:text-text",
              "before:absolute before:left-0 before:top-2 before:h-1.5 before:w-1.5 before:rounded-full before:bg-gradient-primary"
            )}
          >
            {b}
          </li>
        ))}
      </ul>
    </motion.div>
  );
}

function ProgressRing({ value, size = 64, stroke = 3 }: { value: number; size?: number; stroke?: number }) {
  const r = (size - stroke) / 2;
  const c = 2 * Math.PI * r;
  return (
    <svg width={size} height={size} className="-rotate-90">
      <defs>
        <linearGradient id={`ring-${value}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="var(--cyan)" />
          <stop offset="50%" stopColor="var(--purple)" />
          <stop offset="100%" stopColor="var(--magenta)" />
        </linearGradient>
      </defs>
      <circle
        cx={size / 2}
        cy={size / 2}
        r={r}
        fill="none"
        stroke="rgba(255,255,255,0.08)"
        strokeWidth={stroke}
      />
      <motion.circle
        cx={size / 2}
        cy={size / 2}
        r={r}
        fill="none"
        stroke={`url(#ring-${value})`}
        strokeWidth={stroke}
        strokeLinecap="round"
        strokeDasharray={c}
        initial={{ strokeDashoffset: c }}
        animate={{ strokeDashoffset: c - (c * value) / 100 }}
        transition={{ duration: 1.4, ease: "easeOut" }}
        style={{ filter: "drop-shadow(0 0 4px color-mix(in oklab, var(--cyan) 50%, transparent))" }}
      />
    </svg>
  );
}
