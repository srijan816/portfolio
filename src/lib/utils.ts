import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

/** Concatenate class names with Tailwind merge dedupe. */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/** Clamp a number between min and max. */
export function clamp(n: number, min: number, max: number) {
  return Math.min(max, Math.max(min, n));
}

/** Linear interpolation. */
export function lerp(a: number, b: number, t: number) {
  return a + (b - a) * t;
}

/** Sleep helper. */
export const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));

/** Format a number with a suffix and optional decimals. */
export function formatStat(value: number, suffix = "", decimals = 0) {
  return `${value.toFixed(decimals)}${suffix}`;
}

/** Stable string hash for client-side cache keys. */
export function hash(str: string) {
  let h = 0;
  for (let i = 0; i < str.length; i++) {
    h = (h << 5) - h + str.charCodeAt(i);
    h |= 0;
  }
  return h.toString(36);
}
