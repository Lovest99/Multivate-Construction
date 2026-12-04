import { useEffect } from "react";
import { SITE_CONFIG } from "../../content/site";
import type { CaseStudy, FaqItem, ServiceItem } from "../../types/marketing";

function JsonLdScript({ data }: { data: Record<string, unknown> }) {
  // Escape '<' to prevent script tag breakouts even though inputs are trusted static schema objects
  const safeJson = JSON.stringify(data).replace(/</g, "\\u003c");
  return (
    <script
      type="application/ld+json"
      // eslint-disable-next-line react/no-danger
      dangerouslySetInnerHTML={{ __html: safeJson }}
    />
  );
}

export function LocalBusinessJsonLd() {
  const origin = typeof window !== "undefined" ? window.location.origin : "https://multivate.co.zw";
  const data = {
    "@context": "https://schema.org",
    "@type": "GeneralContractor",
    name: SITE_CONFIG.companyName,
    legalName: SITE_CONFIG.legalName,
    url: origin,
    logo: `${origin}${SITE_CONFIG.logoPath}`,
    telephone: SITE_CONFIG.phoneTel,
    email: SITE_CONFIG.contactEmail,
    address: {
      "@type": "PostalAddress",
      streetAddress: SITE_CONFIG.addressLine1,
      addressLocality: SITE_CONFIG.city,
      addressRegion: "Masvingo Province",
      addressCountry: "ZW",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: SITE_CONFIG.geo.lat,
      longitude: SITE_CONFIG.geo.lng,
    },
    areaServed: ["Masvingo", "Masvingo Province", "Harare", "Bulawayo", "Zimbabwe"],
    openingHours: ["Mo-Fr 07:30-17:00", "Sa 08:00-13:00"],
    sameAs: SITE_CONFIG.sameAs,
  };

  return <JsonLdScript data={data} />;
}

export function ServiceJsonLd({ service }: { service: ServiceItem }) {
  const origin = typeof window !== "undefined" ? window.location.origin : "https://multivate.co.zw";
  const data = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: `${service.name} — Masvingo, Zimbabwe`,
    description: service.shortSummary,
    url: `${origin}${service.href}`,
    areaServed: "Masvingo, Zimbabwe",
    provider: {
      "@type": "GeneralContractor",
      name: SITE_CONFIG.companyName,
      url: origin,
    },
  };
  return <JsonLdScript data={data} />;
}

export function ProjectJsonLd({ project }: { project: CaseStudy }) {
  const origin = typeof window !== "undefined" ? window.location.origin : "https://multivate.co.zw";
  const data = {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    name: project.title,
    description: project.summary,
    dateCreated: `${project.year}-01-01`,
    locationCreated: {
      "@type": "Place",
      name: project.suburb,
    },
    author: {
      "@type": "Organization",
      name: SITE_CONFIG.companyName,
    },
    image: `${origin}${project.image}`,
    url: `${origin}${project.href}`,
  };
  return <JsonLdScript data={data} />;
}

export function FAQJsonLd({ faqs }: { faqs: FaqItem[] }) {
  const data = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };
  return <JsonLdScript data={data} />;
}

export function BreadcrumbJsonLd({
  items,
}: {
  items: Array<{ name: string; path: string }>;
}) {
  const origin = typeof window !== "undefined" ? window.location.origin : "https://multivate.co.zw";
  const data = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.name,
      item: `${origin}${item.path}`,
    })),
  };
  return <JsonLdScript data={data} />;
}

interface PageMetaProps {
  title: string;
  description: string;
  canonicalPath: string;
  noIndex?: boolean;
}

export function PageMeta({ title, description, canonicalPath, noIndex = false }: PageMetaProps) {
  useEffect(() => {
    const fullTitle = title.includes("Multivate Construction")
      ? title
      : `${title} | Multivate Construction`;
    document.title = fullTitle;

    const setMeta = (attr: "name" | "property", key: string, content: string) => {
      let el = document.head.querySelector(`meta[${attr}="${key}"]`);
      if (!el) {
        el = document.createElement("meta");
        el.setAttribute(attr, key);
        document.head.appendChild(el);
      }
      el.setAttribute("content", content);
    };

    setMeta("name", "description", description);
    setMeta("property", "og:title", fullTitle);
    setMeta("property", "og:description", description);
    setMeta("name", "twitter:title", fullTitle);
    setMeta("name", "twitter:description", description);

    const origin = window.location.origin;
    const canonicalUrl = `${origin}${canonicalPath}`;
    setMeta("property", "og:url", canonicalUrl);

    let link = document.head.querySelector('link[rel="canonical"]');
    if (!link) {
      link = document.createElement("link");
      link.setAttribute("rel", "canonical");
      document.head.appendChild(link);
    }
    link.setAttribute("href", canonicalUrl);

    let robots = document.head.querySelector('meta[name="robots"]');
    if (noIndex) {
      if (!robots) {
        robots = document.createElement("meta");
        robots.setAttribute("name", "robots");
        document.head.appendChild(robots);
      }
      robots.setAttribute("content", "noindex, nofollow");
    } else if (robots) {
      robots.remove();
    }
  }, [title, description, canonicalPath, noIndex]);

  return null;
}
