import dynamic from "next/dynamic";
import Link from "next/link";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import {
  JsonLd,
  SITE_URL,
  ORG_ID,
  buildPageMetadata,
  buildBreadcrumbList,
} from "@/lib/schema";

const CaseStudiesExplorer = dynamic(() => import("@/components/case-studies/CaseStudiesExplorer"));

export const metadata = buildPageMetadata({
  title: "Web & AI Case Studies",
  description:
    "Browse 11 production websites, custom booking platforms, SaaS marketplaces, and AI lead funnels built by Sky Ignition Labs for service and luxury brands.",
  path: "/case-studies",
  ogImage: "/images/dlux1.png",
  ogImageAlt: "Sky Ignition Labs Web Engineering & AI Case Studies",
});

const CASE_STUDIES = [
  {
    id: "dlux",
    num: "01",
    category: "Booking & Funnels",
    kicker: "FRONT END DEVELOPMENT • 2025",
    title: "DLUX HAND CAR WASH",
    description:
      "Built from scratch with online booking, interactive detailing menus, and fast mobile load times.",
    tags: ["React", "Booking Flow", "Service Menus"],
    images: ["/images/dlux1.png", "/images/dlux2.png", "/images/dlux-main.png"],
    href: "/case-studies/dlux-car-wash",
  },
  {
    id: "faizanbanks",
    num: "02",
    category: "SaaS & Platforms",
    kicker: "FULL-STACK WEB PLATFORM • 2026",
    title: "FAIZANBANKS MENTORSHIP",
    description:
      "Mentorship platform searchable trade archives, and direct enrollment.",
    tags: ["HTML / Custom UI", "Intake Funnel", "Branded Email Alerts"],
    images: ["/images/faizanbanks.png", "/images/faizanbanks-main.png"],
    href: "/case-studies/faizan-banks",
  },
  {
    id: "guaranteed-rent",
    num: "03",
    category: "Booking & Funnels",
    kicker: "AI QUALIFICATION FUNNEL • 2026",
    title: "PROPERTYLEAD AI",
    description:
      "Automated AI intake flow that qualifies landlords, collects property details, and books valuation calls.",
    tags: ["Multi-Step Funnel", "AI Lead Scoring", "Lead Capture"],
    images: [
      "/images/property-lead-ai-1.png",
      "/images/property-lead-ai-2.png",
      "/images/property-lead-ai-3.png",
      "/images/property-lead-ai-valuation-result.png",
    ],
    href: "/case-studies/guaranteed-rent",
  },
  {
    id: "job-venture",
    num: "04",
    category: "SaaS & Platforms",
    kicker: "NEXT.JS + SUPABASE • 2025",
    title: "JOB-VENTURE FULLSTACK",
    description:
      "Two-sided job board with real-time filtering, employer dashboards, and applicant tracking.",
    tags: ["Next.js", "Supabase", "Admin Dashboard"],
    images: ["/images/job-venture-1.png", "/images/job-venture-2.png", "/images/job-venture-main.png"],
    href: "/case-studies/job-venture",
  },
  {
    id: "revenue",
    num: "05",
    category: "SaaS & Platforms",
    kicker: "AGENCY GROWTH PLATFORM • 2026",
    title: "REVENUE ROOM",
    description:
      "High-speed agency site with clear service breakdowns, case study pages, and lead capture flows.",
    tags: ["Agency Funnel", "Blog Pages", "Conversion UI"],
    images: ["/images/revenue1.png"],
    href: "/case-studies/revenue-room",
  },
  {
    id: "mindcare",
    num: "06",
    category: "Booking & Funnels",
    kicker: "HEALTHCARE & BOOKING • 2025",
    title: "MINDCARE THERAPY",
    description:
      "Accessible therapy website with clear service pages, client intake forms, and direct session scheduling.",
    tags: ["Healthcare UI", "Session Booking", "Conversion Copy"],
    images: ["/images/mindcare1.png", "/images/mindcare-main.png"],
    href: "/case-studies/mind-care-counselling",
  },
  {
    id: "chronos",
    num: "07",
    category: "Luxury & Brand",
    kicker: "LUXURY E-COMMERCE • 2025",
    title: "CHRONOS TIMEPIECES",
    description:
      "Custom watch storefront with filterable stock, direct and fast high-res galleries.",
    tags: ["Luxury Commerce", "Inventory UI", "Premium Colors"],
    images: ["/images/chronos1.png", "/images/chronos-main.png"],
    href: "/case-studies/chronos",
  },
  {
    id: "olympus",
    num: "08",
    category: "Luxury & Brand",
    kicker: "EDITORIAL BRAND & MEMBERSHIP • 2025",
    title: "OLYMPUS PERFORMANCE CLUB",
    description:
      "Editorial fitness site built around training programs, facility showcases, and direct membership signups.",
    tags: ["Editorial Motion", "Membership Tiers", "Brand Identity"],
    images: ["/images/olympus1.png", "/images/olympus-main.png"],
    href: "/case-studies/olympus",
  },
  {
    id: "luxe",
    num: "09",
    category: "Luxury & Brand",
    kicker: "LUXURY ARCHITECTURE PORTFOLIO • 2026",
    title: "LUXE STUDIO",
    description:
      "Minimalist architecture portfolio tuned for fast high-resolution photography, project breakdowns, and consultation requests.",
    tags: ["Luxury Editorial", "Before/After UI", "Filterable Archive"],
    images: ["/images/luxe1.png", "/images/luxe2.png", "/images/luxe3.png", "/images/luxe-main.png"],
    href: "/case-studies/luxe",
  },
  {
    id: "surface-one",
    num: "10",
    category: "Booking & Funnels",
    kicker: "AUTOMOTIVE DETAILING FUNNEL • 2025",
    title: "SURFACE ONE AUTO CARE",
    description:
      "Conversion-focused detailing funnel with ceramic coating packages, service tiers, and instant quote requests.",
    tags: ["Booking", "Service Funnel", "Mobile-First"],
    images: ["/images/surface1.png", "/images/surface2.png", "/images/surface-main.png"],
    href: "/case-studies/surface-one-auto-care",
  },
  {
    id: "furniro",
    num: "11",
    category: "Luxury & Brand",
    kicker: "E-COMMERCE & TAILWIND CSS • 2025",
    title: "FURNIRO STOREFRONT",
    description:
      "Pixel-accurate Figma-to-Tailwind storefront with product filtering, cart logic, and responsive mobile checkout.",
    tags: ["Tailwind CSS", "Figma to Code", "Responsive UI"],
    images: ["/images/furniro1.png", "/images/furniro-main.png"],
    href: "/case-studies/furniro",
  },
];

const CASE_STUDIES_JSON_LD = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "CollectionPage",
      "@id": `${SITE_URL}/case-studies#collection`,
      url: `${SITE_URL}/case-studies`,
      name: "Web & AI Case Studies | Sky Ignition Labs",
      description:
        "Archive of 11 production websites, booking platforms, SaaS marketplaces, and AI lead funnels built by Sky Ignition Labs.",
      creator: { "@id": ORG_ID },
      mainEntity: {
        "@type": "ItemList",
        itemListElement: CASE_STUDIES.map((study, idx) => ({
          "@type": "ListItem",
          position: idx + 1,
          name: study.title,
          url: `${SITE_URL}${study.href}`,
        })),
      },
    },
    buildBreadcrumbList([
      { name: "Home", path: "/" },
      { name: "Case Studies", path: "/case-studies" },
    ]),
  ],
};

export default function CaseStudiesPage() {
  return (
    <>
      <JsonLd data={CASE_STUDIES_JSON_LD} />
      <Navbar />

      <main id="main-content" className="cs-page">
        <style
          dangerouslySetInnerHTML={{
            __html: `
              .cs-page {
                background: #000000;
                color: #ffffff;
                font-family: var(--font-main), 'Satoshi', sans-serif;
                min-height: 100vh;
                padding-top: 140px;
                padding-bottom: 100px;
                position: relative;
                overflow: hidden;
              }
              .cs-container {
                max-width: 1180px;
                margin: 0 auto;
                padding: 0 24px;
              }
              .cs-hero {
                text-align: center;
                max-width: 780px;
                margin: 0 auto 44px;
              }
              .cs-hero .badge {
                margin-bottom: 18px;
              }
              .cs-h1 {
                font-size: clamp(34px, 4.6vw, 56px);
                font-weight: 600;
                letter-spacing: -0.035em;
                line-height: 1.12;
                color: #ffffff;
                margin: 0 0 18px 0;
              }
              .cs-h1 .serif {
                font-family: var(--font-serif), 'Instrument Serif', serif;
                font-style: italic;
                font-weight: 400;
              }
              .cs-lead {
                font-size: 16.5px;
                line-height: 1.65;
                color: rgba(255, 255, 255, 0.62);
                margin: 0;
              }

              /* Filter Pills */
              .cs-filters {
                display: flex;
                align-items: center;
                justify-content: center;
                flex-wrap: wrap;
                gap: 10px;
                margin-bottom: 48px;
              }
              .cs-filter-btn {
                padding: 9px 18px;
                border-radius: 999px;
                background: rgba(255, 255, 255, 0.04);
                border: 1px solid rgba(255, 255, 255, 0.1);
                color: rgba(255, 255, 255, 0.7);
                font-size: 13px;
                font-weight: 500;
                cursor: pointer;
                transition: background-color 0.2s ease, border-color 0.2s ease, color 0.2s ease;
              }
              .cs-filter-btn:hover {
                color: #ffffff;
                border-color: rgba(255, 255, 255, 0.22);
              }
              .cs-filter-btn.active {
                background: #ff4533;
                border-color: #ff4533;
                color: #ffffff;
                font-weight: 600;
                box-shadow: 0 6px 20px rgba(255, 69, 51, 0.35);
              }

              /* Case Study Cards */
              .cs-list {
                display: flex;
                flex-direction: column;
                gap: 32px;
              }
              .cs-card {
                display: grid;
                grid-template-columns: 0.88fr 1.12fr;
                gap: 38px;
                align-items: center;
                background: radial-gradient(420px 260px at 0% 0%, rgba(255, 69, 51, 0.09) 0%, rgba(16, 16, 20, 0.45) 60%, transparent 100%), #0a0a0c;
                border: 1px solid rgba(255, 255, 255, 0.09);
                border-radius: 24px;
                padding: 32px;
                box-shadow: 0 18px 48px rgba(0, 0, 0, 0.55);
                transition: border-color 0.25s ease, box-shadow 0.25s ease;
              }
              .cs-card:hover {
                border-color: rgba(255, 255, 255, 0.18);
                box-shadow: 0 24px 60px rgba(0, 0, 0, 0.72);
              }
              .cs-info {
                display: flex;
                flex-direction: column;
                align-items: flex-start;
                text-align: left;
              }
              .cs-kicker-row {
                display: inline-flex;
                align-items: center;
                gap: 9px;
                font-family: monospace;
                font-size: 11.5px;
                font-weight: 600;
                letter-spacing: 0.08em;
                text-transform: uppercase;
                color: rgba(255, 255, 255, 0.55);
                margin-bottom: 14px;
              }
              .cs-num {
                color: #ff4533;
                font-weight: 700;
              }
              .cs-kicker-dot {
                width: 6px;
                height: 6px;
                border-radius: 2px;
                background: #ff4533;
              }
              .cs-title {
                font-size: clamp(24px, 2.5vw, 34px);
                font-weight: 700;
                letter-spacing: -0.025em;
                line-height: 1.12;
                color: #ffffff;
                margin: 0 0 14px 0;
              }
              .cs-desc {
                font-size: 14.5px;
                line-height: 1.65;
                color: rgba(255, 255, 255, 0.65);
                margin: 0 0 20px 0;
              }
              .cs-tags {
                display: flex;
                flex-wrap: wrap;
                gap: 8px;
                margin-bottom: 26px;
              }
              .cs-tag {
                font-size: 11.5px;
                font-weight: 500;
                padding: 4px 11px;
                border-radius: 8px;
                background: rgba(255, 255, 255, 0.04);
                border: 1px solid rgba(255, 255, 255, 0.09);
                color: rgba(255, 255, 255, 0.78);
              }
              .cs-view-btn {
                display: inline-flex;
                align-items: center;
                gap: 14px;
                background: transparent;
                border: none;
                padding: 0;
                cursor: pointer;
                text-decoration: none;
                color: #ffffff;
                font-size: 12.5px;
                font-weight: 700;
                letter-spacing: 0.08em;
                text-transform: uppercase;
                transition: color 0.2s ease;
              }
              .cs-view-icon-box {
                width: 36px;
                height: 36px;
                border-radius: 8px;
                background: rgba(255, 255, 255, 0.04);
                border: 1px solid rgba(255, 255, 255, 0.14);
                display: inline-flex;
                align-items: center;
                justify-content: center;
                color: #ffffff;
                transition: background-color 0.22s ease, border-color 0.22s ease, transform 0.22s ease, box-shadow 0.22s ease;
              }
              .cs-view-btn:hover {
                color: #ff4533;
              }
              .cs-view-btn:hover .cs-view-icon-box {
                background: #ff4533;
                border-color: #ff4533;
                color: #ffffff;
                transform: translate(2px, -2px);
                box-shadow: 0 6px 18px rgba(255, 69, 51, 0.4);
              }

              /* Right Media Frame */
              .cs-media-frame {
                position: relative;
                width: 100%;
                aspect-ratio: 16 / 10;
                border-radius: 16px;
                overflow: hidden;
                background: #060608;
                border: 1px solid rgba(255, 255, 255, 0.1);
                padding: 10px;
                display: flex;
                align-items: center;
                justify-content: center;
              }
              .cs-media-img {
                width: 100%;
                height: 100%;
                object-fit: contain;
                display: block;
                border-radius: 8px;
              }
              .cs-arrow {
                position: absolute;
                top: 50%;
                transform: translateY(-50%) scale(0.92);
                width: 38px;
                height: 38px;
                border-radius: 50%;
                background: rgba(12, 12, 14, 0.85);
                backdrop-filter: blur(12px);
                border: 1px solid rgba(255, 255, 255, 0.22);
                color: #ffffff;
                display: flex;
                align-items: center;
                justify-content: center;
                cursor: pointer;
                opacity: 0;
                pointer-events: none;
                transition: opacity 0.22s ease, transform 0.22s ease, background 0.2s ease;
                z-index: 3;
              }
              .cs-arrow-left { left: 12px; }
              .cs-arrow-right { right: 12px; }
              .cs-media-frame:hover .cs-arrow,
              .cs-media-frame:focus-within .cs-arrow {
                opacity: 1;
                pointer-events: auto;
                transform: translateY(-50%) scale(1);
              }
              .cs-arrow:hover {
                background: #ff4533;
                border-color: #ff4533;
              }
              .cs-dots {
                position: absolute;
                bottom: 12px;
                left: 50%;
                transform: translateX(-50%);
                display: flex;
                gap: 6px;
                padding: 5px 10px;
                border-radius: 999px;
                background: rgba(10, 10, 12, 0.82);
                border: 1px solid rgba(255, 255, 255, 0.12);
                opacity: 0;
                transition: opacity 0.22s ease;
                z-index: 3;
              }
              .cs-media-frame:hover .cs-dots,
              .cs-media-frame:focus-within .cs-dots {
                opacity: 1;
              }
              .cs-dot {
                position: relative;
                width: 7px;
                height: 7px;
                border-radius: 50%;
                border: none;
                padding: 0;
                background: rgba(255, 255, 255, 0.35);
                cursor: pointer;
              }
              .cs-dot::after {
                content: "";
                position: absolute;
                inset: -9px;
              }
              .cs-dot.active {
                background: #ff4533;
                transform: scale(1.2);
              }

              /* Bottom Orb CTA Card */
              .cs-cta-box {
                max-width: 860px;
                margin: 80px auto 0;
                padding: 56px 36px;
                background: rgba(9, 9, 11, 0.72);
                border: 1px solid rgba(255, 255, 255, 0.1);
                border-radius: 22px;
                text-align: center;
                position: relative;
                overflow: hidden;
              }
              .cs-cta-inner {
                position: relative;
                z-index: 2;
              }
              .cs-cta-box h2 {
                font-size: clamp(26px, 3.2vw, 36px);
                font-weight: 600;
                letter-spacing: -0.025em;
                color: #ffffff;
                margin: 0 0 14px 0;
              }
              .cs-cta-box h2 .serif-italic {
                font-family: var(--font-serif), 'Instrument Serif', serif;
                font-style: italic;
                font-weight: 400;
              }
              .cs-cta-box p {
                font-size: 15.5px;
                line-height: 1.62;
                color: rgba(255, 255, 255, 0.65);
                max-width: 580px;
                margin: 0 auto 28px;
              }
              .cs-cta-btn {
                display: inline-flex;
                align-items: center;
                justify-content: center;
                gap: 8px;
                background: #ff4533;
                color: #ffffff;
                font-size: 15px;
                font-weight: 600;
                padding: 13px 26px;
                border-radius: 10px;
                text-decoration: none;
                transition: background 0.2s ease;
              }
              .cs-cta-btn:hover {
                background: #ff5a4a;
              }

              @media (max-width: 960px) {
                .cs-card {
                  grid-template-columns: 1fr;
                  gap: 20px;
                  padding: 22px;
                }
                .cs-card > :first-child {
                  order: 2;
                }
                .cs-card > .cs-media-frame {
                  order: 1;
                }
                .cs-arrow {
                  opacity: 1;
                  pointer-events: auto;
                  transform: translateY(-50%) scale(1);
                  background: rgba(10, 10, 14, 0.9);
                  border-color: rgba(255, 255, 255, 0.28);
                }
                .cs-dots {
                  opacity: 1;
                }
              }
              @media (max-width: 640px) {
                .cs-page {
                  padding-top: 104px;
                  padding-bottom: 64px;
                }
                .cs-container {
                  padding: 0 16px;
                }
                .cs-hero-orb {
                  top: -120px !important;
                  width: 420px !important;
                  height: 420px !important;
                  opacity: 0.5 !important;
                  transform: translateX(-50%) scale(0.88) !important;
                  display: block !important;
                }
                .cs-h1 {
                  font-size: clamp(28px, 7.6vw, 36px);
                  line-height: 1.16;
                }
                .cs-lead {
                  font-size: 14px;
                  line-height: 1.55;
                }
                .cs-filters {
                  margin-bottom: 28px;
                  gap: 8px;
                }
                .cs-filter-btn {
                  padding: 7px 13px;
                  font-size: 12px;
                }
                .cs-list {
                  gap: 28px;
                }
                .cs-card {
                  padding: 18px 16px 20px;
                  border-radius: 18px;
                  gap: 18px;
                }
                .cs-media-frame {
                  padding: 0;
                  border-radius: 12px;
                  aspect-ratio: 16 / 10;
                  width: 100%;
                }
                .cs-media-img {
                  width: 100%;
                  height: 100%;
                  object-fit: cover;
                  object-position: top center;
                  border-radius: 0;
                }
                .cs-kicker-row {
                  font-size: 10px;
                  gap: 6px;
                  margin-bottom: 10px;
                }
                .cs-num {
                  font-size: 10px;
                }
                .cs-title {
                  font-size: 20px;
                }
                .cs-arrow {
                  opacity: 1;
                  pointer-events: auto;
                  width: 34px;
                  height: 34px;
                  background: rgba(10, 10, 14, 0.92);
                  border: 1px solid rgba(255, 255, 255, 0.3);
                }
                .cs-arrow-left { left: 8px; }
                .cs-arrow-right { right: 8px; }
                .cs-dots {
                  opacity: 1;
                  bottom: 8px;
                }
                .cs-cta-box {
                  margin-top: 48px;
                  padding: 34px 18px;
                  border-radius: 16px;
                }
                .cs-cta-box h2 {
                  font-size: clamp(22px, 6.2vw, 28px);
                }
                .cs-cta-box p {
                  font-size: 14px;
                }
                .cs-cta-btn {
                  width: 100%;
                  white-space: nowrap;
                  font-size: 14px;
                  padding: 13px 16px;
                }
              }
            `,
          }}
        />

        <div
          className="glow-box cs-hero-orb"
          style={{
            top: "-270px",
            bottom: "auto",
            left: "50%",
            transform: "translateX(-50%) scale(0.82)",
            opacity: 0.36,
            zIndex: 0,
          }}
          aria-hidden="true"
        >
          <div className="glow-layer glow-1"></div>
          <div className="glow-layer glow-2"></div>
        </div>

        <div className="cs-container" style={{ position: "relative", zIndex: 2 }}>
          <div className="cs-hero">
            <span className="badge">SELECTED CASE STUDIES</span>
            <h1 className="cs-h1">
              Production Websites &amp; AI Systems{" "}
              <span className="serif">Built to Convert.</span>
            </h1>
            <p className="cs-lead">
              Explore our white-label engineering archive across local service funnels, SaaS marketplaces, healthcare booking portals, and luxury brand experiences.
            </p>
          </div>

          <CaseStudiesExplorer studies={CASE_STUDIES} />

          <section className="cs-cta-box">
            <div className="cs-cta-inner">
              <h2>
                Want Builds Like These Under{" "}
                <span className="serif-italic">Your Agency Brand?</span>
              </h2>
              <p>
                Book a quick 30-minute partner intro with Faizan &amp; Talha. We&apos;ll share our flat rate sheet and scope your first risk-free staging build.
              </p>
              <Link href="/book" className="cs-cta-btn">
                <span>Book a 30-Minute Partner Call</span>
                <span aria-hidden="true">→</span>
              </Link>
            </div>
            <div className="glow-box" aria-hidden="true">
              <div className="glow-layer glow-1"></div>
              <div className="glow-layer glow-2"></div>
            </div>
          </section>
        </div>
      </main>

      <Footer />
    </>
  );
}
