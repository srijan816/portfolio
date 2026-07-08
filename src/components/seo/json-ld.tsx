import { siteConfig } from "@/data/config";
import { content } from "@/lib/content";

/**
 * JSON-LD for rich results. Renders inside the root layout.
 */
export function JsonLd() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: siteConfig.fullName,
    url: siteConfig.url,
    jobTitle: siteConfig.role,
    description: siteConfig.description,
    sameAs: [
      siteConfig.social.github,
      siteConfig.social.linkedin,
      siteConfig.social.twitter,
      siteConfig.social.discord,
    ].filter(Boolean),
    knowsAbout: siteConfig.keywords,
    worksFor: {
      "@type": "Organization",
      name: "Self-directed",
    },
  };

  const portfolioLd = {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    name: `${siteConfig.name} Portfolio`,
    author: { "@type": "Person", name: siteConfig.fullName },
    about: content.profile.tagline,
  };

  return (
    <>
      <script
        type="application/ld+json"
        // eslint-disable-next-line react/no-danger
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <script
        type="application/ld+json"
        // eslint-disable-next-line react/no-danger
        dangerouslySetInnerHTML={{ __html: JSON.stringify(portfolioLd) }}
      />
    </>
  );
}
