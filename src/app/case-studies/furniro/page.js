import CaseStudyLayout, {
  CaseStudyIntro,
  CaseStudyVision,
  CaseStudyDesignSystem,
} from "@/components/case-studies/CaseStudyLayout";
import { buildPageMetadata, buildCaseStudySchema } from "@/lib/schema";

const DESCRIPTION =
  "Pixel-accurate Figma-to-code furniture storefront concept engineered in Next.js and Tailwind CSS with category filtering and responsive shopping layouts.";

export const metadata = buildPageMetadata({
  title: "Furniro Furniture Storefront",
  description: DESCRIPTION,
  path: "/case-studies/furniro",
  ogImage: "/images/furniro1.png",
  ogImageAlt: "Furniro Next.js & Tailwind CSS Furniture Storefront Concept",
});

const SCHEMA = buildCaseStudySchema({
  name: "Furniro Furniture — Next.js & Tailwind CSS Storefront Concept",
  description: DESCRIPTION,
  slug: "furniro",
  image: "/images/furniro1.png",
  industry: "Furniture E-Commerce Retail",
  keywords: "Figma to Code, Next.js Storefront, Tailwind CSS, Responsive E-Commerce",
});

const GALLERY_IMAGES = [
  {
    src: "/images/furniro1.png",
    title: "Furniro: Modern Furniture E-Commerce Storefront",
    caption:
      "Pixel-accurate Figma-to-Tailwind CSS e-commerce concept featuring #B88F30 gold accents and #FAF3EB soft ivory product cards.",
  },
  {
    src: "/images/furniro-main.png",
    title: "Room Inspiration Grid & Responsive Product Catalog",
    caption:
      "Clean editorial e-commerce layout with category filtering, hover quick-actions, and mobile-first Tailwind grid architecture.",
  },
];

const SWATCHES = [
  {
    name: "FURNIRO GOLD",
    role: "// PRIMARY ACTION ACCENT",
    color: "#b88f30",
    description:
      "A warm gold accent used for primary buttons and active indicators, giving key shopping actions clear visual weight against the light storefront layout.",
    hex: "#B88F30",
    rgb: "rgb(184, 143, 48)",
    hsl: "hsl(42, 59%, 45%)",
    applications:
      "Primary buttons, key UI highlights, and active state markers.",
  },
  {
    name: "SOFT IVORY CANVAS",
    role: "// HIGHLIGHT BACKGROUNDS",
    color: "#faf3eb",
    description:
      "A warm off-white surface used behind product cards and featured sections, keeping furniture photography clear and easy to browse without stark white glare.",
    hex: "#FAF3EB",
    rgb: "rgb(250, 243, 235)",
    hsl: "hsl(32, 50%, 95%)",
    applications:
      "Product card backdrops, featured section backgrounds, and soft UI spacing.",
  },
  {
    name: "DEEP OAK BROWN",
    role: "// BUTTON HOVER STATES",
    color: "#6e561f",
    description:
      "A dark oak brown applied to button hover states and deep accents, giving interactive elements clear contrast and feedback on click.",
    hex: "#6E561F",
    rgb: "rgb(110, 86, 31)",
    hsl: "hsl(42, 56%, 28%)",
    applications: "Button hover states and high-contrast text accents.",
  },
];

export default function FurniroCaseStudyPage() {
  return (
    <CaseStudyLayout
      currentSlug="/case-studies/furniro"
      schema={SCHEMA}
      themeVars={{
        "--cs-bg": "#000000",
        "--cs-surface": "#0a0a0c",
        "--cs-surface-2": "#060608",
        "--cs-accent": "#b88f30",
        "--cs-accent-rgb": "184, 143, 48",
        "--cs-accent-hover-text": "#000000",
      }}
      heroVideo={{
        src: "/videos/furniro.mp4",
        fallbackImage: "/images/furniro1.png",
        alt: "Furniro E-Commerce Storefront",
      }}
      galleryImages={GALLERY_IMAGES}
    >
      <CaseStudyIntro
        kicker="CONCEPT BUILD • FURNITURE E-COMMERCE STOREFRONT"
        title="Furniro Furniture"
        description="Built in-house as a UI and engineering concept for modern furniture retailers, demonstrating clean, responsive Figma-to-code execution in Next.js and Tailwind CSS."
      />

      <CaseStudyVision
        kicker="THE CONCEPT"
        title="PIXEL-ACCURATE FIGMA TO RESPONSIVE CODE."
        body="We built Furniro as an in-house e-commerce concept to show how cleanly we translate detailed Figma designs into production-ready code. Hand-coded with Tailwind CSS and Next.js without bloated templates or page builders, the storefront stays fast and fully responsive across desktop, tablet, and mobile screens while keeping product browsing clean and uncluttered."
        note={
          <>
            <strong>Live Demo Note:</strong> You can explore the live interactive build here:{" "}
            <a
              href="https://labs-store-next.vercel.app/"
              target="_blank"
              rel="noopener noreferrer"
            >
              https://labs-store-next.vercel.app/
            </a>
          </>
        }
      />

      <CaseStudyDesignSystem swatches={SWATCHES} />
    </CaseStudyLayout>
  );
}
