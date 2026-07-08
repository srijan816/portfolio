"use client";

import { motion, type Variants } from "framer-motion";
import { cn } from "@/lib/utils";

type Props = {
  text: string;
  className?: string;
  delay?: number;
  /** ms between each letter */
  stagger?: number;
  /** Initial Y offset of letters, in px. */
  offset?: number;
};

const letterVariants: Variants = {
  hidden: { opacity: 0, y: 24, filter: "blur(8px)" },
  show: (i: number) => ({
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { delay: i * 0.025, duration: 0.6, ease: [0.16, 1, 0.3, 1] },
  }),
};

/**
 * Splits a string into letters and animates them in with a stagger.
 * Whitespace is preserved with non-breaking spaces so layout doesn't shift.
 */
export function KineticText({
  text,
  className,
  delay = 0,
  stagger = 0.025,
  offset = 24,
}: Props) {
  const letters = Array.from(text);
  return (
    <span
      className={cn("inline-block", className)}
      aria-label={text}
      style={{ ["--kt-offset" as string]: `${offset}px` }}
    >
      {letters.map((char, i) => (
        <motion.span
          key={`${char}-${i}`}
          aria-hidden
          custom={i}
          variants={letterVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-100px" }}
          transition={{
            delay: delay + i * stagger,
            duration: 0.6,
            ease: [0.16, 1, 0.3, 1],
          }}
          className="kinetic-letter"
          style={{ whiteSpace: char === " " ? "pre" : "normal" }}
        >
          {char === " " ? " " : char}
        </motion.span>
      ))}
    </span>
  );
}
