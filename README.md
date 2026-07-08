# Srijan — Personal Portfolio

A cyber-futuristic personal portfolio built for an orchestrator who designs
intelligent systems. Plug-and-play: all content lives in
`src/data/content.json`, the rest is styling and motion.

**Live:** [app4.sniperip.com](https://app4.sniperip.com)

---

## Stack

- **Next.js 15** (App Router, RSC, streaming)
- **TypeScript** (strict)
- **Tailwind CSS 3** + custom CSS variables (4 palette variants in `src/data/config.ts`)
- **Framer Motion** (UI animations, kinetic typography, layout transitions)
- **GSAP + ScrollTrigger** (timeline scrub + per-element draw-on-scroll)
- **Lenis** (smooth scroll)
- **React Three Fiber + drei** (subtle neural-network particle backdrop)
- **Lucide React** (icons) + custom SVG brand glyphs

---

## Quick start

```bash
npm install
npm run dev
# open http://localhost:3000
```

Production build:

```bash
npm run build
npm start
```

The site is fully static (single dynamic route at `/api/contact`).

---

## How to replace the data (in < 10 minutes)

Everything user-facing is driven by **two files**:

### 1. `src/data/config.ts` — site config, palette, socials

- `siteConfig.name` / `fullName` / `role` / `description` / `keywords`
- `siteConfig.url` — canonical URL. Already points at `https://app4.sniperip.com`.
  Override with `NEXT_PUBLIC_SITE_URL` at build time.
- `siteConfig.social` — `github`, `linkedin`, `twitter`, `discord`, `email`, `cal`
- `palettes` — 4 palette variants (Neural, Midnight, Ember, Aurora). Switch
  the export of `activePalette` to swap the entire site palette.
- `siteConfig.ogImage` — the OG share card. Replace `public/og.svg`.

### 2. `src/data/content.json` — everything else

Keys:

- `profile` — name, tagline, rotating expertise list, bio paragraphs, animated
  stats, portrait path
- `skills[]` — title, icon (Lucide name), bullets, progress (0–100)
- `projects[]` — title, impact, category, stack, metrics, problem/approach/
  architecture, tech, live demo / case study URLs
- `categories[]` — filter tab order for the projects section
- `timeline[]` — date, role, org, description
- `insights[]` — title, excerpt, category, url, readTime
- `twin.knowledgeBase[]` — `{ patterns: string[], response: string }` pairs.
  The twin matches by **substring** on the user's lowercase input.
- `twin.prompts[]` — `{ label, input, structured: { intent, steps[], output } }`
- `contact` — heading, subheading, projectTypes dropdown

> **Pattern interpolation** — twin responses can use `{{name}}` and `{{email}}`,
> replaced from `siteConfig`.

The full schema lives in `src/data/types.ts` (TypeScript types) and is the
ground truth for what shape the JSON must take.

### 3. Assets (optional)

Drop your own files in `public/`:

- `public/portrait.svg` — About section portrait
- `public/og.svg` — Open Graph share card (1200×630)
- `public/projects/<id>.svg` — one per project
- `public/favicon.svg` — browser tab icon

---

## Palette variants

Four palettes are defined in `src/data/config.ts`:

| id        | vibe                                |
| --------- | ----------------------------------- |
| `neural`  | default · cyan / purple / magenta   |
| `midnight`| cooler · blue-leaning               |
| `ember`   | warmer · pink / rose                |
| `aurora`  | pastel · teal / violet              |

To switch globally, change the export of `activePalette`. The CSS variables
in `src/app/globals.css` already expose all four via the design tokens, so
adding a fifth is a one-file change.

---

## Deployment

### Vercel (recommended)

```bash
npm i -g vercel
vercel
```

`NEXT_PUBLIC_SITE_URL` is honored at build time and overrides `siteConfig.url`.

### This VPS (app4.sniperip.com)

The site is built as a **static export** and dropped into the existing
CloudPanel Docker stack. The full path:

```bash
# 1. Build the static site
EXPORT=1 npm run build
# → /home/app4/portfolio/out/

# 2. Copy the export into the CloudPanel app4 volume
#    (preserves the .well-known folder that CloudPanel writes there)
rsync -a --delete --exclude='.well-known' \
  /home/app4/portfolio/out/ /opt/stacks/app4/public/

# 3. Make sure files are world-readable (the container's nginx user
#    is uid 100 and won't read 0660 files).
chmod -R a+rX /opt/stacks/app4/public/

# 4. Pick up the new files (nginx caches mtime; a restart is safest)
cd /opt/stacks/app4 && docker compose restart
```

CloudPanel already proxies `https://app4.sniperip.com` → `127.0.0.1:3130`
(the Docker nginx). No firewall, DNS, or Nginx config changes are needed —
just rebuild and re-copy.

To switch back to a Node-runtime deployment (e.g. for real API routes),
swap the `app4` compose service from `nginx:alpine` to a Node image and
run `next start -H 0.0.0.0 -p 80` inside the container.

---

## Architecture notes

- **No backend.** The contact form posts to `/api/contact`, which is a stub
  that logs to the server console. Replace the body of
  `src/app/api/contact/route.ts` with a Resend / Postmark / SES call.
- **No CMS.** Content is a single JSON file. If you outgrow it, swap
  `src/lib/content.ts` for a fetcher and keep the types in
  `src/data/types.ts` as the contract.
- **R3F is lazy.** The neural-field canvas is `dynamic(..., { ssr: false })`,
  so it never blocks first paint and ships only when the client hydrates.
- **Accessibility.** Skip-to-content link, keyboard-trapped modal, focus
  rings, `aria-live` chat, `prefers-reduced-motion` respect on every
  animation primitive (Lenis, GSAP, neural field), and a touch-only media
  query that hides the custom cursor on phones.
- **Performance budget.** The page is ~422 kB First Load JS uncompressed,
  dominated by R3F + drei. Code-splitting is in place; if you need to go
  further, dynamically import the project modal and twin tabs.

---

## File map

```
src/
├── app/
│   ├── layout.tsx          # root layout, fonts, JSON-LD, neural backdrop
│   ├── page.tsx            # composes all sections
│   ├── globals.css         # Tailwind + design tokens + utility classes
│   └── api/contact/route.ts
├── components/
│   ├── nav.tsx             # sticky nav + mobile menu
│   ├── footer.tsx
│   ├── section-divider.tsx
│   ├── canvas/             # R3F neural field
│   ├── effects/            # smooth-scroll, custom-cursor
│   ├── sections/           # hero, about, expertise, projects, twin,
│   │                       # timeline, insights, contact
│   ├── seo/json-ld.tsx
│   └── ui/                 # button, badge, modal, kinetic-text,
│                           # animated-counter, section-header, brand-icon
├── data/
│   ├── config.ts           # siteConfig + palettes
│   ├── content.json        # ← all user-facing content lives here
│   └── types.ts            # TypeScript contract for the JSON
├── hooks/
│   └── use-reduced-motion.ts
└── lib/
    ├── content.ts          # typed accessor over content.json
    └── utils.ts            # cn(), clamp(), formatStat(), etc.
```

---

## License

MIT — clone, fork, ship.
