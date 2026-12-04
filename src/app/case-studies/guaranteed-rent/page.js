import CaseStudyLayout, {
  CaseStudyDesignSystem,
} from "@/components/case-studies/CaseStudyLayout";
import { buildPageMetadata, buildCaseStudySchema } from "@/lib/schema";

const DESCRIPTION =
  "White-label AI property qualification and automated landlord lead-matching engine delivering instant rental estimates and continuous listing auto-scans.";

export const metadata = buildPageMetadata({
  title: "PropertyLead AI Funnel Study",
  description: DESCRIPTION,
  path: "/case-studies/guaranteed-rent",
  ogImage: "/images/property-lead-ai-1.png",
  ogImageAlt: "PropertyLead AI Real Estate Qualification & Matching Funnel",
});

const SCHEMA = buildCaseStudySchema({
  name: "PropertyLead AI — Automated Real Estate Qualification & Matching Engine",
  description: DESCRIPTION,
  slug: "guaranteed-rent",
  image: "/images/property-lead-ai-1.png",
  industry: "Real Estate & Property Lead Automation",
  keywords: "AI Lead Qualification, Automated Property Matching, Real Estate Funnel, White-Label AI",
});

const GALLERY_IMAGES = [
  {
    src: "/images/property-lead-ai-1.png",
    title: "PropertyLead AI: Live Rent & Qualification Funnel",
    caption:
      "Captures landlord and tenant requirements, checks them against live database inventory, and returns instant rent estimates.",
  },
  {
    src: "/images/property-lead-ai-2.png",
    title: "Automated Pipeline & Match Engine",
    caption:
      "Routes incoming leads into the automated pipeline, triggering instant match emails or continuous background scans.",
  },
  {
    src: "/images/property-lead-ai-3.png",
    title: "Audited Payouts & Real-Time Property Matching",
    caption:
      "Showcases verified landlord payouts alongside automated property requirement matching.",
  },
];

const SWATCHES = [
  {
    name: "CHAMPAGNE BRONZE GOLD",
    role: "// PRIMARY BRAND ACCENT",
    color: "#ad9066",
    description:
      "A warm bronze-gold accent chosen for the real estate sector, giving headings, AI match highlights, and primary buttons clear visual weight against the dark layout.",
    hex: "#ad9066",
    rgb: "rgb(173, 144, 102)",
    hsl: "hsl(35, 30%, 54%)",
    applications:
      "Gradient heading accents, AI match highlights, active step indicators, and primary CTAs.",
  },
  {
    name: "OBSIDIAN CHARCOAL",
    role: "// DARK SCAFFOLD BASE",
    color: "#0a0908",
    border: "1px solid rgba(255, 255, 255, 0.16)",
    description:
      "A warm-tinted dark charcoal canvas that pairs cleanly with champagne bronze, keeping property visuals and comparison cards sharp and easy to scan.",
    hex: "#0a0908",
    rgb: "rgb(10, 9, 8)",
    hsl: "hsl(30, 11%, 4%)",
    applications:
      "Page backgrounds, comparison cards, and dark layout containers.",
  },
];

export default function GuaranteedRentCaseStudyPage() {
  return (
    <CaseStudyLayout
      currentSlug="/case-studies/guaranteed-rent"
      schema={SCHEMA}
      themeVars={{
        "--cs-bg": "#0a0908",
        "--cs-surface": "#0f0d0b",
        "--cs-surface-2": "#0a0908",
        "--cs-muted": "#9ca3af",
        "--cs-accent": "#ad9066",
        "--cs-accent-rgb": "173, 144, 102",
        "--cs-accent-hover-text": "#0a0908",
        "--cs-hero-border": "rgba(173, 144, 102, 0.24)",
      }}
      heroVideo={{
        src: "/videos/property-lead-ai.mp4",
        fallbackImage: "/images/property-lead-ai-1.png",
        alt: "PropertyLead AI - Guaranteed Rent Platform",
      }}
      galleryImages={GALLERY_IMAGES}
      galleryGradientHeading
    >
      <section className="csd-compare-section">
        <span className="csd-sec-kicker">
          WHITE-LABEL REAL ESTATE AI // PROPERTYLEAD AI
        </span>
        <h1 className="csd-sec-title csd-grad-heading">
          MANUAL FOLLOW-UP VS. AUTOMATED MATCHING.
        </h1>
        <p className="csd-sec-sub">
          A white-label AI property qualification and automated lead-matching engine built for a real estate agency, comparing prospect requirements against live database inventory in real time.
        </p>
        <div
          className="csd-note-box"
          style={{ marginTop: "-16px", marginBottom: "32px" }}
        >
          <strong>Client Privacy Note:</strong> To protect our client&apos;s confidentiality under our white-label NDA, the company and brand name have been changed to PropertyLead AI for this showcase.
        </div>

        <div className="csd-compare-grid">
          <div className="csd-compare-card">
            <div
              className="csd-col-kicker"
              style={{ "--cs-kicker-color": "#9ca3af", marginBottom: 0 }}
            >
              WITHOUT THIS SYSTEM
            </div>
            <h2 className="csd-card-title csd-grad-heading">
              Manual Lead Handling &amp; Missed Matches
            </h2>
            <ul className="csd-compare-list without">
              <li>
                <strong>Static Inquiry Forms:</strong> Visitors submit basic contact forms with no instant feedback on live rental pricing or availability.
              </li>
              <li>
                <strong>Manual Database Cross-Checking:</strong> Agents manually compare each prospect&apos;s requirements against spreadsheets or CRM listings.
              </li>
              <li>
                <strong>Lost Unmatched Leads:</strong> When no current property fits a prospect&apos;s criteria, their inquiry sits idle in an inbox and goes cold.
              </li>
              <li>
                <strong>Zero Automated Follow-Up:</strong> Whenever new properties are added to the database, staff forget to re-scan old leads and follow up.
              </li>
            </ul>
          </div>

          <div className="csd-compare-card with-system">
            <div
              className="csd-col-kicker"
              style={{ "--cs-kicker-color": "#ad9066", marginBottom: 0 }}
            >
              WITH THIS SYSTEM
            </div>
            <h2 className="csd-card-title csd-grad-heading">
              PropertyLead AI Automated Pipeline
            </h2>
            <ul className="csd-compare-list with">
              <li>
                <strong>Live Database Comparison &amp; Rent Estimates:</strong>{" "}
                Captures prospect requests, compares requirements against live inventory, and shares real-time rental pricing immediately.
              </li>
              <li>
                <strong>Automatic Pipeline Capture:</strong> Every lead is captured and organized directly into the agency&apos;s structured pipeline behind the scenes.
              </li>
              <li>
                <strong>Scenario 1: Instant Match Email:</strong> When a prospect&apos;s requirements match an available property in the database, the system automatically emails them the matching property details.
              </li>
              <li>
                <strong>Scenario 2: Continuous Auto-Scan:</strong> If no match exists yet, the system keeps the lead in the pipeline, automatically scans newly added listings, and emails them the moment a match is found.
              </li>
            </ul>
          </div>
        </div>
      </section>

      <CaseStudyDesignSystem swatches={SWATCHES} gradientHeading />
    </CaseStudyLayout>
  );
}
