"use client";

import { useState } from "react";
import Link from "next/link";
import MoreCaseStudies from "@/components/MoreCaseStudies";
import { SvgSprites, Navbar, Footer, ChatWidget } from "@/components";

export default function LuxeCaseStudyPage() {
  const [videoSrc, setVideoSrc] = useState("/videos/luxe.mp4");
  const [videoError, setVideoError] = useState(false);
  const [activeGalleryIdx, setActiveGalleryIdx] = useState(0);

  const galleryImages = [
    {
      src: "/images/luxe1.png",
      title: "Luxe Studio - Interior Architecture Showcase",
      caption:
        "Bespoke architectural portfolio pairing #d4af37 premium gold accents with #0f0f0f obsidian dark surfaces.",
    },
    {
      src: "/images/luxe2.png",
      title: "Interactive Renovation Before & After",
      caption:
        "High-definition interior photography and interactive project comparison views.",
    },
    {
      src: "/images/luxe3.png",
      title: "Curated Project Archive & Studio Inquiry",
      caption:
        "Filterable interior design archive and multi-office consultation flow.",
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

      <main className="lx-page">
        <style
          dangerouslySetInnerHTML={{
            __html: `
              .lx-page {
                background: #0f0f0f;
                color: #ebebeb;
                font-family: var(--font-main), 'Satoshi', sans-serif;
                min-height: 100vh;
                padding-top: 130px;
                padding-bottom: 90px;
                overflow-x: hidden;
              }
              .lx-container {
                max-width: 1220px;
                margin: 0 auto;
                padding: 0 24px;
              }

              /* Breadcrumb & Navigation */
              .lx-back-nav {
                display: inline-flex;
                align-items: center;
                gap: 9px;
                color: rgba(235, 235, 235, 0.6);
                text-decoration: none;
                font-size: 13.5px;
                font-weight: 500;
                margin-bottom: 28px;
                transition: color 0.2s ease;
              }
              .lx-back-nav:hover {
                color: #d4af37;
              }
              .lx-back-nav svg {
                transition: transform 0.2s ease;
              }
              .lx-back-nav:hover svg {
                transform: translateX(-3px);
              }

              /* SECTION 1: TOP HERO VIDEO FRAME */
              .lx-hero-frame {
                border-radius: 24px;
                background: #0a0a0a;
                border: 1px solid rgba(255, 255, 255, 0.12);
                overflow: hidden;
                box-shadow: 0 28px 70px rgba(0, 0, 0, 0.75), 0 0 50px rgba(212, 175, 55, 0.08);
                margin-bottom: 72px;
              }
              .lx-hero-video-box {
                position: relative;
                background: #000000;
                display: flex;
                align-items: center;
                justify-content: center;
                overflow: hidden;
                width: 100%;
                aspect-ratio: 16 / 9;
              }
              .lx-hero-video-box img,
              .lx-hero-video-box video {
                width: 100%;
                height: 100%;
                object-fit: cover;
                display: block;
              }

              /* SECTION 2: THE VISION */
              .lx-vision-section {
                padding: 48px 0 72px;
                border-bottom: 1px solid rgba(255, 255, 255, 0.08);
                text-align: left;
              }
              .lx-col-kicker {
                display: flex;
                align-items: center;
                gap: 8px;
                font-size: 12px;
                font-weight: 700;
                letter-spacing: 0.12em;
                text-transform: uppercase;
                color: #d4af37;
                margin-bottom: 18px;
              }
              .lx-col-kicker::before {
                content: "";
                display: inline-block;
                width: 18px;
                height: 2px;
                background: #d4af37;
              }
              .lx-vision-title {
                font-size: clamp(30px, 3.8vw, 48px);
                font-weight: 800;
                letter-spacing: -0.025em;
                line-height: 1.12;
                color: #ffffff;
                margin: 0 0 22px 0;
              }
              .lx-vision-body {
                font-size: 17px;
                line-height: 1.75;
                color: rgba(235, 235, 235, 0.76);
                max-width: 840px;
                margin: 0;
              }

              /* SECTION 3: BRAND DESIGN SYSTEM SPEC */
              .lx-spec-section {
                padding: 80px 0;
                border-bottom: 1px solid rgba(255, 255, 255, 0.08);
              }
              .lx-spec-container {
                background: #0a0a0a;
                border: 1px solid rgba(255, 255, 255, 0.12);
                border-radius: 24px;
                padding: 40px;
                box-shadow: 0 20px 50px rgba(0, 0, 0, 0.5);
              }
              .lx-spec-topbar {
                display: flex;
                align-items: flex-end;
                justify-content: space-between;
                margin-bottom: 36px;
                border-bottom: 1px solid rgba(255, 255, 255, 0.08);
                padding-bottom: 20px;
              }
              .lx-spec-heading-box {
                text-align: left;
              }
              .lx-spec-kicker {
                font-family: monospace;
                font-size: 11.5px;
                font-weight: 700;
                letter-spacing: 0.1em;
                color: #d4af37;
                margin-bottom: 6px;
                display: block;
              }
              .lx-spec-title {
                font-size: clamp(24px, 2.8vw, 36px);
                font-weight: 800;
                letter-spacing: -0.02em;
                color: #ffffff;
                margin: 0;
              }
              .lx-spec-type {
                font-family: monospace;
                font-size: 11.5px;
                font-weight: 600;
                letter-spacing: 0.1em;
                color: rgba(235, 235, 235, 0.4);
              }

              /* Swatch Cards Stack */
              .lx-swatch-list {
                display: flex;
                flex-direction: column;
                gap: 24px;
              }
              .lx-swatch-card {
                display: grid;
                grid-template-columns: 180px 1fr;
                gap: 32px;
                background: #0f0f0f;
                border: 1px solid rgba(255, 255, 255, 0.08);
                border-radius: 18px;
                padding: 26px;
                align-items: center;
                text-align: left;
                transition: border-color 0.2s ease, transform 0.2s ease;
              }
              .lx-swatch-card:hover {
                border-color: rgba(212, 175, 55, 0.35);
                transform: translateY(-2px);
              }
              .lx-swatch-box {
                width: 100%;
                aspect-ratio: 1;
                border-radius: 16px;
                box-shadow: inset 0 0 0 1px rgba(255, 255, 255, 0.12);
              }
              .lx-swatch-info {
                display: flex;
                flex-direction: column;
                gap: 12px;
              }
              .lx-swatch-title-row {
                display: flex;
                align-items: baseline;
                gap: 10px;
                flex-wrap: wrap;
              }
              .lx-swatch-name {
                font-size: 19px;
                font-weight: 800;
                letter-spacing: 0.02em;
                color: #ffffff;
              }
              .lx-swatch-role {
                font-family: monospace;
                font-size: 11px;
                font-weight: 700;
                letter-spacing: 0.08em;
                color: #d4af37;
                text-transform: uppercase;
              }
              .lx-swatch-desc {
                font-size: 14px;
                line-height: 1.6;
                color: rgba(235, 235, 235, 0.68);
                margin: 0;
              }
              .lx-swatch-specs-grid {
                display: grid;
                grid-template-columns: repeat(3, 1fr);
                gap: 14px;
                padding: 12px 16px;
                background: rgba(255, 255, 255, 0.025);
                border: 1px solid rgba(255, 255, 255, 0.06);
                border-radius: 10px;
              }
              .lx-spec-item {
                display: flex;
                flex-direction: column;
                gap: 3px;
              }
              .lx-spec-label {
                font-family: monospace;
                font-size: 10px;
                font-weight: 600;
                letter-spacing: 0.08em;
                color: rgba(235, 235, 235, 0.45);
                text-transform: uppercase;
              }
              .lx-spec-value {
                font-family: monospace;
                font-size: 13px;
                font-weight: 700;
                color: #ffffff;
              }
              .lx-swatch-apps {
                font-size: 12.5px;
                line-height: 1.5;
                color: rgba(235, 235, 235, 0.55);
              }
              .lx-swatch-apps strong {
                font-family: monospace;
                font-size: 10.5px;
                font-weight: 700;
                letter-spacing: 0.06em;
                color: rgba(235, 235, 235, 0.8);
                text-transform: uppercase;
                margin-right: 6px;
              }

              /* SECTION 4: PROJECT GALLERY */
              .lx-gallery-section {
                padding: 80px 0;
                border-bottom: 1px solid rgba(255, 255, 255, 0.08);
              }
              .lx-sec-kicker {
                font-family: monospace;
                font-size: 11.5px;
                font-weight: 700;
                letter-spacing: 0.12em;
                color: #d4af37;
                text-transform: uppercase;
                margin-bottom: 10px;
                display: block;
              }
              .lx-sec-title {
                font-size: clamp(30px, 3.6vw, 46px);
                font-weight: 800;
                letter-spacing: -0.025em;
                line-height: 1.12;
                color: #ffffff;
                margin: 0 0 14px 0;
              }
              .lx-gallery-topbar {
                display: flex;
                align-items: flex-end;
                justify-content: space-between;
                margin-bottom: 36px;
                text-align: left;
              }
              .lx-gallery-ctrls {
                display: flex;
                align-items: center;
                gap: 10px;
              }
              .lx-gallery-btn {
                width: 44px;
                height: 44px;
                border-radius: 50%;
                background: #141414;
                border: 1px solid rgba(255, 255, 255, 0.14);
                color: #ffffff;
                display: flex;
                align-items: center;
                justify-content: center;
                cursor: pointer;
                transition: all 0.2s ease;
              }
              .lx-gallery-btn:hover {
                background: #d4af37;
                border-color: #d4af37;
                color: #0f0f0f;
                transform: scale(1.06);
              }
              .lx-gallery-stage {
                border-radius: 20px;
                background: #0a0a0a;
                border: 1px solid rgba(255, 255, 255, 0.12);
                padding: 16px;
                box-shadow: 0 24px 60px rgba(0, 0, 0, 0.6);
              }
              .lx-gallery-img-frame {
                width: 100%;
                border-radius: 14px;
                overflow: hidden;
                background: #000;
                display: flex;
                align-items: center;
                justify-content: center;
              }
              .lx-gallery-img-frame img {
                width: 100%;
                height: auto;
                max-height: 720px;
                object-fit: contain;
                display: block;
              }
              .lx-gallery-caption {
                padding: 20px 8px 8px;
                display: flex;
                align-items: center;
                justify-content: space-between;
                flex-wrap: wrap;
                gap: 14px;
                text-align: left;
              }
              .lx-gallery-info h4 {
                font-size: 16px;
                font-weight: 700;
                color: #ffffff;
                margin: 0 0 4px 0;
              }
              .lx-gallery-info p {
                font-size: 13.5px;
                color: rgba(235, 235, 235, 0.62);
                margin: 0;
              }
              .lx-gallery-counter {
                font-family: monospace;
                font-size: 12px;
                font-weight: 700;
                color: #d4af37;
                padding: 4px 12px;
                border-radius: 6px;
                background: rgba(212, 175, 55, 0.12);
                border: 1px solid rgba(212, 175, 55, 0.28);
              }

              /* SECTION 5: BOTTOM CTA ORB BOX */
              .lx-bottom-cta {
                max-width: 880px;
                margin: 80px auto 20px;
                padding: 60px 36px;
                background: rgba(15, 15, 15, 0.8);
                border: 1px solid rgba(255, 255, 255, 0.12);
                border-radius: 24px;
                text-align: center;
                position: relative;
                overflow: hidden;
              }
              .lx-bottom-cta-inner {
                position: relative;
                z-index: 2;
              }
              .lx-bottom-cta h3 {
                font-size: clamp(26px, 3.4vw, 38px);
                font-weight: 700;
                letter-spacing: -0.025em;
                color: #ffffff;
                margin: 0 0 16px 0;
              }
              .lx-bottom-cta h3 .serif-italic {
                font-family: var(--font-serif), 'Instrument Serif', serif;
                font-style: italic;
                font-weight: 400;
              }
              .lx-bottom-cta p {
                font-size: 16px;
                line-height: 1.65;
                color: rgba(235, 235, 235, 0.7);
                max-width: 600px;
                margin: 0 auto 30px;
              }
              .lx-cta-btn-row {
                display: flex;
                align-items: center;
                justify-content: center;
                gap: 14px;
                flex-wrap: wrap;
              }
              .lx-primary-cta {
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
              .lx-primary-cta:hover {
                background: #ff5a4a;
                transform: translateY(-2px);
                box-shadow: 0 10px 25px rgba(255, 69, 51, 0.45);
              }
              .lx-secondary-cta {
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
              .lx-secondary-cta:hover {
                background: rgba(255, 255, 255, 0.1);
                border-color: rgba(255, 255, 255, 0.25);
              }

              @media (max-width: 960px) {
                .lx-swatch-card {
                  grid-template-columns: 1fr;
                  gap: 20px;
                }
                .lx-swatch-box {
                  max-width: 140px;
                }
                .lx-swatch-specs-grid {
                  grid-template-columns: 1fr;
                }
              }

              @media (max-width: 640px) {
                .lx-page {
                  padding-top: 105px;
                  padding-bottom: 60px;
                }
                .lx-container {
                  padding: 0 16px;
                }
                .lx-spec-container {
                  padding: 24px 18px;
                }
                .lx-spec-topbar {
                  flex-direction: column;
                  align-items: flex-start;
                  gap: 8px;
                }
                .lx-bottom-cta {
                  padding: 40px 20px;
                }
                .lx-cta-btn-row a {
                  width: 100%;
                  justify-content: center;
                }
              }
            `,
          }}
        />

        <div className="lx-container">
          {/* Breadcrumb */}
          <Link href="/case-studies" className="lx-back-nav">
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
          <section className="lx-hero-frame">
            <div className="lx-hero-video-box">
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
                  src="/images/luxe1.png"
                  alt="Luxe Studio Interior Architecture"
                />
              )}
            </div>
          </section>

          <div style={{ marginBottom: "36px", textAlign: "left" }}>
            <div
              style={{
                fontFamily: "monospace",
                fontSize: "11.5px",
                fontWeight: 700,
                letterSpacing: "0.1em",
                color: "#D4AF37",
                textTransform: "uppercase",
                marginBottom: "10px",
              }}
            >
              CONCEPT BUILD • INTERIOR DESIGN PORTFOLIO
            </div>
            <h1
              style={{
                fontSize: "clamp(32px, 4.4vw, 50px)",
                fontWeight: 700,
                letterSpacing: "-0.03em",
                lineHeight: 1.1,
                color: "#ffffff",
                margin: "0 0 12px 0",
                textAlign: "left",
              }}
            >
              Luxe Studio
            </h1>
            <p
              style={{
                fontSize: "16px",
                lineHeight: 1.65,
                color: "rgba(255, 255, 255, 0.78)",
                maxWidth: "760px",
                margin: 0,
              }}
            >
              Built in-house as a UI and engineering concept for interior design studios and architectural practices, showing how we frame full-bleed project galleries without cluttered templates.
            </p>
          </div>

          {/* ========================================================
              SECTION 2: THE VISION
             ======================================================== */}
          <section className="lx-vision-section">
            <div className="lx-col-kicker">THE CONCEPT</div>
            <h2 className="lx-vision-title" style={{ textAlign: "left" }}>
              AN EDITORIAL PORTFOLIO FOR INTERIOR DESIGN STUDIOS.
            </h2>
            <p className="lx-vision-body">
              We built Luxe Studio as an in-house concept for interior designers and architectural studios. Too many design firms rely on dated templates that cramp their photography and fail to reflect the quality of their finished spaces. We designed a clean, dark-mode portfolio on a #0F0F0F near-black canvas with #D4AF37 gold accents and #EBEBEB off-white typography, putting room photography, materials, and project details front and center.
            </p>
          </section>

          {/* ========================================================
              SECTION 3: BRAND DESIGN SYSTEM SPEC
             ======================================================== */}
          <section className="lx-spec-section">
            <div className="lx-spec-container">
              <div className="lx-spec-topbar">
                <div className="lx-spec-heading-box">
                  <span className="lx-spec-kicker">SYSTEM SPEC // 01</span>
                  <h2 className="lx-spec-title">BRAND DESIGN SYSTEM</h2>
                </div>
                <div className="lx-spec-type">RGB / HEX / HSL</div>
              </div>

              <div className="lx-swatch-list">
                {/* Swatch 1: Luxe Premium Gold */}
                <div className="lx-swatch-card">
                  <div
                    className="lx-swatch-box"
                    style={{ background: "#d4af37" }}
                  />
                  <div className="lx-swatch-info">
                    <div className="lx-swatch-title-row">
                      <span className="lx-swatch-name">LUXE GOLD</span>
                      <span className="lx-swatch-role">
                        // PRIMARY BRAND ACCENT
                      </span>
                    </div>
                    <p className="lx-swatch-desc">
                      A muted gold accent used sparingly for key headings, active states, and subtle highlights without competing with interior photography.
                    </p>
                    <div className="lx-swatch-specs-grid">
                      <div className="lx-spec-item">
                        <span className="lx-spec-label">HEX CODE</span>
                        <span className="lx-spec-value">#D4AF37</span>
                      </div>
                      <div className="lx-spec-item">
                        <span className="lx-spec-label">RGB SPEC</span>
                        <span className="lx-spec-value">rgb(212, 175, 55)</span>
                      </div>
                      <div className="lx-spec-item">
                        <span className="lx-spec-label">HSL VALUE</span>
                        <span className="lx-spec-value">hsl(46, 65%, 52%)</span>
                      </div>
                    </div>
                    <div className="lx-swatch-apps">
                      <strong>APPLICATIONS:</strong> Typography emphasis, active states, and key brand accents.
                    </div>
                  </div>
                </div>

                {/* Swatch 2: Obsidian Dark Background */}
                <div className="lx-swatch-card">
                  <div
                    className="lx-swatch-box"
                    style={{
                      background: "#0f0f0f",
                      border: "1px solid rgba(255, 255, 255, 0.16)",
                    }}
                  />
                  <div className="lx-swatch-info">
                    <div className="lx-swatch-title-row">
                      <span className="lx-swatch-name">
                        OBSIDIAN DARK
                      </span>
                      <span className="lx-swatch-role">
                        // LAYOUT SCAFFOLD BASE
                      </span>
                    </div>
                    <p className="lx-swatch-desc">
                      A deep near-black background that anchors the dark-mode layout, letting room photography, textures, and lighting stand out cleanly.
                    </p>
                    <div className="lx-swatch-specs-grid">
                      <div className="lx-spec-item">
                        <span className="lx-spec-label">HEX CODE</span>
                        <span className="lx-spec-value">#0F0F0F</span>
                      </div>
                      <div className="lx-spec-item">
                        <span className="lx-spec-label">RGB SPEC</span>
                        <span className="lx-spec-value">rgb(15, 15, 15)</span>
                      </div>
                      <div className="lx-spec-item">
                        <span className="lx-spec-label">HSL VALUE</span>
                        <span className="lx-spec-value">hsl(0, 0%, 6%)</span>
                      </div>
                    </div>
                    <div className="lx-swatch-apps">
                      <strong>APPLICATIONS:</strong> Primary page canvas, structural cards, and dark layout containers.
                    </div>
                  </div>
                </div>

                {/* Swatch 3: Contrast Off-White */}
                <div className="lx-swatch-card">
                  <div
                    className="lx-swatch-box"
                    style={{ background: "#ebebeb" }}
                  />
                  <div className="lx-swatch-info">
                    <div className="lx-swatch-title-row">
                      <span className="lx-swatch-name">CONTRAST OFF-WHITE</span>
                      <span className="lx-swatch-role">
                        // SECONDARY CONTRAST ACCENT
                      </span>
                    </div>
                    <p className="lx-swatch-desc">
                      A soft off-white used for body copy and thin structural dividers, keeping text comfortable to read without the harsh glare of pure white.
                    </p>
                    <div className="lx-swatch-specs-grid">
                      <div className="lx-spec-item">
                        <span className="lx-spec-label">HEX CODE</span>
                        <span className="lx-spec-value">#EBEBEB</span>
                      </div>
                      <div className="lx-spec-item">
                        <span className="lx-spec-label">RGB SPEC</span>
                        <span className="lx-spec-value">rgb(235, 235, 235)</span>
                      </div>
                      <div className="lx-spec-item">
                        <span className="lx-spec-label">HSL VALUE</span>
                        <span className="lx-spec-value">hsl(0, 0%, 92%)</span>
                      </div>
                    </div>
                    <div className="lx-swatch-apps">
                      <strong>APPLICATIONS:</strong> Body copy, secondary labels
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* ========================================================
              SECTION 4: VISUAL SHOWCASE / PROJECT GALLERY
             ======================================================== */}
          <section className="lx-gallery-section">
            <div className="lx-gallery-topbar">
              <div>
                <span className="lx-sec-kicker">VISUAL SHOWCASE</span>
                <h2 className="lx-sec-title" style={{ margin: 0 }}>
                  PROJECT GALLERY
                </h2>
              </div>

              <div className="lx-gallery-ctrls">
                <button
                  type="button"
                  className="lx-gallery-btn"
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
                  className="lx-gallery-btn"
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

            <div className="lx-gallery-stage">
              <div className="lx-gallery-img-frame">
                <img
                  src={galleryImages[activeGalleryIdx].src}
                  alt={galleryImages[activeGalleryIdx].title}
                />
              </div>

              <div className="lx-gallery-caption">
                <div className="lx-gallery-info">
                  <h4>{galleryImages[activeGalleryIdx].title}</h4>
                  <p>{galleryImages[activeGalleryIdx].caption}</p>
                </div>
                <div className="lx-gallery-counter">
                  0{activeGalleryIdx + 1} / 0{galleryImages.length}
                </div>
              </div>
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
