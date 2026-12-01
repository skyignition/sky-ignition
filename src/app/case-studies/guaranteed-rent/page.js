"use client";

import { useState } from "react";
import Link from "next/link";
import MoreCaseStudies from "@/components/MoreCaseStudies";
import { SvgSprites, Navbar, Footer, ChatWidget } from "@/components";

export default function GuaranteedRentCaseStudyPage() {
  const [videoSrc, setVideoSrc] = useState("/videos/guranted-rent.mp4");
  const [videoError, setVideoError] = useState(false);
  const [activeGalleryIdx, setActiveGalleryIdx] = useState(0);

  const galleryImages = [
    {
      src: "/images/almass1.png",
      title: "PropertyLead AI - Live Rent & Qualification Funnel",
      caption:
        "Captures landlord/tenant requirements, compares against live database inventory, and returns instant rent estimates.",
    },
    {
      src: "/images/almass2.png",
      title: "Automated Pipeline & Match Engine",
      caption:
        "Routes incoming leads into the automated pipeline, triggering instant match emails or continuous background scans.",
    },
    {
      src: "/images/almass3.png",
      title: "Audited Payouts & Real-Time Property Matching",
      caption:
        "Showcases verified landlord payouts alongside automated property requirement matching.",
    },
  ];

  const handlePrevGallery = () => {
    setActiveGalleryIdx((prev) =>
      prev === 0 ? galleryImages.length - 1 : prev - 1
    );
  };

  const handleNextGallery = () => {
    setActiveGalleryIdx((prev) =>
      prev === galleryImages.length - 1 ? 0 : prev + 1
    );
  };

  return (
    <>
      <SvgSprites />
      <Navbar />

      <main className="gr-page">
        <style
          dangerouslySetInnerHTML={{
            __html: `
              .gr-page {
                background: #0a0908;
                color: #ffffff;
                font-family: var(--font-main), 'Satoshi', sans-serif;
                min-height: 100vh;
                padding-top: 130px;
                padding-bottom: 90px;
                overflow-x: hidden;
              }
              .gr-container {
                max-width: 1220px;
                margin: 0 auto;
                padding: 0 24px;
              }

              /* Gradient Heading Utility */
              .gr-grad-heading {
                background: linear-gradient(135deg, #ffffff 35%, #ad9066 100%);
                -webkit-background-clip: text;
                -webkit-text-fill-color: transparent;
                background-clip: text;
              }

              /* Breadcrumb & Navigation */
              .gr-back-nav {
                display: inline-flex;
                align-items: center;
                gap: 9px;
                color: rgba(255, 255, 255, 0.6);
                text-decoration: none;
                font-size: 13.5px;
                font-weight: 500;
                margin-bottom: 28px;
                transition: color 0.2s ease;
              }
              .gr-back-nav:hover {
                color: #ad9066;
              }
              .gr-back-nav svg {
                transition: transform 0.2s ease;
              }
              .gr-back-nav:hover svg {
                transform: translateX(-3px);
              }

              /* SECTION 1: TOP HERO VIDEO FRAME */
              .gr-hero-frame {
                border-radius: 24px;
                background: #0a0908;
                border: 1px solid rgba(173, 144, 102, 0.24);
                overflow: hidden;
                box-shadow: 0 28px 70px rgba(0, 0, 0, 0.75), 0 0 50px rgba(173, 144, 102, 0.1);
                margin-bottom: 72px;
              }
              .gr-hero-video-box {
                position: relative;
                background: #000000;
                display: flex;
                align-items: center;
                justify-content: center;
                overflow: hidden;
                width: 100%;
                aspect-ratio: 16 / 9;
              }
              .gr-hero-video-box img,
              .gr-hero-video-box video {
                width: 100%;
                height: 100%;
                object-fit: cover;
                display: block;
              }

              /* SECTION 2: WITHOUT THIS SYSTEM VS WITH THIS SYSTEM */
              .gr-compare-section {
                padding: 48px 0 72px;
                border-bottom: 1px solid rgba(255, 255, 255, 0.08);
                text-align: left;
              }
              .gr-sec-kicker {
                font-family: monospace;
                font-size: 11.5px;
                font-weight: 700;
                letter-spacing: 0.12em;
                color: #ad9066;
                text-transform: uppercase;
                margin-bottom: 10px;
                display: block;
              }
              .gr-sec-title {
                font-size: clamp(30px, 3.6vw, 46px);
                font-weight: 800;
                letter-spacing: -0.025em;
                line-height: 1.12;
                margin: 0 0 14px 0;
              }
              .gr-sec-sub {
                font-size: 15.5px;
                line-height: 1.65;
                color: #9ca3af;
                max-width: 720px;
                margin: 0 0 40px 0;
              }

              .gr-compare-grid {
                display: grid;
                grid-template-columns: 1fr 1fr;
                gap: 28px;
              }
              .gr-compare-card {
                background: #100e0c;
                border: 1px solid rgba(255, 255, 255, 0.09);
                border-radius: 20px;
                padding: 32px;
                display: flex;
                flex-direction: column;
                gap: 20px;
              }
              .gr-compare-card.with-system {
                background: radial-gradient(500px 260px at 0% 0%, rgba(173, 144, 102, 0.12) 0%, transparent 70%), #100e0c;
                border-color: rgba(173, 144, 102, 0.32);
              }
              .gr-col-kicker {
                display: flex;
                align-items: center;
                gap: 8px;
                font-size: 12px;
                font-weight: 700;
                letter-spacing: 0.12em;
                text-transform: uppercase;
              }
              .gr-col-kicker::before {
                content: "";
                display: inline-block;
                width: 18px;
                height: 2px;
              }
              .gr-col-kicker.muted {
                color: #9ca3af;
              }
              .gr-col-kicker.muted::before {
                background: #9ca3af;
              }
              .gr-col-kicker.gold {
                color: #ad9066;
              }
              .gr-col-kicker.gold::before {
                background: #ad9066;
              }
              .gr-card-title {
                font-size: clamp(22px, 2.4vw, 30px);
                font-weight: 800;
                letter-spacing: -0.02em;
                line-height: 1.18;
                margin: 0;
              }
              .gr-list {
                list-style: none;
                padding: 0;
                margin: 0;
                display: flex;
                flex-direction: column;
                gap: 14px;
              }
              .gr-list li {
                font-size: 14.5px;
                line-height: 1.65;
                color: #9ca3af;
                padding-left: 22px;
                position: relative;
              }
              .gr-list.without li::before {
                content: "✕";
                position: absolute;
                left: 0;
                color: rgba(255, 255, 255, 0.4);
                font-size: 12px;
                top: 2px;
              }
              .gr-list.with li::before {
                content: "✓";
                position: absolute;
                left: 0;
                color: #ad9066;
                font-weight: 800;
              }
              .gr-list li strong {
                color: #ffffff;
              }

              /* SECTION 3: BRAND DESIGN SYSTEM SPEC */
              .gr-spec-section {
                padding: 80px 0;
                border-bottom: 1px solid rgba(255, 255, 255, 0.08);
              }
              .gr-spec-container {
                background: #0f0d0b;
                border: 1px solid rgba(255, 255, 255, 0.12);
                border-radius: 24px;
                padding: 40px;
                box-shadow: 0 20px 50px rgba(0, 0, 0, 0.5);
              }
              .gr-spec-topbar {
                display: flex;
                align-items: flex-end;
                justify-content: space-between;
                margin-bottom: 36px;
                border-bottom: 1px solid rgba(255, 255, 255, 0.08);
                padding-bottom: 20px;
              }
              .gr-spec-heading-box {
                text-align: left;
              }
              .gr-spec-kicker {
                font-family: monospace;
                font-size: 11.5px;
                font-weight: 700;
                letter-spacing: 0.1em;
                color: #ad9066;
                margin-bottom: 6px;
                display: block;
              }
              .gr-spec-title {
                font-size: clamp(24px, 2.8vw, 36px);
                font-weight: 800;
                letter-spacing: -0.02em;
                margin: 0;
              }
              .gr-spec-type {
                font-family: monospace;
                font-size: 11.5px;
                font-weight: 600;
                letter-spacing: 0.1em;
                color: rgba(255, 255, 255, 0.4);
              }
              .gr-swatch-list {
                display: flex;
                flex-direction: column;
                gap: 24px;
              }
              .gr-swatch-card {
                display: grid;
                grid-template-columns: 180px 1fr;
                gap: 32px;
                background: #0a0908;
                border: 1px solid rgba(255, 255, 255, 0.08);
                border-radius: 18px;
                padding: 26px;
                align-items: center;
                text-align: left;
                transition: border-color 0.2s ease, transform 0.2s ease;
              }
              .gr-swatch-card:hover {
                border-color: rgba(173, 144, 102, 0.35);
                transform: translateY(-2px);
              }
              .gr-swatch-box {
                width: 100%;
                aspect-ratio: 1;
                border-radius: 16px;
                box-shadow: inset 0 0 0 1px rgba(255, 255, 255, 0.12);
              }
              .gr-swatch-info {
                display: flex;
                flex-direction: column;
                gap: 12px;
              }
              .gr-swatch-title-row {
                display: flex;
                align-items: baseline;
                gap: 10px;
                flex-wrap: wrap;
              }
              .gr-swatch-name {
                font-size: 19px;
                font-weight: 800;
                letter-spacing: 0.02em;
                color: #ffffff;
              }
              .gr-swatch-role {
                font-family: monospace;
                font-size: 11px;
                font-weight: 700;
                letter-spacing: 0.08em;
                color: #ad9066;
                text-transform: uppercase;
              }
              .gr-swatch-desc {
                font-size: 14px;
                line-height: 1.6;
                color: #9ca3af;
                margin: 0;
              }
              .gr-swatch-specs-grid {
                display: grid;
                grid-template-columns: repeat(3, 1fr);
                gap: 14px;
                padding: 12px 16px;
                background: rgba(255, 255, 255, 0.025);
                border: 1px solid rgba(255, 255, 255, 0.06);
                border-radius: 10px;
              }
              .gr-spec-item {
                display: flex;
                flex-direction: column;
                gap: 3px;
              }
              .gr-spec-label {
                font-family: monospace;
                font-size: 10px;
                font-weight: 600;
                letter-spacing: 0.08em;
                color: rgba(255, 255, 255, 0.4);
                text-transform: uppercase;
              }
              .gr-spec-value {
                font-family: monospace;
                font-size: 13px;
                font-weight: 700;
                color: #ffffff;
              }
              .gr-swatch-apps {
                font-size: 12.5px;
                line-height: 1.5;
                color: #9ca3af;
              }
              .gr-swatch-apps strong {
                font-family: monospace;
                font-size: 10.5px;
                font-weight: 700;
                letter-spacing: 0.06em;
                color: #ffffff;
                text-transform: uppercase;
                margin-right: 6px;
              }

              /* SECTION 4: PROJECT GALLERY */
              .gr-gallery-section {
                padding: 80px 0;
                border-bottom: 1px solid rgba(255, 255, 255, 0.08);
              }
              .gr-gallery-topbar {
                display: flex;
                align-items: flex-end;
                justify-content: space-between;
                margin-bottom: 36px;
                text-align: left;
              }
              .gr-gallery-ctrls {
                display: flex;
                align-items: center;
                gap: 10px;
              }
              .gr-gallery-btn {
                width: 44px;
                height: 44px;
                border-radius: 50%;
                background: #12100e;
                border: 1px solid rgba(255, 255, 255, 0.14);
                color: #ffffff;
                display: flex;
                align-items: center;
                justify-content: center;
                cursor: pointer;
                transition: all 0.2s ease;
              }
              .gr-gallery-btn:hover {
                background: #ad9066;
                border-color: #ad9066;
                color: #0a0908;
                transform: scale(1.06);
              }
              .gr-gallery-stage {
                border-radius: 20px;
                background: #0f0d0b;
                border: 1px solid rgba(255, 255, 255, 0.12);
                padding: 16px;
                box-shadow: 0 24px 60px rgba(0, 0, 0, 0.6);
              }
              .gr-gallery-img-frame {
                width: 100%;
                border-radius: 14px;
                overflow: hidden;
                background: #000;
                display: flex;
                align-items: center;
                justify-content: center;
              }
              .gr-gallery-img-frame img {
                width: 100%;
                height: auto;
                max-height: 720px;
                object-fit: contain;
                display: block;
              }
              .gr-gallery-caption {
                padding: 20px 8px 8px;
                display: flex;
                align-items: center;
                justify-content: space-between;
                flex-wrap: wrap;
                gap: 14px;
                text-align: left;
              }
              .gr-gallery-info h4 {
                font-size: 16px;
                font-weight: 700;
                color: #ffffff;
                margin: 0 0 4px 0;
              }
              .gr-gallery-info p {
                font-size: 13.5px;
                color: #9ca3af;
                margin: 0;
              }
              .gr-gallery-counter {
                font-family: monospace;
                font-size: 12px;
                font-weight: 700;
                color: #ad9066;
                padding: 4px 12px;
                border-radius: 6px;
                background: rgba(173, 144, 102, 0.14);
                border: 1px solid rgba(173, 144, 102, 0.3);
              }

              /* SECTION 5: BOTTOM CTA ORB BOX */
              .gr-bottom-cta {
                max-width: 880px;
                margin: 80px auto 20px;
                padding: 60px 36px;
                background: rgba(15, 13, 11, 0.8);
                border: 1px solid rgba(173, 144, 102, 0.2);
                border-radius: 24px;
                text-align: center;
                position: relative;
                overflow: hidden;
              }
              .gr-bottom-cta-inner {
                position: relative;
                z-index: 2;
              }
              .gr-bottom-cta h3 {
                font-size: clamp(26px, 3.4vw, 38px);
                font-weight: 700;
                letter-spacing: -0.025em;
                margin: 0 0 16px 0;
              }
              .gr-bottom-cta h3 .serif-italic {
                font-family: var(--font-serif), 'Instrument Serif', serif;
                font-style: italic;
                font-weight: 400;
              }
              .gr-bottom-cta p {
                font-size: 16px;
                line-height: 1.65;
                color: #9ca3af;
                max-width: 600px;
                margin: 0 auto 30px;
              }
              .gr-cta-btn-row {
                display: flex;
                align-items: center;
                justify-content: center;
                gap: 14px;
                flex-wrap: wrap;
              }
              .gr-primary-cta {
                display: inline-flex;
                align-items: center;
                gap: 8px;
                background: #ff4533;
                color: #ffffff;
                font-size: 15px;
                font-weight: 700;
                padding: 13px 28px;
                border-radius: 10px;
                text-decoration: none;
                transition: all 0.2s ease;
                box-shadow: 0 6px 20px rgba(255, 69, 51, 0.35);
              }
              .gr-primary-cta:hover {
                background: #ff5a4a;
                transform: translateY(-2px);
                box-shadow: 0 10px 25px rgba(255, 69, 51, 0.45);
              }
              .gr-secondary-cta {
                display: inline-flex;
                align-items: center;
                gap: 8px;
                background: rgba(255, 255, 255, 0.05);
                border: 1px solid rgba(255, 255, 255, 0.14);
                color: #ffffff;
                font-size: 15px;
                font-weight: 600;
                padding: 13px 24px;
                border-radius: 10px;
                text-decoration: none;
                transition: all 0.2s ease;
              }
              .gr-secondary-cta:hover {
                background: rgba(255, 255, 255, 0.1);
                border-color: rgba(255, 255, 255, 0.25);
              }

              @media (max-width: 960px) {
                .gr-compare-grid {
                  grid-template-columns: 1fr;
                }
                .gr-swatch-card {
                  grid-template-columns: 1fr;
                  gap: 20px;
                }
                .gr-swatch-box {
                  max-width: 140px;
                }
                .gr-swatch-specs-grid {
                  grid-template-columns: 1fr;
                }
              }

              @media (max-width: 640px) {
                .gr-page {
                  padding-top: 105px;
                  padding-bottom: 60px;
                }
                .gr-container {
                  padding: 0 16px;
                }
                .gr-compare-card {
                  padding: 24px 20px;
                }
                .gr-spec-container {
                  padding: 24px 18px;
                }
                .gr-spec-topbar {
                  flex-direction: column;
                  align-items: flex-start;
                  gap: 8px;
                }
                .gr-bottom-cta {
                  padding: 40px 20px;
                }
                .gr-cta-btn-row a {
                  width: 100%;
                  justify-content: center;
                }
              }
            `,
          }}
        />

        <div className="gr-container">
          {/* Breadcrumb */}
          <Link href="/case-studies" className="gr-back-nav">
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.3"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <polyline points="15 18 9 12 15 6" />
            </svg>
            <span>Back to Case Studies</span>
          </Link>

          {/* ========================================================
              SECTION 1: TOP HERO VIDEO FRAME
             ======================================================== */}
          <section className="gr-hero-frame">
            <div className="gr-hero-video-box">
              {!videoError ? (
                <video
                  src={videoSrc}
                  autoPlay
                  loop
                  muted
                  playsInline
                  controls
                  controlsList="nodownload"
                  onError={() => setVideoError(true)}
                />
              ) : (
                <img
                  src="/images/almass1.png"
                  alt="PropertyLead AI - Guaranteed Rent Platform"
                />
              )}
            </div>
          </section>

          {/* ========================================================
              SECTION 2: WITHOUT THIS SYSTEM VS WITH THIS SYSTEM
             ======================================================== */}
          <section className="gr-compare-section">
            <span className="gr-sec-kicker">
              WHITE-LABEL REAL ESTATE AI // PROPERTYLEAD AI
            </span>
            <h1 className="gr-sec-title gr-grad-heading">
              WITHOUT THIS SYSTEM VS WITH THIS SYSTEM
            </h1>
            <p className="gr-sec-sub">
              A white-label AI property qualification and automated lead
              matching engine engineered for real estate agencies - comparing
              user requirements against live database inventory in real time.
            </p>

            <div className="gr-compare-grid">
              {/* WITHOUT THIS SYSTEM */}
              <div className="gr-compare-card">
                <div className="gr-col-kicker muted">WITHOUT THIS SYSTEM</div>
                <h2 className="gr-card-title gr-grad-heading">
                  Manual Lead Handling &amp; Missed Matches
                </h2>
                <ul className="gr-list without">
                  <li>
                    <strong>Static Inquiry Forms:</strong> Visitors submit basic
                    contact forms with no instant feedback on live property
                    rents or availability.
                  </li>
                  <li>
                    <strong>Manual Database Cross-Checking:</strong> Agents
                    manually compare each user&apos;s requirements against
                    spreadsheets or CRM listings.
                  </li>
                  <li>
                    <strong>Lost Unmatched Leads:</strong> When no current
                    property fits a prospect&apos;s criteria, their contact sits
                    idle in an inbox and goes cold.
                  </li>
                  <li>
                    <strong>Zero Automated Follow-Up:</strong> Whenever new
                    properties are added to the database, staff forget to
                    re-scan old leads and notify them.
                  </li>
                </ul>
              </div>

              {/* WITH THIS SYSTEM */}
              <div className="gr-compare-card with-system">
                <div className="gr-col-kicker gold">WITH THIS SYSTEM</div>
                <h2 className="gr-card-title gr-grad-heading">
                  PropertyLead AI Automated Pipeline
                </h2>
                <ul className="gr-list with">
                  <li>
                    <strong>Live Database Comparison &amp; Rent Sharing:</strong>{" "}
                    Captures user requests, compares requirements against the
                    live database, and shares real-time property rents
                    immediately.
                  </li>
                  <li>
                    <strong>Silent Pipeline Capture:</strong> Behind the scenes,
                    every lead is captured and automatically moved into the
                    agency&apos;s structured pipeline.
                  </li>
                  <li>
                    <strong>Scenario 1 - Instant Match Email:</strong> When a
                    user&apos;s requirements match an existing property in the
                    database, the AI automatically emails them with the matching
                    property details.
                  </li>
                  <li>
                    <strong>Scenario 2 - Continuous Auto-Scan:</strong> If no
                    match exists yet, the AI keeps their contact in the pipeline
                    and automatically scans newly added properties, emailing
                    them the moment a match is found.
                  </li>
                </ul>
              </div>
            </div>
          </section>

          {/* ========================================================
              SECTION 3: BRAND DESIGN SYSTEM SPEC
             ======================================================== */}
          <section className="gr-spec-section">
            <div className="gr-spec-container">
              <div className="gr-spec-topbar">
                <div className="gr-spec-heading-box">
                  <span className="gr-spec-kicker">SYSTEM SPEC // 01</span>
                  <h2 className="gr-spec-title gr-grad-heading">
                    BRAND DESIGN SYSTEM
                  </h2>
                </div>
                <div className="gr-spec-type">RGB / HEX / HSL</div>
              </div>

              <div className="gr-swatch-list">
                {/* Swatch 1: Champagne Bronze Gold */}
                <div className="gr-swatch-card">
                  <div
                    className="gr-swatch-box"
                    style={{ background: "#ad9066" }}
                  />
                  <div className="gr-swatch-info">
                    <div className="gr-swatch-title-row">
                      <span className="gr-swatch-name">
                        CHAMPAGNE BRONZE GOLD
                      </span>
                      <span className="gr-swatch-role">
                        // PRIMARY BRAND ACCENT
                      </span>
                    </div>
                    <p className="gr-swatch-desc">
                      A refined, architectural bronze-gold tone chosen to
                      communicate real estate authority, guaranteed rent
                      stability, and high-net-worth portfolio trust.
                    </p>
                    <div className="gr-swatch-specs-grid">
                      <div className="gr-spec-item">
                        <span className="gr-spec-label">HEX CODE</span>
                        <span className="gr-spec-value">#ad9066</span>
                      </div>
                      <div className="gr-spec-item">
                        <span className="gr-spec-label">RGB SPEC</span>
                        <span className="gr-spec-value">rgb(173, 144, 102)</span>
                      </div>
                      <div className="gr-spec-item">
                        <span className="gr-spec-label">HSL VALUE</span>
                        <span className="gr-spec-value">hsl(35, 30%, 54%)</span>
                      </div>
                    </div>
                    <div className="gr-swatch-apps">
                      <strong>APPLICATIONS:</strong> Gradient heading accents,
                      AI match highlights, active step indicators, and primary
                      real estate CTAs.
                    </div>
                  </div>
                </div>

                {/* Swatch 2: Obsidian Charcoal */}
                <div className="gr-swatch-card">
                  <div
                    className="gr-swatch-box"
                    style={{
                      background: "#0a0908",
                      border: "1px solid rgba(255, 255, 255, 0.16)",
                    }}
                  />
                  <div className="gr-swatch-info">
                    <div className="gr-swatch-title-row">
                      <span className="gr-swatch-name">OBSIDIAN CHARCOAL</span>
                      <span className="gr-swatch-role">
                        // DARK SCAFFOLD BASE
                      </span>
                    </div>
                    <p className="gr-swatch-desc">
                      A warm-tinted deep charcoal canvas that pairs naturally
                      with champagne bronze, giving white-to-gold gradient
                      headings and property visuals maximum depth.
                    </p>
                    <div className="gr-swatch-specs-grid">
                      <div className="gr-spec-item">
                        <span className="gr-spec-label">HEX CODE</span>
                        <span className="gr-spec-value">#0a0908</span>
                      </div>
                      <div className="gr-spec-item">
                        <span className="gr-spec-label">RGB SPEC</span>
                        <span className="gr-spec-value">rgb(10, 9, 8)</span>
                      </div>
                      <div className="gr-spec-item">
                        <span className="gr-spec-label">HSL VALUE</span>
                        <span className="gr-spec-value">hsl(30, 11%, 4%)</span>
                      </div>
                    </div>
                    <div className="gr-swatch-apps">
                      <strong>APPLICATIONS:</strong> Global page background,
                      comparison cards, and dark editorial containers.
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* ========================================================
              SECTION 4: VISUAL SHOWCASE / PROJECT GALLERY
             ======================================================== */}
          <section className="gr-gallery-section">
            <div className="gr-gallery-topbar">
              <div>
                <span className="gr-sec-kicker">VISUAL SHOWCASE</span>
                <h2
                  className="gr-sec-title gr-grad-heading"
                  style={{ margin: 0 }}
                >
                  PROJECT GALLERY
                </h2>
              </div>

              <div className="gr-gallery-ctrls">
                <button
                  type="button"
                  className="gr-gallery-btn"
                  onClick={handlePrevGallery}
                  aria-label="Previous showcase slide"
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
                  className="gr-gallery-btn"
                  onClick={handleNextGallery}
                  aria-label="Next showcase slide"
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
              </div>
            </div>

            <div className="gr-gallery-stage">
              <div className="gr-gallery-img-frame">
                <img
                  src={galleryImages[activeGalleryIdx].src}
                  alt={galleryImages[activeGalleryIdx].title}
                />
              </div>

              <div className="gr-gallery-caption">
                <div className="gr-gallery-info">
                  <h4>{galleryImages[activeGalleryIdx].title}</h4>
                  <p>{galleryImages[activeGalleryIdx].caption}</p>
                </div>
                <div className="gr-gallery-counter">
                  0{activeGalleryIdx + 1} / 0{galleryImages.length}
                </div>
              </div>
            </div>
          </section>

          {/* ========================================================
              SECTION 5: BOTTOM ORB CTA BANNER
             ======================================================== */}
          <section className="gr-bottom-cta">
            <div className="gr-bottom-cta-inner">
              <h3 className="gr-grad-heading">
                Need a White-Label AI System Like This For{" "}
                <span className="serif-italic">Your Agency?</span>
              </h3>
              <p>
                Talk directly with Faizan &amp; Talha at Sky Ignition Labs. We
                engineer production Next.js websites, AI lead qualification
                pipelines, and custom web platforms under your brand.
              </p>
              <div className="gr-cta-btn-row">
                <Link href="/#contact" className="gr-primary-cta">
                  <span>Book a 30-Minute Partner Call</span>
                  <span>→</span>
                </Link>
                <Link href="/case-studies" className="gr-secondary-cta">
                  <span>Explore More Case Studies</span>
                </Link>
              </div>
            </div>
            <div className="glow-box">
              <div className="glow-layer glow-1" />
            </div>
          </section>
        </div>
      </main>

      <MoreCaseStudies />
      <Footer />
      <ChatWidget />
    </>
  );
}
