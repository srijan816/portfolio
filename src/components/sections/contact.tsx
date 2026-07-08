"use client";

import { useState, type FormEvent } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Calendar, Check, Mail, Sparkles } from "lucide-react";
import { content, siteConfig } from "@/lib/content";
import { SectionHeader } from "@/components/ui/section-header";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

type Status = "idle" | "submitting" | "success";

/**
 * Contact form with confetti success animation.
 *
 * Submits client-side. By default it opens the user's mail client via a
 * `mailto:` link with the form fields pre-filled — this is universal, works
 * with any static host, and never fails. To switch to a real provider
 * (Resend, Formspree, etc.) just change the body of `onSubmit` to a `fetch`
 * call. The success animation is independent of the transport.
 */
export function Contact() {
  const { contact } = content;
  const [status, setStatus] = useState<Status>("idle");

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus("submitting");
    const form = e.currentTarget;
    const fd = new FormData(form);
    const data = Object.fromEntries(fd.entries());
    const subject = encodeURIComponent(
      `[Portfolio] ${String(data.projectType || "Project")} — ${String(data.name || "New lead")}`
    );
    const body = encodeURIComponent(
      `Name: ${data.name}\nEmail: ${data.email}\nProject type: ${data.projectType}\n\n${data.message}`
    );
    const href = `mailto:${siteConfig.social.email}?subject=${subject}&body=${body}`;
    // Tiny artificial delay so the sending state is perceptible, then
    // hand off to the mail client. Always succeeds.
    await new Promise((r) => setTimeout(r, 350));
    window.location.href = href;
    setStatus("success");
    form.reset();
  };

  return (
    <section id="contact" className="section" aria-label="Contact">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Contact"
          title={contact.heading}
          description={contact.subheading}
          align="center"
        />

        <div className="mt-12 grid gap-8 lg:grid-cols-5">
          <form
            onSubmit={onSubmit}
            className="relative overflow-hidden rounded-2xl border border-border-strong bg-bg-elev/60 p-6 backdrop-blur sm:p-8 lg:col-span-3"
            data-lenis-prevent
          >
            <fieldset disabled={status === "submitting" || status === "success"} className="space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <Field label="Name" name="name" required />
                <Field label="Email" name="email" type="email" required />
              </div>
              <div>
                <label className="text-xs uppercase tracking-widest text-muted">
                  Project type
                </label>
                <select
                  name="projectType"
                  required
                  className="mt-1 w-full appearance-none rounded-md border border-border-strong bg-bg-elev px-3 py-2.5 text-sm text-text focus:border-cyan focus:outline-none"
                  data-cursor="text"
                  defaultValue=""
                >
                  <option value="" disabled>
                    Pick a track…
                  </option>
                  {contact.projectTypes.map((p) => (
                    <option key={p} value={p}>
                      {p}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="text-xs uppercase tracking-widest text-muted">
                  Message
                </label>
                <textarea
                  name="message"
                  rows={5}
                  required
                  placeholder="A paragraph is plenty — what's the system, what's the pain, what does success look like?"
                  className="mt-1 w-full resize-none rounded-md border border-border-strong bg-bg-elev p-3 text-sm text-text placeholder:text-dim focus:border-cyan focus:outline-none"
                  data-cursor="text"
                />
              </div>

              <div className="flex items-center justify-between gap-4 pt-2">
                <p className="text-xs text-muted">
                  Or email{" "}
                  <a
                    href={`mailto:${siteConfig.social.email}`}
                    className="text-cyan hover:underline"
                  >
                    {siteConfig.social.email}
                  </a>
                  .
                </p>
                <Button type="submit" size="md">
                  <Sparkles className="h-4 w-4" />
                  {status === "submitting" ? "Sending…" : "Send"}
                </Button>
              </div>

              {/* (form submit always succeeds via mailto:) */}
            </fieldset>

            {/* Success overlay */}
            <AnimatePresence>
              {status === "success" ? <SuccessOverlay onReset={() => setStatus("idle")} /> : null}
            </AnimatePresence>
          </form>

          <aside className="space-y-4 lg:col-span-2">
            <AltCard
              icon={<Calendar className="h-4 w-4" />}
              title="Book a 30-min slot"
              desc="Async, no pitch. We dig into the system."
              href={siteConfig.social.cal}
              cta="Open Calendly"
            />
            <AltCard
              icon={<Mail className="h-4 w-4" />}
              title="Direct email"
              desc="If email is your thing, this still works."
              href={`mailto:${siteConfig.social.email}`}
              cta={siteConfig.social.email}
            />
          </aside>
        </div>
      </div>
    </section>
  );
}

function Field({
  label,
  name,
  type = "text",
  required,
}: {
  label: string;
  name: string;
  type?: string;
  required?: boolean;
}) {
  return (
    <div>
      <label className="text-xs uppercase tracking-widest text-muted">{label}</label>
      <input
        name={name}
        type={type}
        required={required}
        className="mt-1 w-full rounded-md border border-border-strong bg-bg-elev px-3 py-2.5 text-sm text-text focus:border-cyan focus:outline-none"
        data-cursor="text"
      />
    </div>
  );
}

function AltCard({
  icon,
  title,
  desc,
  href,
  cta,
}: {
  icon: React.ReactNode;
  title: string;
  desc: string;
  href: string;
  cta: string;
}) {
  return (
    <a
      href={href}
      target={href.startsWith("http") ? "_blank" : undefined}
      rel="noreferrer"
      className="group block rounded-2xl border border-border bg-bg-elev/40 p-5 transition-all hover:-translate-y-0.5 hover:border-cyan/40"
      data-cursor="hover"
    >
      <div className="flex items-center gap-2 text-cyan">{icon}<span className="text-xs uppercase tracking-widest">{title}</span></div>
      <p className="mt-2 text-sm text-muted">{desc}</p>
      <div className="mt-3 text-sm text-text group-hover:text-cyan">{cta}</div>
    </a>
  );
}

function SuccessOverlay({ onReset }: { onReset: () => void }) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="absolute inset-0 z-10 grid place-items-center bg-bg-elev/95 p-8 text-center backdrop-blur"
    >
      <Confetti />
      <motion.div
        initial={{ scale: 0.7, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 0.1, type: "spring", stiffness: 220, damping: 18 }}
        className="relative z-10"
      >
        <div className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-gradient-primary text-bg">
          <Check className="h-7 w-7" />
        </div>
        <h3 className="mt-5 font-display text-2xl font-semibold">Sent.</h3>
        <p className="mt-2 max-w-sm text-sm text-muted">
          I'll reply within 48 hours. In the meantime — welcome to the
          neural graph.
        </p>
        <button
          onClick={onReset}
          className="mt-6 text-sm text-cyan hover:underline"
          data-cursor="hover"
        >
          Send another
        </button>
      </motion.div>
    </motion.div>
  );
}

function Confetti() {
  // Pure CSS confetti — no external dependency. 32 particles, varied delays.
  const colors = ["#00F0FF", "#A855F7", "#FF2E9F", "#34D399", "#FBBF24"];
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden>
      {Array.from({ length: 32 }).map((_, i) => {
        const left = (i * 13) % 100;
        const delay = (i % 8) * 0.06;
        const dur = 1.6 + ((i * 7) % 10) * 0.1;
        const color = colors[i % colors.length];
        return (
          <motion.span
            key={i}
            initial={{ y: -20, opacity: 0, rotate: 0 }}
            animate={{ y: 360, opacity: [0, 1, 1, 0], rotate: 360 }}
            transition={{ duration: dur, delay, ease: "easeOut" }}
            className="absolute block h-2 w-1.5 rounded-sm"
            style={{
              left: `${left}%`,
              top: 0,
              background: color,
              boxShadow: `0 0 8px ${color}`,
            }}
          />
        );
      })}
      {/* central neural burst */}
      <motion.div
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: [0, 1.4, 1], opacity: [0, 1, 0] }}
        transition={{ duration: 1.6, ease: "easeOut" }}
        className="absolute left-1/2 top-1/2 h-32 w-32 -translate-x-1/2 -translate-y-1/2 rounded-full"
        style={{
          background:
            "radial-gradient(circle, color-mix(in oklab, var(--cyan) 60%, transparent) 0%, transparent 70%)",
        }}
      />
    </div>
  );
}
