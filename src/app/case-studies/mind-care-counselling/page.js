import CaseStudyLayout, {
  ColorBadge,
  CaseStudySplit,
  CaseStudyDesignSystem,
  CaseStudyFeatures,
} from "@/components/case-studies/CaseStudyLayout";
import { buildPageMetadata, buildCaseStudySchema } from "@/lib/schema";

const DESCRIPTION =
  "Accessible clinical psychology website built for a Canadian practice with calming visuals, treatment pathways, onboarding roadmap, and confidential booking.";

export const metadata = buildPageMetadata({
  title: "MindCare Therapy Web Platform",
  description: DESCRIPTION,
  path: "/case-studies/mind-care-counselling",
  ogImage: "/images/mindcare1.png",
  ogImageAlt: "MindCare Clinical Therapy & Session Booking Web Platform",
});

const SCHEMA = buildCaseStudySchema({
  name: "MindCare Clinical Therapy — Accessible Booking Platform",
  description: DESCRIPTION,
  slug: "mind-care-counselling",
  image: "/images/mindcare1.png",
  industry: "Healthcare & Clinical Psychology",
  keywords: "Healthcare Website, Clinical Psychology Booking, Accessible UI, Confidential Intake",
});

const GALLERY_IMAGES = [
  {
    src: "/images/mindcare1.png",
    title: "MindCare Clinical Therapy & Session Booking Platform",
    caption:
      "Restorative dark green and sand heritage beige UI featuring treatment pathways, Getting Started roadmap, FAQ drawer, and dual inquiry/booking forms.",
  },
  {
    src: "/images/mindcare-main.png",
    title: "Specialty Pathways & Confidential Consultation Intake",
    caption:
      "Calming, trust-first patient onboarding flow designed to reduce booking friction across mobile and desktop viewports.",
  },
];

const SWATCHES = [
  {
    name: "SAND HERITAGE BEIGE",
    role: "// HEALING FOUNDATION THEME",
    color: "#f7f0e4",
    description:
      "A warm, premium sand beige selected to establish immediate comfort. It serves as a gentle canvas contrast, eliminating harsh absolute whites to cultivate a soothing therapeutic digital experience.",
    hex: "#f7f0e4",
    rgb: "rgb(247, 240, 228)",
    hsl: "hsl(38, 44%, 93%)",
    applications:
      "Warm primary card backgrounds, structural sections, soft content canvas accents, and secondary text backgrounds.",
  },
  {
    name: "RESTORATIVE DARK GREEN",
    role: "// PRIMARY ACCENT & TRUST ANCHOR",
    color: "#1E3F20",
    description:
      "A deep, organic dark forest green representing healing, clinical safety, and mental recovery. It gives the patient immediate confidence in the doctor's professionalism while inducing psychological calm.",
    hex: "#1E3F20",
    rgb: "rgb(30, 63, 32)",
    hsl: "hsl(124, 35%, 18%)",
    applications:
      "Primary typography headings, high-contrast action CTAs, key brand highlights, and interactive button active states.",
  },
  {
    name: "EMERALD HEALING GREEN",
    role: "// SECONDARY ACCENT & GROWTH ANCHOR",
    color: "#1b7551",
    description:
      "A vibrant emerald healing green that represents active growth, mental balance, and peace. It provides a warm clinical accent that bridges our deep forest green and warm sand beige.",
    hex: "#1b7551",
    rgb: "rgb(27, 117, 81)",
    hsl: "hsl(156, 62%, 28%)",
    applications:
      "Supporting buttons, active interactive states, hover-state card borders, and key recovery highlights.",
  },
];

const FEATURES = [
  {
    num: "01",
    title: "HEALING VISUAL THEME",
    description:
      "Serene user interface utilizing restorative dark green (#1E3F20) and soft sand beige (#f7f0e4) tones.",
    icon: (
      <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="13.5" cy="6.5" r=".5" fill="currentColor" />
        <circle cx="17.5" cy="10.5" r=".5" fill="currentColor" />
        <circle cx="8.5" cy="7.5" r=".5" fill="currentColor" />
        <circle cx="6.5" cy="12.5" r=".5" fill="currentColor" />
        <path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.926 0 1.648-.746 1.648-1.688 0-.437-.18-.835-.437-1.125-.29-.289-.438-.652-.438-1.125a1.64 1.64 0 0 1 1.668-1.668h1.996c3.051 0 5.555-2.503 5.555-5.554C21.965 6.012 17.461 2 12 2z" />
      </svg>
    ),
  },
  {
    num: "02",
    title: "COMPASSIONATE TRUST FUNNEL",
    description:
      "A prominent homepage trigger asking clients why they choose her, driving instant, safe interaction.",
    icon: (
      <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
      </svg>
    ),
  },
  {
    num: "03",
    title: "BESPOKE GENERAL CONTACT FORM",
    description:
      "A warm, simplified communication box for clients seeking initial clinical queries.",
    icon: (
      <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
        <polyline points="22,6 12,13 2,6" />
      </svg>
    ),
  },
  {
    num: "04",
    title: "SECURE SESSION BOOKING FORM",
    description:
      "A private, dedicated intake form designed to easily schedule confidential consultations.",
    icon: (
      <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
        <line x1="16" y1="2" x2="16" y2="6" />
        <line x1="8" y1="2" x2="8" y2="6" />
        <line x1="3" y1="10" x2="21" y2="10" />
      </svg>
    ),
  },
  {
    num: "05",
    title: "TREATMENT PATHWAYS DIRECTORY",
    description:
      "An elegant services panel highlighting specialized psychological care options.",
    icon: (
      <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <polygon points="12 2 2 7 12 12 22 7 12 2" />
        <polyline points="2 17 12 22 22 17" />
        <polyline points="2 12 12 17 22 12" />
      </svg>
    ),
  },
  {
    num: "06",
    title: "GETTING STARTED & FAQ SYSTEM",
    description:
      "Simple, structured step-by-step onboarding directions and answers to common mental health FAQs.",
    icon: (
      <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="10" />
        <path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3" />
        <line x1="12" y1="17" x2="12.01" y2="17" />
      </svg>
    ),
  },
];

export default function MindCareCaseStudyPage() {
  return (
    <CaseStudyLayout
      currentSlug="/case-studies/mind-care-counselling"
      srTitle="MindCare Clinical Therapy — Accessible Booking Platform Case Study"
      schema={SCHEMA}
      themeVars={{
        "--cs-bg": "#000000",
        "--cs-surface": "#0a0a0d",
        "--cs-surface-2": "#060608",
        "--cs-accent": "#2ecc8f",
        "--cs-accent-bright": "#2ecc8f",
        "--cs-kicker": "#2ecc8f",
        "--cs-accent-rgb": "27, 117, 81",
        "--cs-accent-hover-text": "#000000",
      }}
      heroVideo={{
        src: "/videos/mindcare.mp4",
        fallbackImage: "/images/mindcare1.png",
        alt: "MindCare Clinical Therapy Platform",
      }}
      galleryImages={GALLERY_IMAGES}
      bottomCta={{
        heading: (
          <>
            Need a High-Converting Engine Like This For{" "}
            <span className="serif-italic">Your Clients?</span>
          </>
        ),
        description:
          "Talk directly with Faizan & Talha at Sky Ignition Labs. We engineer production Next.js websites, clinical booking portals, and custom web platforms under your agency brand.",
        primaryLabel: "Book a 30-Minute Partner Call",
        secondaryLabel: "Explore More Case Studies",
      }}
    >
      <CaseStudySplit
        challenge={{
          kicker: "THE CHALLENGE",
          kickerColor: "#f7f0e4",
          title: (
            <>
              IDENTIFYING
              <br />
              THE CORE PROBLEM.
            </>
          ),
          body: "She was a Clinical Psychologist from Canada who previously had no digital web presence. Therapeutic spaces must feel safe and simple. The major challenge was designing a warm, serene digital gateway that instantly replaces standard corporate coldness with a deep, healing reassurance, while presenting clear treatment pathways for vulnerable clients.",
        }}
        solution={{
          kicker: "THE SOLUTION",
          kickerColor: "#2ecc8f",
          title: (
            <>
              DESIGNING
              <br />
              THE SOLUTION.
            </>
          ),
          body: (
            <>
              I engineered a minimalist, high-trust digital platform centered on ultimate simplicity and healing colors. The curated palette uses a vibrant Emerald Healing Green (
              <ColorBadge color="#1b7551" label="#1b7551" />
              ) for active clinical highlights, combined with warm sand beige (
              <ColorBadge color="#f7f0e4" label="#f7f0e4" />
              ) and a deep, healing dark forest green (
              <ColorBadge color="#1E3F20" label="#1E3F20" />
              ) that resembles restoration. To establish immediate doctor-patient trust, the landing page directly asks visitors why they chose to discuss their matters with her, guiding them seamlessly into her services, &apos;Getting Started&apos; roadmap, and an FAQ drawer. I also built two separate high-conversion forms: one for direct general inquiries, and one for private, secure session bookings.
            </>
          ),
        }}
      />

      <CaseStudyDesignSystem swatches={SWATCHES} />

      <CaseStudyFeatures
        features={FEATURES}
        outcome={{
          description:
            "By transforming a clean slate into a beautiful digital sanctuary, I helped the psychologist launch her online practice with absolute trust. The compassionate homepage inquiry flow and dual-form system (Contact & Booking) removed mental barriers for patients, driving a substantial boost in secure session inquiries.",
          pills: [
            "CANADIAN CLINICAL BRANDING",
            "HEALING VISUAL AESTHETICS SYSTEM",
            "COMPASSIONATE TRUST FUNNEL FLOW",
            "PATIENT GENERAL INQUIRY FORM",
            "CLINICAL BOOKING ENGINE",
          ],
        }}
      />
    </CaseStudyLayout>
  );
}
