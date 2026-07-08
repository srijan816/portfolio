"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, BookOpen, Clock } from "lucide-react";
import { content } from "@/lib/content";
import { SectionHeader } from "@/components/ui/section-header";

/**
 * Insights — teaser cards for blog / talk placeholders. Each card links
 * to a (placeholder) URL. Real data lives in content.json.
 */
export function Insights() {
  const { insights } = content;
  return (
    <section id="insights" className="section" aria-label="Insights and thought leadership">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start gap-6 sm:flex-row sm:items-end sm:justify-between">
          <SectionHeader
            eyebrow="Insights"
            title="Notes from the field."
            description="Short essays on orchestration, EdTech, decision trees, and prompt systems."
          />
          <a
            href="#"
            className="hidden text-sm text-cyan transition-colors hover:text-magenta sm:inline-flex sm:items-center sm:gap-1"
            data-cursor="hover"
          >
            View all
            <ArrowUpRight className="h-4 w-4" />
          </a>
        </div>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {insights.map((post, i) => (
            <motion.a
              key={post.title}
              href={post.url}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: i * 0.06 }}
              className="group flex h-full flex-col rounded-2xl border border-border bg-bg-elev/40 p-5 transition-all hover:-translate-y-1 hover:border-cyan/40 hover:shadow-[0_0_28px_color-mix(in_oklab,var(--cyan)_18%,transparent)]"
              data-cursor="hover"
            >
              <div className="flex items-center justify-between text-xs text-muted">
                <span className="inline-flex items-center gap-1.5">
                  <BookOpen className="h-3.5 w-3.5" />
                  {post.category}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Clock className="h-3.5 w-3.5" />
                  {post.readTime}
                </span>
              </div>
              <h3 className="mt-3 font-display text-lg font-semibold leading-snug">
                {post.title}
              </h3>
              <p className="mt-2 text-sm text-muted">{post.excerpt}</p>
              <div className="mt-auto flex items-center gap-1 pt-4 text-sm text-cyan">
                Read
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}
