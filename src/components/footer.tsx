"use client";

import { Mail, MessageCircle, Sparkles, Heart } from "lucide-react";
import { GithubIcon, LinkedinIcon, TwitterIcon } from "@/components/ui/brand-icon";
import { siteConfig } from "@/data/config";

/**
 * Minimal footer with social links. The accent is the closing line —
 * "Built as an orchestrated experience."
 */
export function Footer() {
  const s = siteConfig.social;
  return (
    <footer className="relative border-t border-border-strong bg-bg-elev/30">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid items-center gap-8 sm:grid-cols-2">
          <div>
            <a href="#top" className="inline-flex items-center gap-2 text-text" data-cursor="hover">
              <span className="grid h-8 w-8 place-items-center rounded-md bg-gradient-primary text-bg">
                <Sparkles className="h-4 w-4" />
              </span>
              <span className="font-display text-lg font-semibold">
                {siteConfig.name}
                <span className="text-gradient">.dev</span>
              </span>
            </a>
            <p className="mt-3 max-w-sm text-sm text-muted">
              {siteConfig.role} · orchestrating intelligent systems that ship
              real value.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2 sm:justify-end">
            {s.github ? <SocialLink href={s.github} label="GitHub"><GithubIcon size={16} /></SocialLink> : null}
            {s.linkedin ? <SocialLink href={s.linkedin} label="LinkedIn"><LinkedinIcon size={16} /></SocialLink> : null}
            {s.twitter ? <SocialLink href={s.twitter} label="X (Twitter)"><TwitterIcon size={16} /></SocialLink> : null}
            {s.discord ? <SocialLink href={s.discord} label="Discord"><MessageCircle className="h-4 w-4" /></SocialLink> : null}
            {s.email ? <SocialLink href={`mailto:${s.email}`} label="Email"><Mail className="h-4 w-4" /></SocialLink> : null}
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-3 border-t border-border pt-6 text-xs text-muted sm:flex-row sm:items-center">
          <span>
            © {new Date().getFullYear()} {siteConfig.fullName}. Built as an
            orchestrated experience.
          </span>
          <span className="inline-flex items-center gap-1">
            Made with <Heart className="h-3 w-3 text-magenta" /> on
            <a
              href="https://app4.sniperip.com"
              className="ml-1 text-cyan hover:underline"
              target="_blank"
              rel="noreferrer"
            >
              app4.sniperip.com
            </a>
          </span>
        </div>
      </div>
    </footer>
  );
}

function SocialLink({
  href,
  label,
  children,
}: {
  href: string;
  label: string;
  children: React.ReactNode;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      aria-label={label}
      data-cursor="hover"
      className="grid h-9 w-9 place-items-center rounded-md border border-border bg-bg-elev text-muted transition-all hover:-translate-y-0.5 hover:border-cyan/50 hover:text-cyan"
    >
      {children}
    </a>
  );
}
