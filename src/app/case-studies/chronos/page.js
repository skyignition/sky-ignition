import CaseStudyLayout, {
  CaseStudyIntro,
  CaseStudyVision,
  CaseStudyDesignSystem,
} from "@/components/case-studies/CaseStudyLayout";
import { buildPageMetadata, buildCaseStudySchema } from "@/lib/schema";

const DESCRIPTION =
  "Dark-mode luxury watch e-commerce concept featuring filterable inventory vaults, high-resolution galleries, and consignment appraisal booking flows.";

export const metadata = buildPageMetadata({
  title: "Chronos Luxury Watch Concept",
  description: DESCRIPTION,
  path: "/case-studies/chronos",
  ogImage: "/images/chronos1.png",
  ogImageAlt: "Chronos Luxury Watch & Consignment Storefront Concept",
});

const SCHEMA = buildCaseStudySchema({
  name: "Chronos Timepieces — Luxury Watch Storefront Concept",
  description: DESCRIPTION,
  slug: "chronos",
  image: "/images/chronos1.png",
  industry: "Luxury E-Commerce & Watch Consignment",
  keywords: "Luxury E-Commerce, Dark-Mode Storefront, Inventory Vault UI, Next.js Concept",
});

const GALLERY_IMAGES = [
  {
    src: "/images/chronos1.png",
    title: "Chronos: Luxury Watch & Consignment Storefront",
    caption:
      "Dark-mode e-commerce concept featuring #E84135 primary CTAs, interactive product galleries, and a #0D0C0C obsidian canvas.",
  },
  {
    src: "/images/chronos-main.png",
    title: "Curated Watch Inventory, Consignment & Valuation Intake",
    caption:
      "Full-screen vault layout showcasing certified luxury timepieces, editorial framing, and direct appraisal booking.",
  },
];

const SWATCHES = [
  {
    name: "CHRONOS SIGNATURE RED",
    role: "// PRIMARY ACTION ACCENT",
    color: "#e84135",
    description:
      "A sharp, high-contrast red used sparingly against the dark canvas to pull attention straight to primary calls-to-action, active filters, and add-to-cart buttons.",
    hex: "#E84135",
    rgb: "rgb(232, 65, 53)",
    hsl: "hsl(4, 78%, 56%)",
    applications:
      "Primary CTA buttons, active highlights, key brand accents, and interactive states.",
  },
  {
    name: "DEEP OBSIDIAN BASE",
    role: "// LAYOUT SCAFFOLD CANVAS",
    color: "#0d0c0c",
    border: "1px solid rgba(255, 255, 255, 0.16)",
    description:
      "A deep near-black background that anchors the layout and lets metallic finishes, watch dials, and product photography stand out cleanly without visual clutter.",
    hex: "#0D0C0C",
    rgb: "rgb(13, 12, 12)",
    hsl: "hsl(0, 4%, 5%)",
    applications:
      "Primary page background, product cards, and dark layout containers.",
  },
];

export default function ChronosCaseStudyPage() {
  return (
    <CaseStudyLayout
      currentSlug="/case-studies/chronos"
      schema={SCHEMA}
      themeVars={{
        "--cs-bg": "#0d0c0c",
        "--cs-surface": "#090808",
        "--cs-surface-2": "#0d0c0c",
        "--cs-accent": "#e84135",
        "--cs-accent-rgb": "232, 65, 53",
        "--cs-accent-hover-text": "#ffffff",
      }}
      heroVideo={{
        src: "/videos/chronos.mp4",
        fallbackImage: "/images/chronos1.png",
        alt: "Chronos Luxury Timepiece Storefront",
      }}
      galleryImages={GALLERY_IMAGES}
    >
      <CaseStudyIntro
        kicker="CONCEPT BUILD • LUXURY E-COMMERCE STOREFRONT"
        title="Chronos"
        description="Built in-house as a UI and engineering concept for luxury watch retailers and consignment dealers, showing how we build fast, dark-mode e-commerce storefronts without relying on cluttered templates."
      />

      <CaseStudyVision
        kicker="THE CONCEPT"
        title="A DARK-MODE STOREFRONT FOR LUXURY TIMEPIECES."
        body="We built Chronos as an in-house e-commerce concept for high-end watch retailers and consignment dealers. Most luxury retail templates feel cluttered and slow, burying the product behind generic grids. We designed a clean, dark-mode storefront on a deep #0D0C0C canvas with sharp #E84135 red accents, keeping product photography front and center with fast, interactive galleries and clear purchase paths."
      />

      <CaseStudyDesignSystem swatches={SWATCHES} />
    </CaseStudyLayout>
  );
}
