/**
 * Site config — non-content settings, social links, SEO defaults, palette tokens.
 * Edit this file to wire up your real profiles, OG image, and deployment URL.
 */

export type Palette = {
  id: string;
  label: string;
  background: string;
  surface: string;
  text: string;
  muted: string;
  cyan: string;
  purple: string;
  magenta: string;
  gradient: string;
};

export const siteConfig = {
  name: "Srijan",
  fullName: "Srijan",
  role: "Systems Orchestrator",
  // Canonical site URL — this is served from app4.sniperip.com on the VPS.
  url:
    process.env.NEXT_PUBLIC_SITE_URL ??
    (typeof process !== "undefined" && process.env.VERCEL_URL
      ? `https://${process.env.VERCEL_URL}`
      : "https://app4.sniperip.com"),
  ogImage: "/og.svg",
  description:
    "Srijan builds orchestrated systems, EdTech platforms, and decision-tree optimizers that ship real value.",
  keywords: [
    "AI orchestration",
    "agent frameworks",
    "EdTech",
    "prompt engineering",
    "workflow automation",
    "decision trees",
    "digital marketing systems",
  ],
  social: {
    github: "https://github.com/srijan",
    linkedin: "https://www.linkedin.com/in/srijan",
    twitter: "https://x.com/srijan",
    discord: "https://discord.gg/srijan",
    email: "hello@srijan.dev",
    cal: "https://cal.com/srijan",
  } as const,
} as const;

export const palettes: Palette[] = [
  {
    id: "neural",
    label: "Neural",
    background: "#0A0A0A",
    surface: "#111111",
    text: "#E5E5E5",
    muted: "#8A8A8A",
    cyan: "#00F0FF",
    purple: "#A855F7",
    magenta: "#FF2E9F",
    gradient: "linear-gradient(90deg, #00F0FF 0%, #A855F7 50%, #FF2E9F 100%)",
  },
  {
    id: "midnight",
    label: "Midnight",
    background: "#05060F",
    surface: "#0C0E1C",
    text: "#E8EAFF",
    muted: "#8088B8",
    cyan: "#38BDF8",
    purple: "#7C3AED",
    magenta: "#F472B6",
    gradient: "linear-gradient(90deg, #38BDF8 0%, #7C3AED 100%)",
  },
  {
    id: "ember",
    label: "Ember",
    background: "#08070A",
    surface: "#13111A",
    text: "#F2E9E0",
    muted: "#9A8E80",
    cyan: "#22D3EE",
    purple: "#C084FC",
    magenta: "#FB7185",
    gradient: "linear-gradient(135deg, #22D3EE 0%, #C084FC 50%, #FB7185 100%)",
  },
  {
    id: "aurora",
    label: "Aurora",
    background: "#06080D",
    surface: "#0E121C",
    text: "#DCE7F0",
    muted: "#7F8A98",
    cyan: "#5EEAD4",
    purple: "#A78BFA",
    magenta: "#F0ABFC",
    gradient: "linear-gradient(120deg, #5EEAD4 0%, #A78BFA 60%, #F0ABFC 100%)",
  },
];

export const activePalette = palettes[0];
