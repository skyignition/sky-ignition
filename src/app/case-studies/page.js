"use client";

import { useState } from "react";
import Link from "next/link";
import { SvgSprites, Navbar, Footer, ChatWidget } from "@/components";

const CATEGORIES = [
  "All Builds",
  "Booking & Funnels",
  "SaaS & Platforms",
  "Luxury & Brand",
];

const CASE_STUDIES = [
  {
    id: "dlux",
    num: "01",
    category: "Booking & Funnels",
    kicker: "FRONT END DEVELOPMENT • 2025",
    title: "DLUX HAND CAR WASH",
    description:
      "Automotive detailing site with integrated booking, dynamic package menus, and a custom operations dashboard.",
    tags: ["React", "Booking Flow", "Service Menus"],
    images: ["/images/dlux1.png", "/images/dlux2.png", "/images/dlux-main.png"],
    embedUrl: "",
  },
  {
    id: "faizanbanks",
    num: "02",
    category: "SaaS & Platforms",
    kicker: "FULL-STACK WEB PLATFORM • 2026",
    title: "FAIZANBANKS MENTORSHIP",
    description:
      "Trading mentorship platform with session intake booking, an interactive chart archive, and video testimonials.",
    tags: ["HTML / Custom UI", "Intake Funnel", "Branded Email Alerts"],
    images: ["/images/faizanbanks.png", "/images/faizanbanks-main.png"],
    embedUrl: "https://www.faizanbanks.com/",
  },
  {
    id: "guaranteed-rent",
    num: "03",
    category: "Booking & Funnels",
    kicker: "AI QUALIFICATION FUNNEL • 2026",
    title: "GUARANTEED RENT",
    description:
      "Multi-step AI qualification funnel for London landlords verifying rent eligibility and showcasing payout proof.",
    tags: ["Multi-Step Funnel", "AI Lead Scoring", "Lead Capture"],
    images: ["/images/almass1.png", "/images/almass2.png", "/images/almass3.png", "/images/almass-valuation-result.png"],
    embedUrl: "",
  },
  {
    id: "job-venture",
    num: "04",
    category: "SaaS & Platforms",
    kicker: "NEXT.JS + SUPABASE • 2025",
    title: "JOB-VENTURE FULLSTACK",
    description:
      "Full-stack talent marketplace on Next.js and Supabase with faceted job filtering and a custom Admin Dashboard.",
    tags: ["Next.js", "Supabase", "Admin Dashboard"],
    images: ["/images/dejob1.png", "/images/dejob2.png", "/images/dejob-main.png"],
    embedUrl: "https://job-venture-fullstack.vercel.app/",
  },
  {
    id: "revenue",
    num: "05",
    category: "SaaS & Platforms",
    kicker: "AGENCY GROWTH PLATFORM • 2026",
    title: "REVENUE ROOM",
    description:
      "Performance marketing platform with live ROAS metrics, three-tier engagement funnels, and instant booking.",
    tags: ["Agency Funnel", "Interactive Telemetry", "Conversion UI"],
    images: ["/images/revenue1.png"],
    embedUrl: "",
  },
  {
    id: "mindcare",
    num: "06",
    category: "Booking & Funnels",
    kicker: "HEALTHCARE & BOOKING • 2025",
    title: "MINDCARE THERAPY",
    description:
      "HIPAA-conscious therapy platform with specialty pathways, confidential session booking, and trust-first UX.",
    tags: ["Healthcare UI", "Session Booking", "Conversion Copy"],
    images: ["/images/mindcare1.png", "/images/mindcare-main.png"],
    embedUrl: "",
  },
  {
    id: "chronos",
    num: "07",
    category: "Luxury & Brand",
    kicker: "LUXURY E-COMMERCE • 2025",
    title: "CHRONOS TIMEPIECES",
    description:
      "Luxury watch vault and consignment storefront with curated inventory filtering and instant valuation intake.",
    tags: ["Luxury Commerce", "Inventory UI", "Consignment Flow"],
    images: ["/images/chronos1.png", "/images/chronos-main.png"],
    embedUrl: "",
  },
  {
    id: "olympus",
    num: "08",
    category: "Luxury & Brand",
    kicker: "EDITORIAL BRAND & MEMBERSHIP • 2025",
    title: "OLYMPUS PERFORMANCE CLUB",
    description:
      "Athletic club web experience pairing bold typography, tiered membership pricing, and trainer showcases.",
    tags: ["Editorial Motion", "Membership Tiers", "Brand Identity"],
    images: ["/images/olympus1.png", "/images/olympus-main.png"],
    embedUrl: "",
  },
  {
    id: "luxe",
    num: "09",
    category: "Luxury & Brand",
    kicker: "LUXURY ARCHITECTURE PORTFOLIO • 2026",
    title: "LUXE STUDIO",
    description:
      "Architectural studio portfolio with before/after renovation sliders, filterable archives, and global inquiry flows.",
    tags: ["Luxury Editorial", "Before/After UI", "Filterable Archive"],
    images: ["/images/luxe1.png", "/images/luxe2.png", "/images/luxe3.png", "/images/luxe-main.png"],
    embedUrl: "",
  },
  {
    id: "surface-one",
    num: "10",
    category: "Booking & Funnels",
    kicker: "AUTOMOTIVE DETAILING FUNNEL • 2025",
    title: "SURFACE ONE AUTO CARE",
    description:
      "High-ticket detailing and ceramic coating funnel with clear process breakdowns and instant consultation booking.",
    tags: ["Local Lead Gen", "Service Funnel", "Mobile-First"],
    images: ["/images/surface1.png", "/images/surface2.png", "/images/surface-main.png"],
    embedUrl: "",
  },
  {
    id: "furniro",
    num: "11",
    category: "Luxury & Brand",
    kicker: "E-COMMERCE & TAILWIND CSS • 2025",
    title: "FURNIRO STOREFRONT",
    description:
      "Pixel-accurate Figma-to-Tailwind CSS furniture storefront with warm ivory product cards and gold CTAs.",
    tags: ["Tailwind CSS", "Figma to Code", "Responsive UI"],
    images: ["/images/furniro1.png", "/images/furniro-main.png"],
    embedUrl: "",
  },
  {
    id: "ecom-voice-ai",
    num: "12",
    category: "E-Commerce",
    kicker: "LUXURY E-COMMERCE & CONSIGNMENT • 2025",
    title: "CHRONOS LUXURY TIMEPIECES",
    description:
      "Luxury timepiece catalog and consignment storefront with gallery views, instant valuation, and private inquiries.",
    tags: ["Luxury E-Commerce", "Inventory Catalog", "Consignment Flow"],
    images: ["/images/chronos1.png"],
    embedUrl: "",
  },
];

const CASE_STUDY_ROUTES = {
  dlux: "/case-studies/dlux-car-wash",
  faizanbanks: "/case-studies/faizan-banks",
  "guaranteed-rent": "/case-studies/guaranteed-rent",
  "job-venture": "/case-studies/job-venture",
  revenue: "/case-studies/revenue-room",
  mindcare: "/case-studies/mind-care-counselling",
  chronos: "/case-studies/chronos",
  olympus: "/case-studies/olympus",
  surface: "/case-studies/surface-one-auto-care",
  "surface-one": "/case-studies/surface-one-auto-care",
  luxe: "/case-studies/luxe",
  furniro: "/case-studies/furniro",
  "ecom-voice-ai": "/case-studies/chronos",
};

function CaseStudyCard({ study, onOpenPreview }) {
  const [imgIdx, setImgIdx] = useState(0);
  const hasMultiple = study.images.length > 1;
  const caseStudyHref = CASE_STUDY_ROUTES[study.id];

  const prevImg = (e) => {
    e.stopPropagation();
    setImgIdx((prev) => (prev === 0 ? study.images.length - 1 : prev - 1));
  };

  const nextImg = (e) => {
    e.stopPropagation();
    setImgIdx((prev) => (prev === study.images.length - 1 ? 0 : prev + 1));
  };

  return (
    <article className="cs-card">
      {/* Left Info Column */}
      <div className="cs-info">
        <div className="cs-kicker-row">
          <span className="cs-num">{study.num}</span>
          <span className="cs-kicker-dot" />
          <span className="cs-kicker-text">{study.kicker}</span>
        </div>

        <h2 className="cs-title">{study.title}</h2>
        <p className="cs-desc">{study.description}</p>

        <div className="cs-tags">
          {study.tags.map((t) => (
            <span key={t} className="cs-tag">
              {t}
            </span>
          ))}
        </div>

        <div className="cs-actions">
          {caseStudyHref ? (
            <Link href={caseStudyHref} className="cs-view-btn">
              <span>EXPLORE DEEP-DIVE CASE STUDY</span>
              <span className="cs-view-icon-box">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                  <line x1="7" y1="17" x2="17" y2="7" />
                  <polyline points="7 7 17 7 17 17" />
                </svg>
              </span>
            </Link>
          ) : study.embedUrl ? (
            <button
              type="button"
              onClick={() => onOpenPreview(study)}
              className="cs-view-btn"
            >
              <span>LAUNCH LIVE PREVIEW</span>
              <span className="cs-view-icon-box">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                  <line x1="7" y1="17" x2="17" y2="7" />
                  <polyline points="7 7 17 7 17 17" />
                </svg>
              </span>
            </button>
          ) : (
            <Link href="/#contact" className="cs-view-btn">
              <span>REQUEST SIMILAR BUILD</span>
              <span className="cs-view-icon-box">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                  <line x1="7" y1="17" x2="17" y2="7" />
                  <polyline points="7 7 17 7 17 17" />
                </svg>
              </span>
            </Link>
          )}
        </div>
      </div>

      {/* Right Full-Visible Image Frame */}
      <div className="cs-media-frame">
        <img
          src={study.images[imgIdx]}
          alt={`${study.title} screen ${imgIdx + 1}`}
          className="cs-media-img"
        />

        {hasMultiple && (
          <>
            <button
              type="button"
              className="cs-arrow cs-arrow-left"
              onClick={prevImg}
              aria-label="Previous screenshot"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="15 18 9 12 15 6" />
              </svg>
            </button>

            <button
              type="button"
              className="cs-arrow cs-arrow-right"
              onClick={nextImg}
              aria-label="Next screenshot"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="9 18 15 12 9 6" />
              </svg>
            </button>

            <div className="cs-dots">
              {study.images.map((_, idx) => (
                <button
                  key={idx}
                  type="button"
                  aria-label={`Screenshot ${idx + 1}`}
                  onClick={() => setImgIdx(idx)}
                  className={`cs-dot ${imgIdx === idx ? "active" : ""}`}
                />
              ))}
            </div>
          </>
        )}
      </div>
    </article>
  );
}

export default function CaseStudiesPage() {
  const [activeCategory, setActiveCategory] = useState("All Builds");
  const [previewStudy, setPreviewStudy] = useState(null);

  const filtered =
    activeCategory === "All Builds"
      ? CASE_STUDIES
      : CASE_STUDIES.filter((s) => s.category === activeCategory);

  return (
    <>
      <SvgSprites />
      <Navbar />

      <main className="cs-page">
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
                transition: all 0.2s ease;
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
                transition: all 0.22s ease;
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
              .cs-media-frame:hover .cs-arrow {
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
              .cs-media-frame:hover .cs-dots {
                opacity: 1;
              }
              .cs-dot {
                width: 7px;
                height: 7px;
                border-radius: 50%;
                border: none;
                padding: 0;
                background: rgba(255, 255, 255, 0.35);
                cursor: pointer;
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
              .cs-cta-box h3 {
                font-size: clamp(26px, 3.2vw, 36px);
                font-weight: 600;
                letter-spacing: -0.025em;
                color: #ffffff;
                margin: 0 0 14px 0;
              }
              .cs-cta-box h3 .serif-italic {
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

              /* Modal */
              .cs-modal-backdrop {
                position: fixed;
                inset: 0;
                z-index: 9999;
                background: rgba(0, 0, 0, 0.86);
                backdrop-filter: blur(10px);
                display: flex;
                align-items: center;
                justify-content: center;
                padding: 24px;
              }
              .cs-modal-box {
                width: 100%;
                max-width: 1120px;
                height: 82vh;
                background: #0c0c0e;
                border: 1px solid rgba(255, 255, 255, 0.14);
                border-radius: 20px;
                overflow: hidden;
                display: flex;
                flex-direction: column;
              }
              .cs-modal-top {
                padding: 14px 20px;
                border-bottom: 1px solid rgba(255, 255, 255, 0.08);
                display: flex;
                align-items: center;
                justify-content: space-between;
              }
              .cs-modal-iframe {
                flex: 1;
                width: 100%;
                border: none;
                background: #ffffff;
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
                .cs-cta-box h3 {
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

        {/* Hero-Style Spinning Orb Behind Top Header */}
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
        >
          <div className="glow-layer glow-1"></div>
          <div className="glow-layer glow-2"></div>
        </div>

        <div className="cs-container" style={{ position: "relative", zIndex: 2 }}>
          {/* Header */}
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

          {/* Category Filters */}
          <div className="cs-filters">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setActiveCategory(cat)}
                className={`cs-filter-btn ${activeCategory === cat ? "active" : ""}`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Case Study List */}
          <div className="cs-list">
            {filtered.map((study) => (
              <CaseStudyCard
                key={study.id}
                study={study}
                onOpenPreview={setPreviewStudy}
              />
            ))}
          </div>

          {/* Bottom Orb CTA */}
          <section className="cs-cta-box">
            <div className="cs-cta-inner">
              <h3>
                Want Builds Like These Under{" "}
                <span className="serif-italic">Your Agency Brand?</span>
              </h3>
              <p>
                Book a quick 30-minute partner intro with Faizan &amp; Talha. We&apos;ll share our flat  rate sheet and scope your first risk-free staging build.
              </p>
              <Link href="/book" className="cs-cta-btn">
                <span>Book a 30-Minute Partner Call</span>
                <span>→</span>
              </Link>
            </div>
            <div className="glow-box">
              <div className="glow-layer glow-1"></div>
              <div className="glow-layer glow-2"></div>
            </div>
          </section>
        </div>

        {/* Live Website Embed Modal */}
        {previewStudy && previewStudy.embedUrl && (
          <div
            className="cs-modal-backdrop"
            onClick={() => setPreviewStudy(null)}
          >
            <div
              className="cs-modal-box"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="cs-modal-top">
                <div style={{ fontSize: "14px", fontWeight: 600 }}>
                  {previewStudy.title} - Live Preview
                </div>
                <div style={{ display: "flex", alignItems: "center", gap: "14px" }}>
                  <a
                    href={previewStudy.embedUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{ fontSize: "12.5px", fontWeight: 600, color: "#ff4533", textDecoration: "none" }}
                  >
                    Open in new tab �, 
                  </a>
                  <button
                    type="button"
                    onClick={() => setPreviewStudy(null)}
                    style={{
                      background: "rgba(255,255,255,0.08)",
                      border: "none",
                      color: "#fff",
                      width: "28px",
                      height: "28px",
                      borderRadius: "8px",
                      cursor: "pointer",
                    }}
                    aria-label="Close preview"
                  >
                    ✕
                  </button>
                </div>
              </div>
              <iframe
                src={previewStudy.embedUrl}
                title={previewStudy.title}
                className="cs-modal-iframe"
                loading="lazy"
              />
            </div>
          </div>
        )}
      </main>

      <Footer />
      <ChatWidget />
    </>
  );
}
