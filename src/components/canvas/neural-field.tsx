"use client";

import { useEffect, useRef } from "react";

/**
 * Neural-field canvas — particles drift in 2D, lines connect nearby
 * particles, and the cursor pushes them away slightly with a colored
 * reaction. Built on a vanilla 2D canvas; no three.js, no R3F.
 *
 * Honors prefers-reduced-motion by drawing a single static frame and
 * skipping the rAF loop.
 */
export function NeuralField() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const rafRef = useRef<number>(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);

    const COUNT = Math.min(110, Math.floor((window.innerWidth * window.innerHeight) / 18000));
    const MAX_LINK_DIST = 130;
    const MOUSE_RADIUS = 160;
    const MOUSE_FORCE = 0.6;

    type P = { x: number; y: number; vx: number; vy: number; r: number; hue: number };
    const particles: P[] = [];

    function resize() {
      if (!canvas || !ctx) return;
      const w = window.innerWidth;
      const h = window.innerHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    function init() {
      particles.length = 0;
      const w = window.innerWidth;
      const h = window.innerHeight;
      for (let i = 0; i < COUNT; i++) {
        particles.push({
          x: Math.random() * w,
          y: Math.random() * h,
          vx: (Math.random() - 0.5) * 0.25,
          vy: (Math.random() - 0.5) * 0.25,
          r: 1.2 + Math.random() * 1.2,
          hue: 170 + Math.random() * 80, // cyan→magenta band
        });
      }
    }

    function draw(mouseX: number, mouseY: number, dt: number) {
      if (!canvas || !ctx) return;
      const w = window.innerWidth;
      const h = window.innerHeight;
      ctx.clearRect(0, 0, w, h);

      // Update positions
      for (const p of particles) {
        p.x += p.vx * dt * 60;
        p.y += p.vy * dt * 60;
        // Mouse repulsion
        const dx = p.x - mouseX;
        const dy = p.y - mouseY;
        const d2 = dx * dx + dy * dy;
        if (d2 < MOUSE_RADIUS * MOUSE_RADIUS && d2 > 1) {
          const d = Math.sqrt(d2);
          const force = (1 - d / MOUSE_RADIUS) * MOUSE_FORCE;
          p.vx += (dx / d) * force;
          p.vy += (dy / d) * force;
        }
        // Damping
        p.vx *= 0.985;
        p.vy *= 0.985;
        // Wrap
        if (p.x < 0) p.x = w;
        if (p.x > w) p.x = 0;
        if (p.y < 0) p.y = h;
        if (p.y > h) p.y = 0;
      }

      // Draw connection lines
      ctx.lineWidth = 0.7;
      for (let i = 0; i < particles.length; i++) {
        const a = particles[i];
        for (let j = i + 1; j < particles.length; j++) {
          const b = particles[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const d = Math.sqrt(dx * dx + dy * dy);
          if (d < MAX_LINK_DIST) {
            const o = (1 - d / MAX_LINK_DIST) * 0.35;
            // Lines are cyan→purple based on midpoint
            const mx = (a.x + b.x) / 2;
            const my = (a.y + b.y) / 2;
            const t = (mx + my) / (w + h);
            const grad = ctx.createLinearGradient(a.x, a.y, b.x, b.y);
            grad.addColorStop(0, `rgba(0, 240, 255, ${o})`);
            grad.addColorStop(1, `rgba(168, 85, 247, ${o * 0.9})`);
            ctx.strokeStyle = grad;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }
      }

      // Draw particles
      for (const p of particles) {
        // glow
        const grad = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.r * 6);
        grad.addColorStop(0, "rgba(0, 240, 255, 0.55)");
        grad.addColorStop(0.4, "rgba(168, 85, 247, 0.18)");
        grad.addColorStop(1, "rgba(168, 85, 247, 0)");
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r * 6, 0, Math.PI * 2);
        ctx.fill();
        // core
        ctx.fillStyle = "rgba(229, 229, 229, 0.9)";
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    let mouseX = -9999;
    let mouseY = -9999;
    let lastT = performance.now();

    function tick(now: number) {
      const dt = Math.min(0.05, (now - lastT) / 1000);
      lastT = now;
      draw(mouseX, mouseY, dt);
      rafRef.current = requestAnimationFrame(tick);
    }

    function onMove(e: MouseEvent) {
      mouseX = e.clientX;
      mouseY = e.clientY;
    }
    function onLeave() {
      mouseX = -9999;
      mouseY = -9999;
    }

    resize();
    init();
    if (reduced) {
      draw(-9999, -9999, 0);
    } else {
      rafRef.current = requestAnimationFrame(tick);
    }

    const onResize = () => {
      resize();
      init();
    };
    window.addEventListener("resize", onResize, { passive: true });
    window.addEventListener("mousemove", onMove, { passive: true });
    window.addEventListener("mouseleave", onLeave);

    return () => {
      cancelAnimationFrame(rafRef.current);
      window.removeEventListener("resize", onResize);
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mouseleave", onLeave);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="h-full w-full"
      style={{ display: "block" }}
    />
  );
}
