"use client";

import { useState } from "react";
import Link from "next/link";

const PORTFOLIO_SLIDES = [
  {
    id: "dlux-1",
    count: "01",
    project: "Dlux Hand Car Wash",
    category: "Front End Development • 2025",
    image: "/images/dlux1.png",
  },
  {
    id: "faizanbanks",
    count: "02",
    project: "FaizanBanks — Trading Mentorship & Execution Archive",
    category: "Full-Stack Web Platform • 2026",
    image: "/images/faizanbanks.png",
  },
  {
    id: "almass-1",
    count: "03",
    project: "Almass — Guaranteed Rent Intake",
    category: "AI Qualification Funnel • 2026",
    image: "/images/almass1.png",
  },
  {
    id: "dejob-1",
    count: "04",
    project: "Dejob — German Talent & Career Platform",
    category: "SaaS Job Marketplace • 2025",
    image: "/images/dejob1.png",
  },
  {
    id: "revenue-1",
    count: "05",
    project: "Revenue Room — 24/7 Growth & Marketing Agency",
    category: "Agency Platform & Funnel • 2026",
    image: "/images/revenue1.png",
  },
  {
    id: "mindcare-1",
    count: "06",
    project: "MindCare — Personalized Therapy Platform",
    category: "Healthcare & Booking • 2025",
    image: "/images/mindcare1.png",
  },
  {
    id: "chronos-1",
    count: "07",
    project: "Chronos — Luxury Timepiece Inventory",
    category: "E-Commerce & Consignment • 2025",
    image: "/images/chronos1.png",
  },
  {
    id: "olympus-1",
    count: "08",
    project: "Olympus — Elite Performance & Strength Club",
    category: "Editorial Brand & Membership • 2025",
    image: "/images/olympus1.png",
  },
  {
    id: "luxe-1",
    count: "09",
    project: "Luxe Studio — Interior Architecture",
    category: "Luxury Portfolio • 2026",
    image: "/images/luxe1.png",
  },
  {
    id: "furniro-1",
    count: "10",
    project: "Furniro — Modern Furniture E-Commerce",
    category: "Figma to Tailwind CSS • 2025",
    image: "/images/furniro1.png",
  },
  {
    id: "surface-1",
    count: "11",
    project: "Surface One Auto Care — Detailing & Ceramic Coating",
    category: "Automotive Detailing Funnel • 2025",
    image: "/images/surface1.png",
  },
];

export default function PortfolioCaseStudies() {
  const [activeIndex, setActiveIndex] = useState(0);

  const handlePrev = () => {
    setActiveIndex((prev) =>
      prev === 0 ? PORTFOLIO_SLIDES.length - 1 : prev - 1
    );
  };

  const handleNext = () => {
    setActiveIndex((prev) =>
      prev === PORTFOLIO_SLIDES.length - 1 ? 0 : prev + 1
    );
  };

  const current = PORTFOLIO_SLIDES[activeIndex];

  return (
    <section id="projects" className="pcs-full-section">
      <style
        dangerouslySetInnerHTML={{
          __html: `
            .pcs-full-section {
              padding: 72px 0 64px;
              background: #000000;
              font-family: var(--font-main), 'Satoshi', sans-serif;
              position: relative;
              overflow: hidden;
            }
            .pcs-full-stage {
              position: relative;
              width: 100%;
              max-width: 1140px;
              margin: 0 auto;
              padding: 12px 24px;
            }
            /* One Consistent Big Hero Orb Spanning Left & Right Behind The Swiper Card Only */
            .pcs-big-orb {
              position: absolute;
              top: 275px;
              left: 50%;
              transform: translate(-50%, -50%);
              width: 1360px;
              height: 540px;
              pointer-events: none;
              z-index: 0;
            }
            .pcs-big-orb .glow-1 {
              width: 1160px !important;
              height: 450px !important;
              filter: blur(88px) !important;
              opacity: 0.62;
            }
            .pcs-big-orb .glow-2 {
              width: 940px !important;
              height: 360px !important;
              filter: blur(52px) !important;
              opacity: 0.54;
            }
            .pcs-big-orb .glow-1::before,
            .pcs-big-orb .glow-2::before {
              animation: none !important;
            }
            .pcs-swiper-viewport {
              position: relative;
              z-index: 2;
              width: 100%;
              height: 530px;
              border-radius: 22px;
              overflow: hidden;
              background: rgba(8, 8, 12, 0.46);
              backdrop-filter: blur(22px);
              -webkit-backdrop-filter: blur(22px);
              border: 1px solid rgba(255, 255, 255, 0.22);
              box-shadow:
                0 28px 68px rgba(0, 0, 0, 0.75),
                inset 0 1px 0 rgba(255, 255, 255, 0.22);
            }
            .pcs-swiper-track {
              display: flex;
              width: 100%;
              height: 100%;
              transition: transform 0.55s cubic-bezier(0.16, 1, 0.3, 1);
            }
            .pcs-slide {
              min-width: 100%;
              height: 100%;
              position: relative;
              display: flex;
              align-items: center;
              justify-content: center;
              padding: 18px 56px;
              background: transparent;
            }
            .pcs-slide-img {
              width: 100%;
              height: 100%;
              object-fit: contain;
              object-position: center;
              display: block;
              border-radius: 12px;
              filter: drop-shadow(0 16px 36px rgba(0, 0, 0, 0.85));
            }
            .pcs-slide-badge-bar {
              position: absolute;
              top: 14px;
              left: 16px;
              right: 16px;
              display: flex;
              align-items: center;
              justify-content: space-between;
              z-index: 3;
              pointer-events: none;
            }
            .pcs-slide-pill {
              display: inline-flex;
              align-items: center;
              gap: 8px;
              padding: 6px 13px;
              border-radius: 999px;
              background: rgba(10, 10, 12, 0.85);
              backdrop-filter: blur(12px);
              -webkit-backdrop-filter: blur(12px);
              border: 1px solid rgba(255, 255, 255, 0.16);
              font-family: monospace;
              font-size: 11px;
              font-weight: 600;
              letter-spacing: 0.05em;
              text-transform: uppercase;
              color: #ffffff;
            }
            .pcs-slide-count-num {
              color: #ff4533;
              font-weight: 700;
            }
            .pcs-slide-counter {
              padding: 5px 11px;
              border-radius: 999px;
              background: rgba(10, 10, 12, 0.85);
              backdrop-filter: blur(12px);
              -webkit-backdrop-filter: blur(12px);
              border: 1px solid rgba(255, 255, 255, 0.16);
              font-family: monospace;
              font-size: 11.5px;
              font-weight: 700;
              color: rgba(255, 255, 255, 0.9);
            }

            /* Swiper Arrows */
            .pcs-swiper-arrow {
              position: absolute;
              top: 50%;
              transform: translateY(-50%);
              z-index: 4;
              width: 42px;
              height: 42px;
              border-radius: 50%;
              background: rgba(12, 12, 14, 0.85);
              backdrop-filter: blur(14px);
              -webkit-backdrop-filter: blur(14px);
              border: 1px solid rgba(255, 255, 255, 0.24);
              color: #ffffff;
              display: flex;
              align-items: center;
              justify-content: center;
              cursor: pointer;
              transition: all 0.22s ease;
              box-shadow: 0 10px 28px rgba(0, 0, 0, 0.5);
            }
            .pcs-swiper-arrow:hover {
              background: #ff4533;
              border-color: #ff4533;
              transform: translateY(-50%) scale(1.06);
              box-shadow: 0 12px 32px rgba(255, 69, 51, 0.45);
            }
            .pcs-swiper-prev {
              left: 14px;
            }
            .pcs-swiper-next {
              right: 14px;
            }

            /* Pagination Dots */
            .pcs-swiper-dots {
              position: absolute;
              bottom: 14px;
              left: 50%;
              transform: translateX(-50%);
              z-index: 4;
              display: flex;
              align-items: center;
              gap: 8px;
              padding: 6px 12px;
              border-radius: 999px;
              background: rgba(10, 10, 12, 0.85);
              backdrop-filter: blur(12px);
              border: 1px solid rgba(255, 255, 255, 0.14);
            }
            .pcs-swiper-dot {
              width: 7px;
              height: 7px;
              border-radius: 999px;
              border: none;
              padding: 0;
              background: rgba(255, 255, 255, 0.35);
              cursor: pointer;
              transition: all 0.25s ease;
            }
            .pcs-swiper-dot.active {
              width: 22px;
              background: #ff4533;
            }

            /* Bottom Editorial Bar */
            .pcs-bottom-bar {
              position: relative;
              z-index: 10;
              margin-top: 22px;
              display: flex;
              align-items: center;
              justify-content: space-between;
              gap: 24px;
              padding: 20px 24px;
              background: #0b0b0d;
              border: 1px solid rgba(255, 255, 255, 0.08);
              border-radius: 18px;
            }
            .pcs-bottom-text {
              max-width: 580px;
            }
            .pcs-bottom-title {
              font-size: 18.5px;
              font-weight: 600;
              letter-spacing: -0.02em;
              color: #ffffff;
              margin: 0 0 6px 0;
            }
            .pcs-bottom-title .pcs-count-inline {
              font-family: monospace;
              color: #ff4533;
              margin-right: 8px;
            }
            .pcs-bottom-desc {
              font-size: 14px;
              line-height: 1.55;
              color: rgba(255, 255, 255, 0.62);
              margin: 0;
            }
            .pcs-view-all-btn {
              display: inline-flex;
              align-items: center;
              gap: 10px;
              padding: 12px 22px;
              border-radius: 12px;
              background: #ff4533;
              color: #ffffff;
              font-size: 13.5px;
              font-weight: 600;
              text-decoration: none;
              white-space: nowrap;
              flex-shrink: 0;
              box-shadow: 0 8px 24px rgba(255, 69, 51, 0.35);
              transition: background 0.2s ease, transform 0.2s ease, box-shadow 0.2s ease;
            }
            .pcs-view-all-btn:hover {
              background: #ff5b4a;
              transform: translateY(-2px);
              box-shadow: 0 12px 28px rgba(255, 69, 51, 0.48);
            }

            @media (max-width: 860px) {
              .pcs-swiper-viewport {
                height: 360px;
              }
              .pcs-bottom-bar {
                flex-direction: column;
                align-items: flex-start;
                padding: 18px 20px;
              }
              .pcs-view-all-btn {
                width: 100%;
                justify-content: center;
              }
            }
            @media (max-width: 640px) {
              .pcs-full-section {
                padding: 44px 0 36px;
              }
              .pcs-full-stage {
                padding: 0 16px;
              }
              .pcs-swiper-viewport {
                height: 230px;
                border-radius: 16px;
              }
              .pcs-slide {
                padding: 8px;
              }
              .pcs-swiper-arrow {
                width: 34px;
                height: 34px;
              }
              .pcs-swiper-prev {
                left: 8px;
              }
              .pcs-swiper-next {
                right: 8px;
              }
              .pcs-slide-badge-bar {
                top: 10px;
                left: 10px;
                right: 10px;
              }
              .pcs-slide-pill {
                font-size: 9.5px;
                padding: 4px 9px;
              }
              .pcs-slide-counter {
                font-size: 10px;
                padding: 4px 9px;
              }
              .pcs-bottom-bar {
                margin-top: 16px;
                padding: 16px;
                border-radius: 16px;
                gap: 14px;
              }
              .pcs-bottom-title {
                font-size: 16.5px;
              }
              .pcs-bottom-desc {
                font-size: 13px;
              }
            }
          `,
        }}
      />

      <div className="container" style={{ position: "relative", zIndex: 2 }}>
        <div className="section-header">
          <span className="badge">PORTFOLIO &amp; CASE STUDIES</span>
          <h2>
            Production Builds Crafted to{" "}
            <span className="serif">Convert &amp; Scale.</span>
          </h2>
          <p className="subtext">
            Swipe through our live client builds, custom booking dashboards, and high-speed frontends engineered by our team.
          </p>
        </div>
      </div>

      {/* Full-Visible Horizontal Swiper Stage */}
      <div className="pcs-full-stage" style={{ position: "relative", zIndex: 2 }}>
        {/* One Consistent Big Hero Orb Behind Card (Inside & Outside Left/Right) */}
        <div className="pcs-big-orb">
          <div className="glow-layer glow-1"></div>
          <div className="glow-layer glow-2"></div>
        </div>
        <div className="pcs-swiper-viewport">
          <div
            className="pcs-swiper-track"
            style={{ transform: `translateX(-${activeIndex * 100}%)` }}
          >
            {PORTFOLIO_SLIDES.map((slide) => (
              <div key={slide.id} className="pcs-slide">
                <img
                  src={slide.image}
                  alt={slide.project}
                  className="pcs-slide-img"
                />
              </div>
            ))}
          </div>

          {/* Top Counting Pill + Slide Counter */}
          <div className="pcs-slide-badge-bar">
            <div className="pcs-slide-pill">
              <span className="pcs-slide-count-num">{current.count}</span>
              <span>{current.project}</span>
            </div>
            <div className="pcs-slide-counter">
              {current.count} / {String(PORTFOLIO_SLIDES.length).padStart(2, "0")}
            </div>
          </div>

          {/* Left & Right Swiper Arrows */}
          <button
            type="button"
            onClick={handlePrev}
            className="pcs-swiper-arrow pcs-swiper-prev"
            aria-label="Previous project slide"
          >
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.3"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <polyline points="15 18 9 12 15 6" />
            </svg>
          </button>

          <button
            type="button"
            onClick={handleNext}
            className="pcs-swiper-arrow pcs-swiper-next"
            aria-label="Next project slide"
          >
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.3"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <polyline points="9 18 15 12 9 6" />
            </svg>
          </button>

          {/* Bottom Slide Dots */}
          <div className="pcs-swiper-dots">
            {PORTFOLIO_SLIDES.map((slide, idx) => (
              <button
                key={slide.id}
                type="button"
                aria-label={`Go to ${slide.count} ${slide.project}`}
                onClick={() => setActiveIndex(idx)}
                className={`pcs-swiper-dot ${activeIndex === idx ? "active" : ""}`}
              />
            ))}
          </div>
        </div>

        {/* Bottom Text + View All Case Studies Link */}
        <div className="pcs-bottom-bar">
          <div className="pcs-bottom-text">
            <h3 className="pcs-bottom-title">
              <span className="pcs-count-inline">{current.count}.</span>
              {current.project}
            </h3>
            <p className="pcs-bottom-desc">
              {current.category} - Built from scratch with integrated booking flows, conversion architecture, and clean responsive engineering.
            </p>
          </div>

          <div style={{ display: "flex", alignItems: "center", gap: "12px", flexWrap: "wrap" }}>
            <Link
              href={
                current.id === "dlux-1"
                  ? "/case-studies/dlux-car-wash"
                  : current.id === "faizanbanks"
                    ? "/case-studies/faizanbanks"
                    : current.id === "almass-1"
                      ? "/case-studies/guranted-rent"
                      : current.id === "dejob-1"
                        ? "/case-studies/dejob"
                        : current.id === "revenue-1"
                        ? "/case-studies/revenue-room"
                        : current.id === "mindcare-1"
                          ? "/case-studies/mind-care-counselling"
                          : current.id === "chronos-1"
                            ? "/case-studies/chronos"
                            : current.id === "olympus-1"
                              ? "/case-studies/olympus"
                              : current.id === "surface-1"
                                ? "/case-studies/surface-one-auto-care"
                                : current.id === "luxe-1"
                                  ? "/case-studies/luxe"
                                  : "/case-studies/furniro"
              }
              className="pcs-view-all-btn"
              style={{
                background: "#ff4533",
                color: "#ffffff",
                borderColor: "#ff4533",
              }}
            >
              <span>
                {current.id === "dlux-1"
                  ? "Read Dlux Case Study"
                  : current.id === "faizanbanks"
                    ? "Read FaizanBanks Case Study"
                    : current.id === "almass-1"
                      ? "Read Guaranteed Rent Case Study"
                      : current.id === "dejob-1"
                        ? "Read Dejob Case Study"
                        : current.id === "revenue-1"
                        ? "Read Revenue Room Case Study"
                        : current.id === "mindcare-1"
                          ? "Read MindCare Case Study"
                          : current.id === "chronos-1"
                            ? "Read Chronos Case Study"
                            : current.id === "olympus-1"
                              ? "Read Olympus Case Study"
                              : current.id === "surface-1"
                                ? "Read Surface One Case Study"
                                : current.id === "luxe-1"
                                  ? "Read Luxe Studio Case Study"
                                  : "Read Furniro Case Study"}
              </span>
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.4"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <line x1="5" y1="12" x2="19" y2="12" />
                    <polyline points="12 5 19 12 12 19" />
                  </svg>
                </Link>

            <Link href="/case-studies" className="pcs-view-all-btn">
              <span>View All Case Studies</span>
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.4"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <line x1="5" y1="12" x2="19" y2="12" />
                <polyline points="12 5 19 12 12 19" />
              </svg>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
