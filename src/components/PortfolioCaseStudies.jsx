"use client";

import { useState, useEffect, useCallback, useRef } from "react";
import Link from "next/link";

const PORTFOLIO_SLIDES = [
  {
    id: "dlux-1",
    count: "01",
    project: "Dlux Hand Car Wash",
    category: "Frontend Development • 2025",
    description:
      "Built from scratch with online booking, interactive detailing menus, and fast mobile load times.",
    image: "/images/dlux1.png",
    href: "/case-studies/dlux-car-wash",
    cta: "Read Dlux Case Study",
  },
  {
    id: "faizanbanks",
    count: "02",
    project: "FaizanBanks - Trading Mentorship & Execution Archive",
    category: "Web Application • 2026",
    description:
      "Mentorship platform searchable trade archives, and direct enrollment.",
    image: "/images/faizanbanks.png",
    href: "/case-studies/faizan-banks",
    cta: "Read FaizanBanks Case Study",
  },
  {
    id: "guaranteed-rent-1",
    count: "03",
    project: "PropertyLead AI - Landlord Intake",
    category: "AI Qualification Funnel • 2026",
    description:
      "Automated AI intake flow that qualifies landlords, collects property details, and books valuation calls.",
    image: "/images/property-lead-ai-1.png",
    href: "/case-studies/guaranteed-rent",
    cta: "Read PropertyLead AI Case Study",
  },
  {
    id: "job-venture-1",
    count: "04",
    project: "Job-Venture - Full-Stack Job Marketplace",
    category: "Next.js + Supabase • 2025",
    description:
      "Two-sided job board with real-time filtering, employer dashboards, and applicant tracking.",
    image: "/images/job-venture-1.png",
    href: "/case-studies/job-venture",
    cta: "Read Job-Venture Case Study",
  },
  {
    id: "revenue-1",
    count: "05",
    project: "Revenue Room - 24/7 Growth & Marketing Agency",
    category: "Agency Platform & Funnel • 2026",
    description:
      "High-speed agency site with clear service breakdowns, case study pages, and lead capture flows.",
    image: "/images/revenue1.png",
    href: "/case-studies/revenue-room",
    cta: "Read Revenue Room Case Study",
  },
  {
    id: "mindcare-1",
    count: "06",
    project: "MindCare - Personalized Therapy Platform",
    category: "Healthcare & Booking • 2025",
    description:
      "Accessible therapy website with clear service pages, client intake forms, and direct session scheduling.",
    image: "/images/mindcare1.png",
    href: "/case-studies/mind-care-counselling",
    cta: "Read MindCare Case Study",
  },
  {
    id: "chronos-1",
    count: "07",
    project: "Chronos - Luxury Timepiece Inventory",
    category: "E-Commerce • 2025",
    description:
      "Custom watch storefront with filterable stock, direct and fast high-res galleries.",
    image: "/images/chronos1.png",
    href: "/case-studies/chronos",
    cta: "Explore Chronos",
  },
  {
    id: "olympus-1",
    count: "08",
    project: "Olympus - Elite Performance & Strength Club",
    category: "Editorial Brand & Membership • 2025",
    description:
      "Editorial fitness site built around training programs, facility showcases, and direct membership signups.",
    image: "/images/olympus1.png",
    href: "/case-studies/olympus",
    cta: "Explore Olympus",
  },
  {
    id: "luxe-1",
    count: "09",
    project: "Luxe Studio - Interior Architecture",
    category: "Luxury Portfolio • 2026",
    description:
      "Minimalist architecture portfolio tuned for fast high-resolution photography, project breakdowns, and consultation requests.",
    image: "/images/luxe1.png",
    href: "/case-studies/luxe",
    cta: "Explore Luxe Studio",
  },
  {
    id: "furniro-1",
    count: "10",
    project: "Furniro - Modern Furniture E-Commerce",
    category: "Figma to Tailwind CSS • 2025",
    description:
      "Pixel-accurate Figma-to-Tailwind storefront with product filtering, cart logic, and responsive mobile checkout.",
    image: "/images/furniro1.png",
    href: "/case-studies/furniro",
    cta: "Explore Furniro",
  },
  {
    id: "surface-1",
    count: "11",
    project: "Surface One Auto Care - Detailing & Ceramic Coating",
    category: "Automotive Detailing Funnel • 2025",
    description:
      "Conversion-focused detailing funnel with ceramic coating packages, service tiers, and instant quote requests.",
    image: "/images/surface1.png",
    href: "/case-studies/surface-one-auto-care",
    cta: "Read Surface One Case Study",
  },
];

function getCircularOffset(index, activeIndex, total) {
  let diff = index - activeIndex;
  if (diff > total / 2) diff -= total;
  if (diff < -total / 2) diff += total;
  return diff;
}

export default function PortfolioCaseStudies() {
  const [activeIndex, setActiveIndex] = useState(0);
  const touchStartX = useRef(null);
  const total = PORTFOLIO_SLIDES.length;

  const handlePrev = useCallback(() => {
    setActiveIndex((prev) => (prev === 0 ? total - 1 : prev - 1));
  }, [total]);

  const handleNext = useCallback(() => {
    setActiveIndex((prev) => (prev === total - 1 ? 0 : prev + 1));
  }, [total]);

  const handleTouchStart = (e) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e) => {
    if (touchStartX.current === null) return;
    const diff = e.changedTouches[0].clientX - touchStartX.current;
    if (Math.abs(diff) > 36) {
      if (diff > 0) handlePrev();
      else handleNext();
    }
    touchStartX.current = null;
  };

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === "ArrowLeft") handlePrev();
      if (e.key === "ArrowRight") handleNext();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [handlePrev, handleNext]);

  const current = PORTFOLIO_SLIDES[activeIndex];

  const getStackStyle = (offset) => {
    const abs = Math.abs(offset);

    if (abs === 0) {
      return {
        transform: "translate3d(0%, 0px, 0px) rotate(0deg) scale(1)",
        opacity: 1,
        filter: "brightness(1)",
        zIndex: 20,
        pointerEvents: "auto",
      };
    }

    if (abs === 1) {
      const dir = offset > 0 ? 1 : -1;
      return {
        transform: `translate3d(${dir * 16}%, 8px, -60px) rotate(${dir * 4.5}deg) scale(0.92)`,
        opacity: 0.92,
        filter: "brightness(0.68)",
        zIndex: 12,
        pointerEvents: "auto",
      };
    }

    if (abs === 2) {
      const dir = offset > 0 ? 1 : -1;
      return {
        transform: `translate3d(${dir * 26}%, 16px, -120px) rotate(${dir * 8}deg) scale(0.84)`,
        opacity: 0.45,
        filter: "brightness(0.45)",
        zIndex: 6,
        pointerEvents: "auto",
      };
    }

    const dir = offset > 0 ? 1 : -1;
    return {
      transform: `translate3d(${dir * 32}%, 22px, -180px) rotate(${dir * 10}deg) scale(0.76)`,
      opacity: 0,
      filter: "brightness(0.35)",
      zIndex: 1,
      pointerEvents: "none",
    };
  };

  return (
    <section id="projects" className="pcs-stack-section">
      <style
        dangerouslySetInnerHTML={{
          __html: `
            .pcs-stack-section {
              padding: 48px 0 48px;
              background: #000000;
              font-family: var(--font-main), 'Satoshi', sans-serif;
              position: relative;
              overflow: hidden;
            }
            .pcs-stack-section .section-header {
              margin-bottom: 24px !important;
              gap: 10px !important;
            }
            .pcs-stack-container {
              position: relative;
              width: 100%;
              max-width: 1140px;
              margin: 0 auto;
              padding: 0 24px;
            }

            /* Subtle Hero Conic Orb Behind Stack */
            .pcs-big-orb {
              position: absolute;
              top: 215px;
              left: 50%;
              transform: translate(-50%, -50%);
              width: 1020px;
              height: 380px;
              pointer-events: none;
              z-index: 0;
            }
            .pcs-big-orb .glow-1 {
              width: 740px !important;
              height: 340px !important;
              filter: blur(92px) !important;
              opacity: 0.36;
            }
            .pcs-big-orb .glow-2 {
              width: 560px !important;
              height: 260px !important;
              filter: blur(56px) !important;
              opacity: 0.32;
            }

            /* Stacking Slider Stage */
            .pcs-stack-stage {
              position: relative;
              z-index: 2;
              width: 100%;
              height: 430px;
              display: flex;
              align-items: center;
              justify-content: center;
              perspective: 1400px;
              touch-action: pan-y;
            }

            /* Individual Stacked Card */
            .pcs-stack-card {
              position: absolute;
              width: min(720px, 74vw);
              aspect-ratio: 16 / 9.4;
              border-radius: 16px;
              overflow: hidden;
              background: #08090c;
              padding: 8px;
              border: 1px solid rgba(255, 255, 255, 0.14);
              box-shadow:
                0 26px 64px rgba(0, 0, 0, 0.78),
                0 0 0 1px rgba(255, 255, 255, 0.05);
              cursor: pointer;
              transform-origin: center center;
              backface-visibility: hidden;
              -webkit-backface-visibility: hidden;
              will-change: transform, opacity, filter;
              transition:
                transform 0.6s cubic-bezier(0.22, 1, 0.36, 1),
                opacity 0.48s cubic-bezier(0.22, 1, 0.36, 1),
                filter 0.48s ease,
                box-shadow 0.4s ease,
                border-color 0.3s ease;
              user-select: none;
              display: flex;
              align-items: center;
              justify-content: center;
            }
            .pcs-stack-card.is-active {
              cursor: default;
              border-color: rgba(255, 255, 255, 0.24);
              box-shadow:
                0 32px 80px rgba(0, 0, 0, 0.88),
                inset 0 1px 0 rgba(255, 255, 255, 0.22);
            }
            .pcs-stack-img {
              width: 100%;
              height: 100%;
              object-fit: contain;
              object-position: center;
              border-radius: 10px;
              display: block;
            }

            /* Floating Edge Arrow Buttons (Matching Reference Video) */
            .pcs-float-arrows {
              position: absolute;
              width: min(766px, 80vw);
              left: 50%;
              top: 50%;
              transform: translate(-50%, -50%);
              display: flex;
              align-items: center;
              justify-content: space-between;
              pointer-events: none;
              z-index: 30;
            }
            .pcs-float-arrow {
              pointer-events: auto;
              width: 44px;
              height: 44px;
              border-radius: 50%;
              background: #ffffff;
              color: #0b0b0e;
              border: 1px solid rgba(255, 255, 255, 0.9);
              display: inline-flex;
              align-items: center;
              justify-content: center;
              cursor: pointer;
              box-shadow: 0 10px 28px rgba(0, 0, 0, 0.55);
              transition: transform 0.22s cubic-bezier(0.22, 1, 0.36, 1), background 0.2s ease, color 0.2s ease, border-color 0.2s ease;
            }
            .pcs-float-arrow:hover {
              background: #ff4533;
              border-color: #ff4533;
              color: #ffffff;
              transform: scale(1.08);
            }
            .pcs-float-arrow:active {
              transform: scale(0.95);
            }

            /* Minimal Pagination Dots Below Stack */
            .pcs-dots-row {
              position: relative;
              z-index: 10;
              display: flex;
              align-items: center;
              justify-content: center;
              gap: 8px;
              margin-top: 6px;
            }
            .pcs-dot-btn {
              width: 7px;
              height: 7px;
              border-radius: 999px;
              border: none;
              padding: 0;
              background: rgba(255, 255, 255, 0.26);
              cursor: pointer;
              transition: width 0.28s cubic-bezier(0.22, 1, 0.36, 1), background 0.25s ease;
            }
            .pcs-dot-btn:hover {
              background: rgba(255, 255, 255, 0.6);
            }
            .pcs-dot-btn.active {
              width: 22px;
              background: #ffffff;
            }

            /* Bottom Editorial Bar */
            .pcs-bottom-bar {
              position: relative;
              z-index: 10;
              margin-top: 18px;
              display: flex;
              align-items: center;
              justify-content: space-between;
              gap: 20px;
              padding: 15px 20px;
              background: rgba(11, 11, 14, 0.88);
              backdrop-filter: blur(14px);
              border: 1px solid rgba(255, 255, 255, 0.09);
              border-radius: 12px;
            }
            .pcs-bottom-text {
              max-width: 580px;
            }
            .pcs-bottom-title {
              font-size: 17.5px;
              font-weight: 600;
              letter-spacing: -0.02em;
              color: #ffffff;
              margin: 0 0 5px 0;
            }
            .pcs-bottom-title .pcs-count-inline {
              font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
              color: #ff4533;
              margin-right: 8px;
            }
            .pcs-bottom-desc {
              font-size: 13.5px;
              line-height: 1.5;
              color: rgba(255, 255, 255, 0.6);
              margin: 0;
            }
            .pcs-bottom-actions {
              display: flex;
              align-items: center;
              gap: 10px;
              flex-wrap: wrap;
              flex-shrink: 0;
            }
            .pcs-btn-primary {
              display: inline-flex;
              align-items: center;
              gap: 8px;
              padding: 10px 18px;
              border-radius: 6px;
              background: #ff4533;
              color: #ffffff;
              font-size: 13.5px;
              font-weight: 600;
              text-decoration: none;
              white-space: nowrap;
              transition: background 0.2s ease, transform 0.2s ease;
            }
            .pcs-btn-primary:hover {
              background: #ff5b4a;
              transform: translateY(-1px);
            }
            .pcs-btn-secondary {
              display: inline-flex;
              align-items: center;
              gap: 8px;
              padding: 10px 18px;
              border-radius: 6px;
              background: rgba(255, 255, 255, 0.04);
              border: 1px solid rgba(255, 255, 255, 0.14);
              color: #ffffff;
              font-size: 13.5px;
              font-weight: 500;
              text-decoration: none;
              white-space: nowrap;
              transition: background 0.2s ease, border-color 0.2s ease, transform 0.2s ease;
            }
            .pcs-btn-secondary:hover {
              background: rgba(255, 255, 255, 0.09);
              border-color: rgba(255, 255, 255, 0.26);
              transform: translateY(-1px);
            }

            /* Dedicated Mobile Showcase (Hidden on Desktop/Tablet) */
            .pcs-mobile-only {
              display: none;
            }

            /* Tablet */
            @media (max-width: 900px) {
              .pcs-stack-stage {
                height: 365px;
              }
              .pcs-stack-card {
                width: min(560px, 78vw);
              }
              .pcs-float-arrows {
                width: min(604px, 85vw);
              }
              .pcs-bottom-bar {
                flex-direction: column;
                align-items: flex-start;
              }
              .pcs-bottom-actions {
                width: 100%;
              }
            }

            /* Mobile: Clean Unified App-Grade Swipe Showcase */
            @media (max-width: 640px) {
              .pcs-stack-section {
                padding: 36px 0 40px;
              }
              .pcs-stack-container {
                padding: 0 16px;
              }
              .pcs-desktop-only {
                display: none !important;
              }
              .pcs-mobile-only {
                display: block;
                position: relative;
                z-index: 2;
              }
              .pcs-big-orb {
                top: 150px;
                width: 440px;
                height: 240px;
              }
              .pcs-big-orb .glow-1 {
                width: 340px !important;
                height: 200px !important;
                filter: blur(72px) !important;
                opacity: 0.34;
              }
              .pcs-big-orb .glow-2 {
                width: 260px !important;
                height: 160px !important;
                filter: blur(44px) !important;
                opacity: 0.28;
              }
              .pcs-mob-card {
                background: rgba(12, 13, 17, 0.92);
                backdrop-filter: blur(16px);
                -webkit-backdrop-filter: blur(16px);
                border: 1px solid rgba(255, 255, 255, 0.11);
                border-radius: 16px;
                overflow: hidden;
                box-shadow: 0 20px 50px rgba(0, 0, 0, 0.72), inset 0 1px 0 rgba(255, 255, 255, 0.1);
              }
              .pcs-mob-viewport {
                width: 100%;
                overflow: hidden;
                background: #07080a;
                border-bottom: 1px solid rgba(255, 255, 255, 0.07);
                touch-action: pan-y;
              }
              .pcs-mob-track {
                display: flex;
                transition: transform 0.48s cubic-bezier(0.22, 1, 0.36, 1);
                will-change: transform;
              }
              .pcs-mob-slide {
                min-width: 100%;
                aspect-ratio: 16 / 10.5;
                padding: 10px;
                display: flex;
                align-items: center;
                justify-content: center;
              }
              .pcs-mob-img {
                width: 100%;
                height: 100%;
                object-fit: contain;
                object-position: center;
                border-radius: 8px;
                display: block;
              }
              .pcs-mob-body {
                padding: 16px 16px 18px;
                display: flex;
                flex-direction: column;
                gap: 12px;
              }
              .pcs-mob-meta-row {
                display: flex;
                align-items: center;
                justify-content: space-between;
                gap: 10px;
              }
              .pcs-mob-cat {
                font-size: 11px;
                font-weight: 600;
                letter-spacing: 0.04em;
                text-transform: uppercase;
                color: rgba(255, 255, 255, 0.5);
                white-space: nowrap;
                overflow: hidden;
                text-overflow: ellipsis;
              }
              .pcs-mob-counter {
                font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
                font-size: 11px;
                font-weight: 700;
                color: #ff4533;
                background: rgba(255, 69, 51, 0.1);
                border: 1px solid rgba(255, 69, 51, 0.25);
                padding: 3px 8px;
                border-radius: 999px;
                flex-shrink: 0;
              }
              .pcs-mob-title {
                font-size: 16.5px;
                font-weight: 600;
                letter-spacing: -0.02em;
                line-height: 1.3;
                color: #ffffff;
                margin: 0;
              }
              .pcs-mob-nav-row {
                display: flex;
                align-items: center;
                gap: 10px;
              }
              .pcs-mob-progress-track {
                flex: 1;
                height: 3px;
                border-radius: 999px;
                background: rgba(255, 255, 255, 0.12);
                overflow: hidden;
              }
              .pcs-mob-progress-fill {
                height: 100%;
                border-radius: 999px;
                background: #ff4533;
                transition: width 0.35s cubic-bezier(0.22, 1, 0.36, 1);
              }
              .pcs-mob-arrows {
                display: inline-flex;
                align-items: center;
                gap: 6px;
                flex-shrink: 0;
              }
              .pcs-mob-arrow-btn {
                width: 34px;
                height: 34px;
                border-radius: 8px;
                background: rgba(255, 255, 255, 0.05);
                border: 1px solid rgba(255, 255, 255, 0.12);
                color: #ffffff;
                display: inline-flex;
                align-items: center;
                justify-content: center;
                cursor: pointer;
                transition: background 0.18s ease, border-color 0.18s ease;
              }
              .pcs-mob-arrow-btn:active {
                background: #ff4533;
                border-color: #ff4533;
              }
              .pcs-mob-actions {
                display: flex;
                flex-direction: column;
                align-items: center;
                gap: 10px;
                padding-top: 2px;
              }
              .pcs-mob-cta {
                width: 100%;
                display: inline-flex;
                align-items: center;
                justify-content: center;
                gap: 8px;
                padding: 11px 16px;
                border-radius: 7px;
                background: #ff4533;
                color: #ffffff;
                font-size: 13.5px;
                font-weight: 600;
                text-decoration: none;
              }
              .pcs-mob-all-link {
                display: inline-flex;
                align-items: center;
                gap: 5px;
                font-size: 12.5px;
                font-weight: 500;
                color: rgba(255, 255, 255, 0.65);
                text-decoration: none;
                padding: 2px 0;
              }
              .pcs-mob-all-link span {
                border-bottom: 1px solid rgba(255, 255, 255, 0.25);
                padding-bottom: 1px;
              }
            }
          `,
        }}
      />

      <div className="container" style={{ position: "relative", zIndex: 2 }}>
        <div className="section-header">
          <span className="badge">PORTFOLIO &amp; CASE STUDIES</span>
          <h2>
            Client &amp; Internal Builds.{" "}
            <span className="serif">Zero Templates.</span>
          </h2>
          <p className="subtext">
            Live websites, custom dashboards, and fast frontends built for clients and agency partners.
          </p>
        </div>
      </div>

      {/* Stacking Slider Stage */}
      <div className="pcs-stack-container" style={{ position: "relative", zIndex: 2 }}>
        <div className="pcs-big-orb" aria-hidden="true">
          <div className="glow-layer glow-1" />
          <div className="glow-layer glow-2" />
        </div>

        {/* DESKTOP & TABLET: Tilted 3D Stacking Slider */}
        <div className="pcs-desktop-only">
          <div
            className="pcs-stack-stage"
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
          >
            {PORTFOLIO_SLIDES.map((slide, idx) => {
              const offset = getCircularOffset(idx, activeIndex, total);
              const isActive = offset === 0;
              return (
                <div
                  key={slide.id}
                  className={`pcs-stack-card ${isActive ? "is-active" : ""}`}
                  style={getStackStyle(offset)}
                  onClick={() => {
                    if (!isActive) setActiveIndex(idx);
                  }}
                  role="button"
                  tabIndex={isActive ? 0 : -1}
                  aria-label={`${slide.count} ${slide.project}`}
                >
                  <img
                    src={slide.image}
                    alt={slide.project}
                    className="pcs-stack-img"
                    draggable={false}
                  />
                </div>
              );
            })}

            {/* Floating Left & Right Circular Arrows */}
            <div className="pcs-float-arrows">
              <button
                type="button"
                onClick={handlePrev}
                className="pcs-float-arrow"
                aria-label="Previous project"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                  <polyline points="15 18 9 12 15 6" />
                </svg>
              </button>

              <button
                type="button"
                onClick={handleNext}
                className="pcs-float-arrow"
                aria-label="Next project"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                  <polyline points="9 18 15 12 9 6" />
                </svg>
              </button>
            </div>
          </div>

          {/* Minimal Dot Indicator */}
          <div className="pcs-dots-row">
            {PORTFOLIO_SLIDES.map((slide, idx) => (
              <button
                key={slide.id}
                type="button"
                aria-label={`Go to ${slide.count} ${slide.project}`}
                onClick={() => setActiveIndex(idx)}
                className={`pcs-dot-btn ${activeIndex === idx ? "active" : ""}`}
              />
            ))}
          </div>

          {/* Bottom Editorial Bar */}
          <div className="pcs-bottom-bar">
            <div className="pcs-bottom-text">
              <h3 className="pcs-bottom-title">
                <span className="pcs-count-inline">{current.count}.</span>
                {current.project}
              </h3>
              <p className="pcs-bottom-desc">
                {current.category} - {current.description}
              </p>
            </div>

            <div className="pcs-bottom-actions">
              <Link href={current.href} className="pcs-btn-primary">
                <span>{current.cta}</span>
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                  <line x1="5" y1="12" x2="19" y2="12" />
                  <polyline points="12 5 19 12 12 19" />
                </svg>
              </Link>

              <Link href="/case-studies" className="pcs-btn-secondary">
                <span>View All Case Studies</span>
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                  <line x1="5" y1="12" x2="19" y2="12" />
                  <polyline points="12 5 19 12 12 19" />
                </svg>
              </Link>
            </div>
          </div>
        </div>

        {/* MOBILE: Clean Unified Swipe Showcase Card */}
        <div className="pcs-mobile-only">
          <div className="pcs-mob-card">
            <div
              className="pcs-mob-viewport"
              onTouchStart={handleTouchStart}
              onTouchEnd={handleTouchEnd}
            >
              <div
                className="pcs-mob-track"
                style={{ transform: `translate3d(-${activeIndex * 100}%, 0, 0)` }}
              >
                {PORTFOLIO_SLIDES.map((slide) => (
                  <div key={`mob-${slide.id}`} className="pcs-mob-slide">
                    <img
                      src={slide.image}
                      alt={slide.project}
                      className="pcs-mob-img"
                      draggable={false}
                    />
                  </div>
                ))}
              </div>
            </div>

            <div className="pcs-mob-body">
              <div className="pcs-mob-meta-row">
                <span className="pcs-mob-cat">{current.category}</span>
                <span className="pcs-mob-counter">
                  {current.count} / {String(total).padStart(2, "0")}
                </span>
              </div>

              <h3 className="pcs-mob-title">{current.project}</h3>

              <div className="pcs-mob-nav-row">
                <div className="pcs-mob-progress-track">
                  <div
                    className="pcs-mob-progress-fill"
                    style={{ width: `${((activeIndex + 1) / total) * 100}%` }}
                  />
                </div>
                <div className="pcs-mob-arrows">
                  <button
                    type="button"
                    onClick={handlePrev}
                    className="pcs-mob-arrow-btn"
                    aria-label="Previous project"
                  >
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round">
                      <polyline points="15 18 9 12 15 6" />
                    </svg>
                  </button>
                  <button
                    type="button"
                    onClick={handleNext}
                    className="pcs-mob-arrow-btn"
                    aria-label="Next project"
                  >
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round">
                      <polyline points="9 18 15 12 9 6" />
                    </svg>
                  </button>
                </div>
              </div>

              <div className="pcs-mob-actions">
                <Link href={current.href} className="pcs-mob-cta">
                  <span>{current.cta}</span>
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                    <line x1="5" y1="12" x2="19" y2="12" />
                    <polyline points="12 5 19 12 12 19" />
                  </svg>
                </Link>
                <Link href="/case-studies" className="pcs-mob-all-link">
                  <span>View all {total} case studies</span>
                  <span>→</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
