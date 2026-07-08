"use client";

import { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight, LayoutGrid, Play } from "lucide-react";
import { GithubIcon } from "@/components/ui/brand-icon";
import { content } from "@/lib/content";
import { SectionHeader } from "@/components/ui/section-header";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Modal } from "@/components/ui/modal";
import { cn } from "@/lib/utils";
import type { Project } from "@/data/types";

/**
 * Projects — filterable tabs, masonry grid, full-screen modal with the
 * three-step Problem → Approach → Architecture narrative and metrics.
 */
export function Projects() {
  const { projects, categories } = content;
  const [filter, setFilter] = useState<string>("All");
  const [active, setActive] = useState<Project | null>(null);

  const filtered = useMemo(() => {
    if (filter === "All") return projects;
    return projects.filter((p) => p.category === filter);
  }, [filter, projects]);

  return (
    <section id="projects" className="section" aria-label="Featured projects">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start gap-6 sm:flex-row sm:items-end sm:justify-between">
          <SectionHeader
            eyebrow="Featured work"
            title="Systems that ship value."
            description="Seven projects. Click any card for the full story."
          />
        </div>

        {/* Filter tabs */}
        <div
          role="tablist"
          aria-label="Filter projects by category"
          className="mt-10 -mx-4 flex gap-2 overflow-x-auto px-4 pb-2 sm:mx-0 sm:px-0"
        >
          <FilterChip
            icon={<LayoutGrid className="h-3.5 w-3.5" />}
            active={filter === "All"}
            onClick={() => setFilter("All")}
          >
            All
          </FilterChip>
          {categories
            .filter((c) => c !== "All")
            .map((c) => (
              <FilterChip
                key={c}
                active={filter === c}
                onClick={() => setFilter(c)}
              >
                {c}
              </FilterChip>
            ))}
        </div>

        {/* Grid */}
        <motion.div
          layout
          className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3"
        >
          <AnimatePresence mode="popLayout">
            {filtered.map((p, i) => (
              <ProjectCard
                key={p.id}
                project={p}
                index={i}
                onOpen={() => setActive(p)}
              />
            ))}
          </AnimatePresence>
        </motion.div>

        {filtered.length === 0 ? (
          <p className="mt-12 text-center text-muted">
            No projects in this category yet — check back soon.
          </p>
        ) : null}
      </div>

      <ProjectModal project={active} onClose={() => setActive(null)} />
    </section>
  );
}

function FilterChip({
  active,
  onClick,
  children,
  icon,
}: {
  active: boolean;
  onClick: () => void;
  children: React.ReactNode;
  icon?: React.ReactNode;
}) {
  return (
    <button
      role="tab"
      aria-selected={active}
      onClick={onClick}
      className={cn(
        "inline-flex shrink-0 items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-xs font-medium transition-all",
        active
          ? "border-cyan/60 bg-cyan/10 text-cyan shadow-[0_0_16px_color-mix(in_oklab,var(--cyan)_25%,transparent)]"
          : "border-border-strong text-muted hover:border-cyan/40 hover:text-text"
      )}
      data-cursor="hover"
    >
      {icon}
      {children}
    </button>
  );
}

function ProjectCard({
  project,
  index,
  onOpen,
}: {
  project: Project;
  index: number;
  onOpen: () => void;
}) {
  return (
    <motion.button
      layout
      type="button"
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.5, delay: (index % 6) * 0.05 }}
      onClick={onOpen}
      className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-bg-elev/40 text-left transition-all duration-300 hover:-translate-y-1 hover:border-cyan/50 hover:shadow-[0_0_32px_color-mix(in_oklab,var(--cyan)_20%,transparent)]"
      data-cursor="hover"
      aria-label={`Open project: ${project.title}`}
    >
      {/* Thumbnail */}
      <div className="relative aspect-[16/10] w-full overflow-hidden">
        <div
          className={cn(
            "absolute inset-0 bg-gradient-to-br opacity-80",
            project.accent ?? "from-cyan-500 via-purple-500 to-fuchsia-500"
          )}
        />
        <div className="absolute inset-0 bg-bg/30 mix-blend-multiply" />
        <img
          src={project.thumbnail}
          alt={`${project.title} — ${project.impact}`}
          loading="lazy"
          decoding="async"
          className="absolute inset-0 h-full w-full object-cover opacity-90 transition-transform duration-500 group-hover:scale-105"
        />
        {/* hover play */}
        <div className="absolute inset-0 grid place-items-center opacity-0 transition-opacity duration-300 group-hover:opacity-100">
          <div className="grid h-14 w-14 place-items-center rounded-full border border-white/30 bg-black/40 backdrop-blur">
            <Play className="h-5 w-5 fill-white text-white" />
          </div>
        </div>
        {/* category badge */}
        <div className="absolute left-3 top-3">
          <Badge variant="outline" className="bg-black/40 backdrop-blur">
            {project.category}
          </Badge>
        </div>
      </div>

      {/* Body */}
      <div className="flex flex-1 flex-col p-5">
        <h3 className="font-display text-lg font-semibold leading-tight">
          {project.title}
        </h3>
        <p className="mt-2 text-sm text-muted">{project.impact}</p>
        <div className="mt-4 flex flex-wrap gap-1.5">
          {project.stack.slice(0, 4).map((s) => (
            <span
              key={s}
              className="rounded-md border border-border bg-bg-elev-2 px-2 py-0.5 text-[10px] uppercase tracking-wider text-muted"
            >
              {s}
            </span>
          ))}
        </div>
        <div className="mt-auto flex items-center justify-between pt-5 text-sm text-cyan">
          <span>View case study</span>
          <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </div>
      </div>
    </motion.button>
  );
}

function ProjectModal({
  project,
  onClose,
}: {
  project: Project | null;
  onClose: () => void;
}) {
  return (
    <Modal open={!!project} onClose={onClose} ariaLabel={project?.title ?? ""}>
      {project ? <ProjectBody project={project} /> : null}
    </Modal>
  );
}

function ProjectBody({ project }: { project: Project }) {
  return (
    <div>
      {/* Hero */}
      <div
        className={cn(
          "relative h-56 w-full overflow-hidden sm:h-72",
          `bg-gradient-to-br ${project.accent ?? "from-cyan-500 via-purple-500 to-fuchsia-500"}`
        )}
      >
        <img
          src={project.thumbnail}
          alt={`${project.title} — ${project.impact}`}
          loading="lazy"
          decoding="async"
          className="absolute inset-0 h-full w-full object-cover opacity-80"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-bg-elev via-bg-elev/40 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 p-6 sm:p-8">
          <Badge variant="outline" className="bg-black/40 backdrop-blur">
            {project.category}
          </Badge>
          <h3 className="mt-3 font-display text-3xl font-semibold sm:text-4xl">
            {project.title}
          </h3>
          <p className="mt-2 max-w-2xl text-sm text-muted sm:text-base">
            {project.impact}
          </p>
        </div>
      </div>

      <div className="grid gap-8 p-6 sm:p-8 md:grid-cols-3">
        <div className="md:col-span-2 space-y-6">
          <Block label="Problem">{project.problem}</Block>
          <Block label="Approach">{project.approach}</Block>
          <Block label="Architecture">
            <code className="block whitespace-pre-wrap font-mono text-sm text-cyan/90">
              {project.architecture}
            </code>
          </Block>
        </div>
        <aside className="space-y-6">
          <div>
            <h4 className="text-xs uppercase tracking-widest text-muted">
              Key results
            </h4>
            <div className="mt-3 space-y-3">
              {project.metrics.map((m) => (
                <div
                  key={m.label}
                  className="rounded-lg border border-border bg-bg-elev-2 p-3"
                >
                  <div className="font-display text-2xl font-semibold text-gradient">
                    {m.value}
                  </div>
                  <div className="mt-0.5 text-xs text-muted">{m.label}</div>
                </div>
              ))}
            </div>
          </div>
          <div>
            <h4 className="text-xs uppercase tracking-widest text-muted">
              Technologies
            </h4>
            <div className="mt-3 flex flex-wrap gap-1.5">
              {project.tech.map((t) => (
                <span
                  key={t}
                  className="rounded-md border border-border bg-bg-elev-2 px-2 py-0.5 text-xs text-text"
                >
                  {t}
                </span>
              ))}
            </div>
          </div>
          <div className="flex flex-col gap-2 pt-2">
            {project.liveDemoUrl ? (
              <a href={project.liveDemoUrl} target="_blank" rel="noreferrer">
                <Button size="md" className="w-full">
                  <ArrowUpRight className="h-4 w-4" />
                  Live demo
                </Button>
              </a>
            ) : null}
            {project.caseStudyUrl ? (
              <a href={project.caseStudyUrl} target="_blank" rel="noreferrer">
                <Button size="md" variant="secondary" className="w-full">
                  <GithubIcon size={16} />
                  Case study
                </Button>
              </a>
            ) : null}
          </div>
        </aside>
      </div>
    </div>
  );
}

function Block({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div>
      <h4 className="text-xs uppercase tracking-widest text-muted">{label}</h4>
      <div className="mt-2 text-base leading-relaxed text-text">{children}</div>
    </div>
  );
}
