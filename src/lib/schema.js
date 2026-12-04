export const SITE_URL = "https://skyignitionlabs.com";
export const SITE_NAME = "Sky Ignition Labs";
export const DEFAULT_OG_IMAGE = "/opengraph-image";

export const BRAND_SOCIALS = [
  "https://github.com/skyignition",
  "https://www.linkedin.com/in/sky-ignition-labs",
  "https://x.com/skyignitionlabs",
  "https://www.instagram.com/skyignitionlabs/",
  "https://www.facebook.com/skyignitionlabs",
];

export const ORG_ID = `${SITE_URL}/#organization`;
export const WEBSITE_ID = `${SITE_URL}/#website`;

export function JsonLd({ data }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(data).replace(/</g, "\\u003c"),
      }}
    />
  );
}

export function buildPageMetadata({
  title,
  description,
  path,
  ogImage = DEFAULT_OG_IMAGE,
  ogImageAlt,
  robots,
}) {
  const fullTitle = title ? `${title} | ${SITE_NAME}` : `${SITE_NAME} | White-Label Web & AI Partner`;
  const url = path === "/" ? SITE_URL : `${SITE_URL}${path}`;
  const imageEntry =
    ogImage === DEFAULT_OG_IMAGE
      ? {
          url: DEFAULT_OG_IMAGE,
          width: 1200,
          height: 630,
          alt: ogImageAlt || fullTitle,
        }
      : {
          url: ogImage,
          alt: ogImageAlt || fullTitle,
        };

  return {
    ...(title ? { title } : {}),
    description,
    alternates: {
      canonical: path,
    },
    ...(robots ? { robots } : {}),
    openGraph: {
      type: "website",
      locale: "en_US",
      url,
      siteName: SITE_NAME,
      title: fullTitle,
      description,
      images: [imageEntry],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [imageEntry.url],
    },
  };
}

export function buildOrganizationNode() {
  return {
    "@type": "Organization",
    "@id": ORG_ID,
    name: SITE_NAME,
    url: SITE_URL,
    logo: `${SITE_URL}/icon.svg`,
    email: "hello@skyignitionlabs.com",
    description:
      "White-label engineering studio founded by Faizan Khan and Talha Shaikh, building custom Next.js web platforms, AI voice and chat agents, CRM automations, and security audits under NDA for marketing agencies worldwide.",
    sameAs: BRAND_SOCIALS,
    founder: [
      { "@id": `${SITE_URL}/about#faizan-khan` },
      { "@id": `${SITE_URL}/about#talha-shaikh` },
    ],
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "partnerships",
      email: "hello@skyignitionlabs.com",
      url: `${SITE_URL}/book`,
      availableLanguage: ["English"],
    },
    areaServed: ["United States", "United Kingdom", "Australia", "Worldwide"],
  };
}

export function buildFoundersNodes() {
  return [
    {
      "@type": "Person",
      "@id": `${SITE_URL}/about#faizan-khan`,
      name: "Faizan Khan",
      jobTitle: "Co-Founder, Growth & Partnerships",
      url: `${SITE_URL}/about`,
      sameAs: [
        "https://www.linkedin.com/in/withfaizan/",
        "https://github.com/faizanbanks",
        "https://www.instagram.com/faizanbanks/",
        "https://www.instagram.com/faizanxcalps/",
        "https://www.facebook.com/faizanbanks",
      ],
      worksFor: { "@id": ORG_ID },
    },
    {
      "@type": "Person",
      "@id": `${SITE_URL}/about#talha-shaikh`,
      name: "Talha Shaikh",
      jobTitle: "Co-Founder, Head Developer & Full-Stack Engineer",
      url: `${SITE_URL}/about`,
      sameAs: [
        "https://www.linkedin.com/in/talha-web-dev",
        "https://github.com/talhashaikh150",
        "https://www.instagram.com/talhashaikh6606/",
        "https://www.facebook.com/talha.shaikh.378199",
      ],
      worksFor: { "@id": ORG_ID },
    },
  ];
}

export function buildWebsiteNode() {
  return {
    "@type": "WebSite",
    "@id": WEBSITE_ID,
    url: SITE_URL,
    name: SITE_NAME,
    description:
      "White-label Next.js web engineering, AI voice and chat agents, CRM automation, and 15-point security audits for marketing agencies.",
    publisher: { "@id": ORG_ID },
    inLanguage: "en-US",
  };
}

export function buildBreadcrumbList(items) {
  return {
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.name,
      item: item.path === "/" ? SITE_URL : `${SITE_URL}${item.path}`,
    })),
  };
}

export function buildFaqNode(faqs) {
  return {
    "@type": "FAQPage",
    mainEntity: faqs.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };
}

export function buildCaseStudySchema({
  name,
  description,
  slug,
  image,
  industry,
  keywords,
}) {
  const url = `${SITE_URL}/case-studies/${slug}`;
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CreativeWork",
        "@id": `${url}#case-study`,
        name,
        description,
        url,
        image: `${SITE_URL}${image}`,
        creator: { "@id": ORG_ID },
        publisher: { "@id": ORG_ID },
        about: industry,
        ...(keywords ? { keywords } : {}),
        inLanguage: "en-US",
      },
      buildBreadcrumbList([
        { name: "Home", path: "/" },
        { name: "Case Studies", path: "/case-studies" },
        { name, path: `/case-studies/${slug}` },
      ]),
    ],
  };
}

export function buildDemoSchema({ name, description, slug, featureList }) {
  const url = `${SITE_URL}/demos/${slug}`;
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebApplication",
        "@id": `${url}#app`,
        name,
        description,
        url,
        applicationCategory: "BusinessApplication",
        operatingSystem: "Any",
        isAccessibleForFree: true,
        offers: {
          "@type": "Offer",
          price: "0",
          priceCurrency: "USD",
        },
        provider: { "@id": ORG_ID },
        ...(featureList ? { featureList } : {}),
      },
      buildBreadcrumbList([
        { name: "Home", path: "/" },
        { name: "Live Sandbox", path: "/#sandbox" },
        { name, path: `/demos/${slug}` },
      ]),
    ],
  };
}
