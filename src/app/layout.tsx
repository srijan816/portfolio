import type { Metadata, Viewport } from "next";
import { Space_Grotesk, Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { siteConfig } from "@/data/config";
import { SmoothScroll } from "@/components/effects/smooth-scroll";
import { CustomCursor } from "@/components/effects/custom-cursor";
import { NeuralBackdrop } from "@/components/canvas/neural-backdrop";
import { JsonLd } from "@/components/seo/json-ld";

const display = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

const body = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

const mono = JetBrains_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: "Srijan — Systems Orchestrator | EdTech & Decision Platforms",
    template: `%s · ${siteConfig.name}`,
  },
  description:
    "Srijan designs and ships orchestrated AI systems, EdTech platforms, and decision-tree optimizers. Explore projects, writing, and ways to collaborate today.",
  keywords: [...siteConfig.keywords],
  alternates: {
    canonical: "/",
  },
  authors: [{ name: siteConfig.fullName }],
  creator: siteConfig.fullName,
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteConfig.url,
    title: "Srijan — Systems Orchestrator | EdTech & Decision Platforms",
    description:
      "Srijan designs and ships orchestrated AI systems, EdTech platforms, and decision-tree optimizers. Explore projects, writing, and ways to collaborate today.",
    siteName: `${siteConfig.name}'s Portfolio`,
    images: [{ url: siteConfig.ogImage, width: 1200, height: 630, alt: siteConfig.name }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Srijan — Systems Orchestrator | EdTech & Decision Platforms",
    description:
      "Srijan designs and ships orchestrated AI systems, EdTech platforms, and decision-tree optimizers. Explore projects, writing, and ways to collaborate today.",
    images: [siteConfig.ogImage],
    creator: "@srijan",
  },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true } },
  icons: {
    icon: [{ url: "/favicon.svg", type: "image/svg+xml" }],
  },
};

export const viewport: Viewport = {
  themeColor: "#0A0A0A",
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  colorScheme: "dark",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${display.variable} ${body.variable} ${mono.variable} dark`}
      suppressHydrationWarning
    >
      <body className="bg-bg text-text antialiased">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-md focus:bg-bg-elev focus:px-3 focus:py-2 focus:text-cyan"
        >
          Skip to content
        </a>
        <JsonLd />
        <NeuralBackdrop />
        <CustomCursor />
        <SmoothScroll>{children}</SmoothScroll>
      </body>
    </html>
  );
}
