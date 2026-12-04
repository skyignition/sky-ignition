import CaseStudyLayout, {
  ColorBadge,
  CaseStudyIntro,
  CaseStudySplit,
  CaseStudyDesignSystem,
  CaseStudyFeatures,
} from "@/components/case-studies/CaseStudyLayout";
import { buildPageMetadata, buildCaseStudySchema } from "@/lib/schema";

const DESCRIPTION =
  "High-speed custom landing page for a gold trading mentorship brand with verified trade execution logs, video testimonials, and automated Google Sheets intake.";

export const metadata = buildPageMetadata({
  title: "FaizanBanks Mentorship Platform",
  description: DESCRIPTION,
  path: "/case-studies/faizan-banks",
  ogImage: "/images/faizanbanks.png",
  ogImageAlt: "FaizanBanks Gold Trading Mentorship Landing Page Case Study",
});

const SCHEMA = buildCaseStudySchema({
  name: "FaizanBanks — Gold Trading Mentorship Platform",
  description: DESCRIPTION,
  slug: "faizan-banks",
  image: "/images/faizanbanks.png",
  industry: "Financial Education & Trading Mentorship",
  keywords: "Custom Landing Page, Lead Capture Funnel, Google Sheets Automation, Glassmorphic UI",
});

const GALLERY_IMAGES = [
  {
    src: "/images/faizanbanks.png",
    title: "FaizanBanks Gold Trading Mentorship & Execution Archive",
    caption:
      "Glassmorphic trading-desk UI featuring trade execution logs, Google Sheets lead capture, and student video testimonials.",
  },
  {
    src: "/images/faizanbanks-main.png",
    title: "Session Intake Funnel & Execution Chart Showcase",
    caption:
      "Responsive HTML mentorship landing experience with instant branded email notifications and verified trade log archives.",
  },
];

const SWATCHES = [
  {
    name: "LIQUID MARKET GOLD",
    role: "// PRIMARY BRAND ACCENT",
    color: "#D4AF37",
    description:
      "Chosen to tie directly to gold (XAU/USD) trading. Used to anchor key headings, primary buttons, and active tabs without overpowering the dark layout.",
    hex: "#D4AF37",
    rgb: "rgb(212, 175, 55)",
    hsl: "hsl(46, 65%, 52%)",
    applications:
      "Key highlights, heading emphasis, active tabs, and primary CTA buttons.",
  },
  {
    name: "AQUA BULLISH INDICATOR",
    role: "// TECHNICAL CHART HIGHLIGHT",
    color: "#00BCD4",
    description:
      "Pulled directly from standard trading chart palettes to mark buy-side setups, positive pip counts, and upward momentum.",
    hex: "#00BCD4",
    rgb: "rgb(0, 188, 212)",
    hsl: "hsl(187, 100%, 42%)",
    applications:
      "Buy-side indicators, pip count displays, trade logs, and positive status badges.",
  },
  {
    name: "BEARISH ALERT CRIMSON",
    role: "// SELL SIGNAL ACCENT",
    color: "#F23645",
    description:
      "A familiar chart-red accent used for sell-side entries and key warning markers, keeping the interface aligned with the trading platforms students use daily.",
    hex: "#F23645",
    rgb: "rgb(242, 54, 69)",
    hsl: "hsl(355, 88%, 58%)",
    applications:
      "Sell-side markers, key data callouts, and high-contrast status labels.",
  },
];

const FEATURES = [
  {
    num: "01",
    title: "GOLD-FOCUSED VISUAL SYSTEM",
    description:
      "Custom dark-mode styling anchored in #D4AF37 gold to match the XAU/USD mentorship niche.",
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
    title: "DIRECT LEAD CAPTURE",
    description:
      "Custom inquiry form wired straight into Google Sheets for instant, organized lead tracking.",
    icon: (
      <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
        <polyline points="14 2 14 8 20 8" />
        <line x1="16" y1="13" x2="8" y2="13" />
        <line x1="16" y1="17" x2="8" y2="17" />
      </svg>
    ),
  },
  {
    num: "03",
    title: "GLASSMORPHIC CARD UI",
    description:
      "Frosted glass containers layered over clean structural grids for a sharp trading-desk feel.",
    icon: (
      <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="3" width="18" height="18" rx="2" ry="2" />
        <line x1="3" y1="9" x2="21" y2="9" />
        <line x1="9" y1="21" x2="9" y2="9" />
      </svg>
    ),
  },
  {
    num: "04",
    title: "TRADE EXECUTION LOGS",
    description:
      "Structured stats layout displaying pips secured, trade duration, and buy/sell status.",
    icon: (
      <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <polyline points="22 12 18 12 15 21 9 3 6 12 2 12" />
      </svg>
    ),
  },
  {
    num: "05",
    title: "TRADING CHART ACCENTS",
    description:
      "Chart-inspired aqua (#00BCD4) and crimson (#F23645) highlights that mirror live trading terminals.",
    icon: (
      <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <line x1="18" y1="20" x2="18" y2="10" />
        <line x1="12" y1="20" x2="12" y2="4" />
        <line x1="6" y1="20" x2="6" y2="14" />
      </svg>
    ),
  },
  {
    num: "06",
    title: "STUDENT VIDEO TESTIMONIAL GRID",
    description:
      "Dedicated video grid showcasing real student reviews and trading results.",
    icon: (
      <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <polygon points="23 7 16 12 23 17 23 7" />
        <rect x="1" y="5" width="15" height="14" rx="2" ry="2" />
      </svg>
    ),
  },
];

export default function FaizanBanksCaseStudyPage() {
  return (
    <CaseStudyLayout
      currentSlug="/case-studies/faizan-banks"
      schema={SCHEMA}
      themeVars={{
        "--cs-bg": "#000000",
        "--cs-surface": "#0a0a0d",
        "--cs-surface-2": "#060608",
        "--cs-accent": "#D4AF37",
        "--cs-kicker": "#00BCD4",
        "--cs-accent-rgb": "212, 175, 55",
        "--cs-accent-hover-text": "#000000",
      }}
      heroVideo={{
        src: "/videos/faizanbanks.mp4",
        fallbackImage: "/images/faizanbanks.png",
        alt: "FaizanBanks Gold Trading Mentorship Platform",
      }}
      galleryImages={GALLERY_IMAGES}
    >
      <CaseStudyIntro
        kicker="INTERNAL BUILD • FINANCIAL LANDING PAGE & LEAD ENGINE"
        title="FaizanBanks"
        description="Built in-house for our co-founder Faizan's gold trading mentorship brand, a lightweight, custom landing page engineered to showcase real trade execution and capture qualified student leads."
      />

      <CaseStudySplit
        challenge={{
          kicker: "THE CHALLENGE",
          kickerColor: "#D4AF37",
          title: (
            <>
              IDENTIFYING
              <br />
              THE CORE PROBLEM.
            </>
          ),
          body: "Launching the mentorship program from scratch meant there was no existing website or funnel to build on. We needed a fast, high-trust landing page that clearly explained the program, backed it up with real trade logs and student results, and routed inquiries cleanly without paying for bloated funnel builders.",
        }}
        solution={{
          kicker: "THE SOLUTION",
          kickerColor: "#00BCD4",
          title: (
            <>
              DESIGNING
              <br />
              THE SOLUTION.
            </>
          ),
          body: (
            <>
              We built a lightweight, custom landing page using frosted glassmorphic cards over a clean dark grid. We anchored the visual system in gold (
              <ColorBadge color="#D4AF37" label="#D4AF37" />
              ) to reflect the XAU/USD focus, paired with chart-inspired aqua (
              <ColorBadge color="#00BCD4" label="#00BCD4" />
              ) and crimson (
              <ColorBadge color="#F23645" label="#F23645" />
              ) accents to display real trade metrics, pips secured, trade duration, and buy/sell flags. To handle inquiries cleanly without third-party CRM overhead, we wired the custom lead form directly into Google Sheets with instant branded email alerts, and added a student video testimonial grid to back up the track record.
            </>
          ),
        }}
      />

      <CaseStudyDesignSystem swatches={SWATCHES} />

      <CaseStudyFeatures
        features={FEATURES}
        outcome={{
          description:
            "Built in-house on clean, lightweight HTML, FaizanBanks launched with a fast, credible home for our co-founder's gold mentorship program. Wiring the custom inquiry form directly into Google Sheets, paired with instant, branded email notifications, brought in hundreds of qualified student sign-ups without monthly funnel software costs, while the video testimonial grid gave prospective students real proof before applying.",
          pills: [
            "INTERNAL BUILD",
            "GOLD TRADING BRANDING",
            "GLASSMORPHIC UI",
            "GOOGLE SHEETS INTEGRATION",
            "BRANDED EMAIL ALERTS",
            "LIGHTWEIGHT HTML",
            "VIDEO TESTIMONIAL HUB",
          ],
          liveLink: {
            href: "https://www.faizanbanks.com/",
            label: "Visit Live Site (faizanbanks.com)",
          },
        }}
      />
    </CaseStudyLayout>
  );
}
