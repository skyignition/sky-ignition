import CaseStudyLayout, {
  ColorBadge,
  CaseStudySplit,
  CaseStudyDesignSystem,
  CaseStudyFeatures,
} from "@/components/case-studies/CaseStudyLayout";
import { buildPageMetadata, buildCaseStudySchema } from "@/lib/schema";

const DESCRIPTION =
  "Dark-mode Next.js agency website engineered for Revenue Room with dedicated service pages, ROAS metrics, three-tier funnels, and consultation intake.";

export const metadata = buildPageMetadata({
  title: "Revenue Room Agency Website",
  description: DESCRIPTION,
  path: "/case-studies/revenue-room",
  ogImage: "/images/revenue1.png",
  ogImageAlt: "Revenue Room Dark-Mode Next.js Agency Website Case Study",
});

const SCHEMA = buildCaseStudySchema({
  name: "Revenue Room — Digital Growth Agency Website",
  description: DESCRIPTION,
  slug: "revenue-room",
  image: "/images/revenue1.png",
  industry: "B2B Digital Growth & Performance Marketing Agency",
  keywords: "Next.js Agency Website, Dark-Mode Funnel, ROAS Showcase, Consultation Intake",
});

const GALLERY_IMAGES = [
  {
    src: "/images/revenue1.png",
    title: "Revenue Room: Digital Growth & Performance Agency",
    caption:
      "Dark-mode agency website featuring electric volt lime (#D8FC4D) accents, dedicated service pages, and a direct consultation intake flow.",
  },
];

const SWATCHES = [
  {
    name: "ELECTRIC VOLT LIME",
    role: "// PRIMARY BRAND ACCENT",
    color: "#d8fc4d",
    description:
      "A high-contrast lime accent used sparingly across primary buttons, active states, and key metrics so visitors know immediately where to click.",
    hex: "#D8FC4D",
    rgb: "rgb(216, 252, 77)",
    hsl: "hsl(72, 97%, 65%)",
    applications:
      "Primary CTA buttons, active navigation highlights, performance badges, and key accents.",
  },
  {
    name: "OBSIDIAN DARK",
    role: "// DARK SCAFFOLD BASE",
    color: "#0c0d0d",
    border: "1px solid rgba(255, 255, 255, 0.16)",
    description:
      "A near-black base that anchors the dark-mode layout, giving white headings and volt lime buttons crisp visual separation.",
    hex: "#0C0D0D",
    rgb: "rgb(12, 13, 13)",
    hsl: "hsl(180, 4%, 5%)",
    applications:
      "Global page background, service card surfaces, section containers, and header backdrops.",
  },
  {
    name: "GRAPHITE NEUTRAL GRAY",
    role: "// BODY TEXT CONTRAST",
    color: "#9d9d9e",
    description:
      "A balanced neutral gray used for service descriptions and supporting copy, keeping white headings dominant and longer sections comfortable to read.",
    hex: "#9D9D9E",
    rgb: "rgb(157, 157, 158)",
    hsl: "hsl(240, 1%, 62%)",
    applications:
      "Service descriptions, secondary metadata, spec labels, and subtle dividers.",
  },
];

const FEATURES = [
  {
    num: "01",
    title: "DEDICATED SERVICE PAGES",
    description:
      "Individual pages breaking down each digital marketing service, deliverables, and expected outcomes clearly.",
    icon: (
      <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <polygon points="12 2 2 7 12 12 22 7 12 2" />
        <polyline points="2 17 12 22 22 17" />
        <polyline points="2 12 12 17 22 12" />
      </svg>
    ),
  },
  {
    num: "02",
    title: "VOLT LIME CTA SYSTEM",
    description:
      "High-contrast #D8FC4D primary buttons on #0C0D0D dark surfaces designed to keep consultation links front and center.",
    icon: (
      <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
      </svg>
    ),
  },
  {
    num: "03",
    title: "PERFORMANCE & ROAS METRICS",
    description:
      "Clean metric blocks showcasing ad performance and growth numbers upfront to back up the agency's positioning.",
    icon: (
      <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <polyline points="22 12 18 12 15 21 9 3 6 12 2 12" />
      </svg>
    ),
  },
  {
    num: "04",
    title: "THREE-TIER ENGAGEMENT FUNNEL",
    description:
      "Clear pathways separating agency retainers, growth courses, and 1-on-1 advisory inquiries.",
    icon: (
      <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
        <circle cx="9" cy="7" r="4" />
        <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
        <path d="M16 3.13a4 4 0 0 1 0 7.75" />
      </svg>
    ),
  },
  {
    num: "05",
    title: "DIRECT CONSULTATION INTAKE",
    description:
      "A straightforward booking flow that qualifies prospective clients before they land on the calendar.",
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
    num: "06",
    title: "FAST NEXT.JS ARCHITECTURE",
    description:
      "Quick page transitions and responsive layouts built to load cleanly on both desktop and mobile.",
    icon: (
      <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="2" y="3" width="20" height="14" rx="2" ry="2" />
        <line x1="8" y1="21" x2="16" y2="21" />
        <line x1="12" y1="17" x2="12" y2="21" />
      </svg>
    ),
  },
];

export default function RevenueRoomCaseStudyPage() {
  return (
    <CaseStudyLayout
      currentSlug="/case-studies/revenue-room"
      srTitle="Revenue Room — Dark-Mode Next.js Agency Website Case Study"
      schema={SCHEMA}
      themeVars={{
        "--cs-bg": "#0c0d0d",
        "--cs-surface": "#0a0b0b",
        "--cs-surface-2": "#060707",
        "--cs-muted": "#9d9d9e",
        "--cs-accent": "#d8fc4d",
        "--cs-accent-rgb": "216, 252, 77",
        "--cs-accent-hover-text": "#0c0d0d",
      }}
      heroVideo={{
        src: "/videos/revenue-room.mp4",
        fallbackImage: "/images/revenue1.png",
        alt: "Revenue Room Digital Growth Agency Platform",
      }}
      galleryImages={GALLERY_IMAGES}
    >
      <CaseStudySplit
        challenge={{
          kicker: "THE CHALLENGE",
          kickerColor: "#9d9d9e",
          title: (
            <>
              IDENTIFYING
              <br />
              THE CORE PROBLEM.
            </>
          ),
          body: "After selling Dlux Hand Car Wash, Ryan came back to us to launch his next venture: a full-service digital marketing agency. Starting from scratch in a crowded market, he needed a sharp, credible website that clearly explained each service on its own dedicated page and gave prospective clients a direct path to book a strategy call.",
        }}
        solution={{
          kicker: "THE SOLUTION",
          kickerColor: "#d8fc4d",
          title: (
            <>
              DESIGNING
              <br />
              THE SOLUTION.
            </>
          ),
          body: (
            <>
              We built a bold, dark-mode agency site anchored in deep obsidian (
              <ColorBadge color="#0c0d0d" label="#0C0D0D" border="1px solid #444" />
              ), paired with electric volt lime (
              <ColorBadge color="#d8fc4d" label="#D8FC4D" />
              ) for primary calls-to-action and neutral gray (
              <ColorBadge color="#9d9d9e" label="#9D9D9E" />
              ) for clean readability. Every offering was given its own dedicated service page breaking down deliverables, how results are tracked, and clear next steps for booking a consultation.
            </>
          ),
          note: (
            <>
              <strong>Live Build Note:</strong> This website was previously hosted on{" "}
              <a
                href="https://www.revenueroomdigital.com.au/"
                target="_blank"
                rel="noopener noreferrer"
              >
                https://www.revenueroomdigital.com.au/
              </a>{" "}
              and was moved back to Vercel per the client&apos;s request. You can still explore our live build here:{" "}
              <a
                href="https://revenue-room.vercel.app/"
                target="_blank"
                rel="noopener noreferrer"
              >
                https://revenue-room.vercel.app/
              </a>
            </>
          ),
        }}
      />

      <CaseStudyDesignSystem swatches={SWATCHES} />

      <CaseStudyFeatures
        features={FEATURES}
        outcome={{
          description:
            "Ryan went from exiting his car detailing business to launching a credible digital marketing agency from day one. With dedicated pages spelling out every service and a clear consultation intake flow, Revenue Room launched with a storefront built to win serious retainer clients.",
          pills: [
            "AGENCY LAUNCH",
            "DEDICATED SERVICE PAGES",
            "NEXT.JS ARCHITECTURE",
            "OBSIDIAN & VOLT LIME UI",
            "CONSULTATION INTAKE FUNNEL",
          ],
        }}
      />
    </CaseStudyLayout>
  );
}
