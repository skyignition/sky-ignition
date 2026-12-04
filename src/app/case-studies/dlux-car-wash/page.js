import CaseStudyLayout, {
  ColorBadge,
  CaseStudySplit,
  CaseStudyDesignSystem,
  CaseStudyFeatures,
} from "@/components/case-studies/CaseStudyLayout";
import CaseStudyVideo from "@/components/case-studies/CaseStudyVideo";
import { buildPageMetadata, buildCaseStudySchema } from "@/lib/schema";

const DESCRIPTION =
  "Custom React rebuild replacing a slow WordPress site for Dlux Hand Car Wash with detailing service pages, hero video, WhatsApp chat, and direct bookings.";

export const metadata = buildPageMetadata({
  title: "Dlux Hand Car Wash Rebuild",
  description: DESCRIPTION,
  path: "/case-studies/dlux-car-wash",
  ogImage: "/images/dlux1.png",
  ogImageAlt: "Dlux Hand Car Wash Custom React Website Case Study",
});

const SCHEMA = buildCaseStudySchema({
  name: "Dlux Hand Car Wash — Custom React Website Rebuild",
  description: DESCRIPTION,
  slug: "dlux-car-wash",
  image: "/images/dlux1.png",
  industry: "Automotive Detailing & Local Service Business",
  keywords: "React Website Rebuild, WordPress Migration, Automotive Detailing Funnel, Online Booking",
});

const GALLERY_IMAGES = [
  {
    src: "/images/dlux1.png",
    title: "Hero Layout, Detailing Overview & Reviews",
    caption:
      "Full-page overview featuring the hero video, Instagram Reels gallery, onsite café showcase, and 5-star Google reviews.",
  },
  {
    src: "/images/dlux2.png",
    title: "Service Packages, Ceramic Coating & Detailing Menus",
    caption:
      "Interactive tier pricing for Valet Superior, Valet & Hand Polish, Carbon Ceramic New Car, and Paint Restoration packages.",
  },
];

const SWATCHES = [
  {
    name: "DLUX SIGNATURE CRIMSON",
    role: "// PRIMARY BRAND ACCENT",
    color: "#DB3E32",
    description:
      "Dlux's core brand red, used sparingly to draw the eye straight to booking buttons, active states, and key highlights without overwhelming the layout.",
    hex: "#DB3E32",
    rgb: "RGB(219, 62, 50)",
    hsl: "HSL(4, 71%, 53%)",
    applications:
      "Primary CTAs, active highlights, brand accents, and hover states.",
  },
  {
    name: "SAND HERITAGE BEIGE",
    role: "// WARM SECONDARY CONTRAST",
    color: "#F7F0E4",
    description:
      "A warm off-white that softens the contrast against the dark background and pairs cleanly with the brand red, avoiding the harsh glare of pure white.",
    hex: "#F7F0E4",
    rgb: "RGB(247, 240, 228)",
    hsl: "HSL(38, 44%, 93%)",
    applications:
      "Supporting labels, thin dividers, secondary text, and soft surface accents.",
  },
  {
    name: "OBSIDIAN DEEP BLACK",
    role: "// LAYOUT SCAFFOLD BASE",
    color: "#000000",
    border: "1px solid rgba(255, 255, 255, 0.18)",
    description:
      "A true black base for our dark-mode layout, keeping the focus on detailing photography, hero video, and red call-to-action buttons.",
    hex: "#000000",
    rgb: "RGB(0, 0, 0)",
    hsl: "HSL(0, 0%, 0%)",
    applications:
      "Page backgrounds, header grids, section wrappers, and shadow depth.",
  },
];

const FEATURES = [
  {
    num: "01",
    title: "BRAND COLOR SYSTEM",
    description:
      "Unified dark-mode visual language built around Dlux's signature red (#db3e32), warm beige (#f7f0e4), and deep black (#000000).",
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
    title: "FAST PAGE TRANSITIONS",
    description:
      "Replaced slow WordPress reloads with a React Single Page Application for quick, smooth navigation between pages.",
    icon: (
      <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
      </svg>
    ),
  },
  {
    num: "03",
    title: "HERO VIDEO CONTEXT",
    description:
      "Full-width video showing the team detailing vehicles right at the top, so visitors immediately see the quality of work.",
    icon: (
      <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <polygon points="23 7 16 12 23 17 23 7" />
        <rect x="1" y="5" width="15" height="14" rx="2" ry="2" />
      </svg>
    ),
  },
  {
    num: "04",
    title: "DEDICATED SERVICE PAGES",
    description:
      'Split complex detailing packages into separate pages with clear breakdowns and direct "Book Now" buttons.',
    icon: (
      <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <polygon points="12 2 2 7 12 12 22 7 12 2" />
        <polyline points="2 17 12 22 22 17" />
        <polyline points="2 12 12 17 22 12" />
      </svg>
    ),
  },
  {
    num: "05",
    title: "ONSITE WAITING CAFÉ SECTION",
    description:
      "Dedicated showcase for their onsite café lounge where clients can work or relax while their vehicle is being detailed.",
    icon: (
      <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M18 8h1a4 4 0 0 1 0 8h-1" />
        <path d="M2 8h16v9a4 4 0 0 1-4 4H6a4 4 0 0 1-4-4V8z" />
        <line x1="6" y1="1" x2="6" y2="4" />
        <line x1="10" y1="1" x2="10" y2="4" />
        <line x1="14" y1="1" x2="14" y2="4" />
      </svg>
    ),
  },
  {
    num: "06",
    title: "MOBILE-FIRST VIDEO REELS",
    description:
      "Embedded Reels gallery highlighting before-and-after detailing transformations on mobile and desktop.",
    icon: (
      <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="5" y="2" width="14" height="20" rx="2" ry="2" />
        <line x1="12" y1="18" x2="12.01" y2="18" />
      </svg>
    ),
  },
  {
    num: "07",
    title: "SUMMER HOURS & DIRECT WHATSAPP",
    description:
      "Live trading hours panel paired with a floating WhatsApp button for quick customer questions and bookings.",
    icon: (
      <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
      </svg>
    ),
  },
  {
    num: "08",
    title: "GOOGLE REVIEWS SOCIAL PROOF",
    description:
      "Live 5-star review section showcasing real customer feedback to build trust before visitors book.",
    icon: (
      <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
      </svg>
    ),
  },
];

export default function DluxCaseStudyPage() {
  return (
    <CaseStudyLayout
      currentSlug="/case-studies/dlux-car-wash"
      srTitle="Dlux Hand Car Wash — Custom React Website Rebuild Case Study"
      schema={SCHEMA}
      themeVars={{
        "--cs-bg": "#000000",
        "--cs-surface": "#0a0a0d",
        "--cs-surface-2": "#060608",
        "--cs-accent": "#f05a4f",
        "--cs-kicker": "#60a5fa",
        "--cs-accent-rgb": "219, 62, 50",
        "--cs-accent-hover-text": "#ffffff",
        "--cs-note-link": "#ff6b5e",
      }}
      heroVideo={{
        src: "/videos/dlux-hero.mp4",
        fallbackImage: "/images/dlux1.png",
        alt: "Dlux Hand Car Wash Detailing Bay in Yarraville",
      }}
      galleryImages={GALLERY_IMAGES}
    >
      <CaseStudySplit
        id="solutions"
        challenge={{
          kicker: "THE CHALLENGE",
          kickerColor: "#f05a4f",
          title: (
            <>
              IDENTIFYING
              <br />
              THE CORE PROBLEM.
            </>
          ),
          body: "Dlux Hand Car Wash was running on an outdated WordPress site that worked against their brand. Broken grid layouts caused overlapping elements on mobile, and the exact same background image repeated across every page. Services were hard to compare, and without a clear booking path, high-end vehicle owners had a hard time figuring out what was offered or how to book.",
        }}
        solution={{
          kicker: "THE SOLUTION",
          kickerColor: "#3b82f6",
          title: (
            <>
              DESIGNING
              <br />
              THE SOLUTION.
            </>
          ),
          body: (
            <>
              We rebuilt the site from scratch in React to cut out WordPress bloat and deliver fast, smooth page transitions. We built a dark-mode design system around Dlux&apos;s signature red (
              <ColorBadge color="#db3e32" label="#db3e32" />
              ), warm sand beige (
              <ColorBadge color="#f7f0e4" label="#f7f0e4" />
              ), and deep black (
              <ColorBadge color="#000000" label="#000000" border="1px solid #444" />
              ). A hero video shows the team detailing vehicles the moment visitors land, giving immediate context. We also built individual service pages with clear &quot;Book Now&quot; buttons, a section for their onsite waiting café, an interactive Reels gallery, a summer hours panel, live Google reviews, and direct WhatsApp chat.
            </>
          ),
          note: (
            <>
              <strong>Live Build Note:</strong> The previous detailing business owner sold the business to a new owner, so the original domain now points to a different site. You can still explore our live React build here:{" "}
              <a
                href="https://dluxcarwash.vercel.app/"
                target="_blank"
                rel="noopener noreferrer"
              >
                https://dluxcarwash.vercel.app/
              </a>
            </>
          ),
        }}
      />

      <section className="csd-legacy-section">
        <span className="csd-sec-kicker">PLATFORM EVOLUTION</span>
        <h2 className="csd-sec-title">LEGACY VS RE-IMAGINED</h2>
        <p className="csd-sec-sub">
          A side-by-side look at the original WordPress site&apos;s layout issues compared with our custom React rebuild.
        </p>

        <div className="csd-comp-grid">
          <div className="csd-comp-card">
            <span className="csd-comp-label">BEFORE</span>
            <div className="csd-comp-frame">
              <CaseStudyVideo
                src="/videos/dlux-old-website.mp4"
                fallbackImage="/images/dlux1.png"
                alt="Legacy Dlux WordPress Site"
                observeViewport
              />
            </div>

            <div className="csd-bullet-box">
              <div className="csd-bullet-header" style={{ color: "#ffffff" }}>
                PAIN POINTS IDENTIFIED:
              </div>
              <ul className="csd-bullet-list">
                <li>
                  Broken grid layouts causing overlapping elements across screen sizes.
                </li>
                <li>
                  Rigid template repeating the exact same background image on every page.
                </li>
                <li>
                  No clear booking path or call-to-action to capture appointments.
                </li>
                <li>
                  Cluttered service descriptions that made packages difficult to compare.
                </li>
              </ul>
            </div>
          </div>

          <div className="csd-comp-card">
            <span className="csd-comp-label">AFTER</span>
            <div className="csd-comp-frame">
              <CaseStudyVideo
                src="/videos/dlux-hero.mp4"
                fallbackImage="/images/dlux1.png"
                alt="Re-imagined Dlux Detailing Experience"
                observeViewport
              />
            </div>

            <div className="csd-bullet-box">
              <div className="csd-bullet-header" style={{ color: "#3b82f6" }}>
                ENGINEERING SOLUTIONS IMPLEMENTED:
              </div>
              <ul className="csd-bullet-list">
                <li>
                  Fast React Single Page Application (SPA) with smooth page transitions.
                </li>
                <li>
                  Custom dark-mode interface pairing #db3e32 brand red with deep #000000 contrast.
                </li>
                <li>
                  Clear &quot;Book Now&quot; flows, onsite café menu showcase, and summer trading hours panel.
                </li>
                <li>
                  Floating WhatsApp chat button and live 5-star Google Reviews section.
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <CaseStudyDesignSystem swatches={SWATCHES} />

      <CaseStudyFeatures
        features={FEATURES}
        outcome={{
          description:
            "Moving from a broken WordPress template to a custom React build gave Dlux a fast, reliable storefront that matched their in-person service. Fixing the overlapping mobile layouts, organizing packages into clear service pages, and adding direct WhatsApp and booking buttons removed the guesswork for customers ready to book.",
          pills: [
            "BRAND COLOR SYSTEM",
            "REACT ARCHITECTURE",
            "DEDICATED SERVICE PAGES",
            "DIRECT BOOKING FLOW",
            "ONSITE CAFÉ SHOWCASE",
            "GOOGLE REVIEWS INTEGRATION",
          ],
        }}
      />
    </CaseStudyLayout>
  );
}
