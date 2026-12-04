import CaseStudyLayout, {
  CaseStudySplit,
  CaseStudyHighlights,
  CaseStudyDesignSystem,
} from "@/components/case-studies/CaseStudyLayout";
import { buildPageMetadata, buildCaseStudySchema } from "@/lib/schema";

const DESCRIPTION =
  "Conversion-focused automotive detailing storefront with ceramic coating tiers, paint correction menus, and instant WhatsApp and phone quote triggers.";

export const metadata = buildPageMetadata({
  title: "Surface One Auto Care Funnel",
  description: DESCRIPTION,
  path: "/case-studies/surface-one-auto-care",
  ogImage: "/images/surface1.png",
  ogImageAlt: "Surface One Auto Care Automotive Detailing Funnel Case Study",
});

const SCHEMA = buildCaseStudySchema({
  name: "Surface One Auto Care — Automotive Detailing Funnel",
  description: DESCRIPTION,
  slug: "surface-one-auto-care",
  image: "/images/surface1.png",
  industry: "Automotive Detailing & Ceramic Coating",
  keywords: "Automotive Detailing Website, Ceramic Coating Tiers, Mobile-First Funnel, Lead Capture",
});

const GALLERY_IMAGES = [
  {
    src: "/images/surface1.png",
    title: "Surface One Auto Care - Hero & Detailing Showcase",
    caption:
      "Dark-mode detailing storefront built to turn Instagram traffic into direct inquiries with clear ceramic coating tiers and paint correction menus.",
  },
  {
    src: "/images/surface2.png",
    title: "In-Depth Service Menus & Paint Correction Breakdown",
    caption:
      "Comprehensive educational breakdowns detailing stage-1/2 paint correction, multi-year ceramic bonds, and instant appointment booking flows.",
  },
];

const HIGHLIGHTS = [
  {
    icon: "🏎️",
    title: "Instagram-to-Web Landing Hub",
    description:
      "Built specifically as a link-in-bio destination that answers common questions on pricing, turnaround times, and vehicle prep without a single DM.",
  },
  {
    icon: "💎",
    title: "Ceramic & Detailing Menus",
    description:
      "Clear service tiers breaking down 3-year, 5-year, and lifetime ceramic coatings, full vehicle decontamination, and multi-stage machine polishing.",
  },
  {
    icon: "📍",
    title: "Direct Consultation Triggers",
    description:
      "Prominent WhatsApp and phone call buttons placed across service pages so ready-to-book vehicle owners can lock in an inspection slot immediately.",
  },
];

const SWATCHES = [
  {
    name: "SURFACE RACING RED",
    role: "// PRIMARY BRAND ACCENT (#f10309)",
    color: "#f10309",
    description:
      "A high-contrast automotive red used sparingly against the dark canvas to pull attention straight to primary booking buttons, active tabs, and service highlights.",
    hex: "#f10309",
    rgb: "rgb(241, 3, 9)",
    hsl: "hsl(358, 98%, 48%)",
  },
  {
    name: "CARBON BLACK OBSIDIAN",
    role: "// DARK SCAFFOLD BASE (#050505)",
    color: "#050505",
    border: "1px solid rgba(255, 255, 255, 0.16)",
    description:
      "A deep near-black background that anchors the layout, giving vehicle photography, video previews, and red CTAs clean visual separation.",
    hex: "#050505",
    rgb: "rgb(5, 5, 5)",
    hsl: "hsl(0, 0%, 2%)",
  },
];

export default function SurfaceOneAutoCareCaseStudyPage() {
  return (
    <CaseStudyLayout
      currentSlug="/case-studies/surface-one-auto-care"
      srTitle="Surface One Auto Care — Automotive Detailing Funnel Case Study"
      schema={SCHEMA}
      themeVars={{
        "--cs-bg": "#000000",
        "--cs-surface": "#0d0e12",
        "--cs-surface-2": "#0d0e12",
        "--cs-card-bg": "#0d0e12",
        "--cs-video-bg": "#050505",
        "--cs-video-fit": "contain",
        "--cs-accent": "#ff4d52",
        "--cs-kicker": "#ff5a5f",
        "--cs-accent-rgb": "241, 3, 9",
        "--cs-accent-hover-text": "#ffffff",
      }}
      heroVideo={{
        src: "/videos/surface.mp4",
        fallbackImage: "/images/surface1.png",
        alt: "Surface One Auto Care Detailing & Ceramic Coating",
      }}
      galleryImages={GALLERY_IMAGES}
    >
      <CaseStudySplit
        boxed
        noteBefore={
          <>
            <strong>Client Privacy Note:</strong> To protect our client&apos;s confidentiality under our white-label NDA, the company and brand name have been changed to Surface One Auto Care for this showcase.
          </>
        }
        challenge={{
          kicker: "THE CHALLENGE",
          kickerColor: "#ff5a5f",
          title: (
            <>
              ZERO WEB PRESENCE &amp;
              <br />
              INSTAGRAM BOTTLENECK.
            </>
          ),
          body: "The shop had no website beyond an Instagram profile. Prospective clients had to message over DMs just to ask for pricing tiers, service breakdowns, and shop location, leading to repetitive back-and-forth, missed quote requests, and lost bookings.",
        }}
        solution={{
          kicker: "THE SOLUTION",
          kickerColor: "#ffffff",
          title: (
            <>
              CLEAR SERVICE MENUS &amp; DIRECT BOOKING.
              <br />
              &amp; SERVICE ARCHITECTURE.
            </>
          ),
          body: "We built a fast, dark-mode storefront designed to turn Instagram visitors into informed leads. The site lays out multi-stage paint correction steps, ceramic coating comparisons, and direct booking buttons so vehicle owners get their answers upfront before reaching out.",
        }}
      />

      <CaseStudyHighlights items={HIGHLIGHTS} />

      <CaseStudyDesignSystem swatches={SWATCHES} />
    </CaseStudyLayout>
  );
}
