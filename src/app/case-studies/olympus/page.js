import CaseStudyLayout, {
  CaseStudyIntro,
  CaseStudyVision,
  CaseStudyDesignSystem,
} from "@/components/case-studies/CaseStudyLayout";
import { buildPageMetadata, buildCaseStudySchema } from "@/lib/schema";

const DESCRIPTION =
  "High-contrast dark-mode fitness and strength club website concept featuring tiered membership plans, coach rosters, training programs, and trial booking.";

export const metadata = buildPageMetadata({
  title: "Olympus Performance Club UI",
  description: DESCRIPTION,
  path: "/case-studies/olympus",
  ogImage: "/images/olympus1.png",
  ogImageAlt: "Olympus Performance & Strength Club Website Concept",
});

const SCHEMA = buildCaseStudySchema({
  name: "Olympus Performance Club — Fitness Website Concept",
  description: DESCRIPTION,
  slug: "olympus",
  image: "/images/olympus1.png",
  industry: "Fitness & Strength Club Membership",
  keywords: "Fitness Website Concept, Membership Tiers UI, Dark-Mode Brand Site, Trial Pass Funnel",
});

const GALLERY_IMAGES = [
  {
    src: "/images/olympus1.png",
    title: "Olympus Performance & Strength Club",
    caption:
      "Dark-mode fitness concept pairing bold typography, tiered membership pricing, and #CAF280 neon green accents.",
  },
  {
    src: "/images/olympus-main.png",
    title: "Membership Tiers, Coach Roster & Training Programs",
    caption:
      "Conversion-focused fitness club showcase with bold contrast, program breakdowns, and instant trial pass booking.",
  },
];

const SWATCHES = [
  {
    name: "OLYMPUS NEON GREEN",
    role: "// PRIMARY ACCENT",
    color: "#caf280",
    description:
      "A bright lime-green accent used sparingly against the dark canvas to pull the eye straight to membership CTAs, active tabs, and pricing highlights.",
    hex: "#CAF280",
    rgb: "rgb(202, 242, 128)",
    hsl: "hsl(81, 84%, 73%)",
    applications:
      "Primary CTA buttons, active highlights, pricing badges, and interactive hover states.",
  },
  {
    name: "OBSIDIAN DEEP BLACK",
    role: "// LAYOUT SCAFFOLD BASE",
    color: "#050505",
    border: "1px solid rgba(255, 255, 255, 0.16)",
    description:
      "A near-black base that anchors the dark-mode layout, keeping bold typography, gym photography, and neon green buttons crisp and easy to scan.",
    hex: "#050505",
    rgb: "rgb(5, 5, 5)",
    hsl: "hsl(0, 0%, 2%)",
    applications:
      "Primary page background, section wrappers, header grids, and card surfaces.",
  },
];

export default function OlympusCaseStudyPage() {
  return (
    <CaseStudyLayout
      currentSlug="/case-studies/olympus"
      schema={SCHEMA}
      themeVars={{
        "--cs-bg": "#050505",
        "--cs-surface": "#0a0a0c",
        "--cs-surface-2": "#050505",
        "--cs-accent": "#caf280",
        "--cs-accent-rgb": "202, 242, 128",
        "--cs-accent-hover-text": "#050505",
      }}
      heroVideo={{
        src: "/videos/olympus.mp4",
        fallbackImage: "/images/olympus1.png",
        alt: "Olympus Performance & Strength Club",
      }}
      galleryImages={GALLERY_IMAGES}
    >
      <CaseStudyIntro
        kicker="CONCEPT BUILD • FITNESS & MEMBERSHIP PLATFORM"
        title="Olympus Gym"
        description="Built in-house as a UI and engineering concept for strength clubs and fitness brands, showing how we build fast, dark-mode membership sites with clear pricing and direct sign-up flows."
      />

      <CaseStudyVision
        kicker="THE CONCEPT"
        title="A HIGH-CONTRAST SITE FOR MODERN STRENGTH CLUBS."
        body="We built Olympus Gym as an in-house concept for fitness clubs and performance gyms. Most local gym websites look outdated, bury their pricing, and make joining harder than it needs to be. We designed a sharp, dark-mode interface on a #050505 near-black canvas with #CAF280 neon green accents, putting facility photography, bold typography, and tiered membership options front and center."
      />

      <CaseStudyDesignSystem swatches={SWATCHES} />
    </CaseStudyLayout>
  );
}
