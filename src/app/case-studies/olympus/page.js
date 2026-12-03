"use client";

import { useState } from "react";
import Link from "next/link";
import MoreCaseStudies from "@/components/MoreCaseStudies";
import { SvgSprites, Navbar, Footer, ChatWidget } from "@/components";

export default function OlympusCaseStudyPage() {
  const [videoSrc, setVideoSrc] = useState("/videos/olympus.mp4");
  const [videoError, setVideoError] = useState(false);
  const [activeGalleryIdx, setActiveGalleryIdx] = useState(0);

  const galleryImages = [
    {
      src: "/images/olympus1.png",
      title: "Olympus Performance & Strength Club",
      caption:
        "Dark-mode fitness concept pairing bold typography, tiered membership pricing, and #CAF280 neon green accents.",
    },
    {
      src: "/images/olympus-main.png",
      title: "Membership Tiers, Coach Roster & Training Programs",
      caption:
        "Conversion-focused fitness club showcase with bold contrast, program breakdowns, and instant trial pass booking.",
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

      <main className="ol-page">
        <style
          dangerouslySetInnerHTML={{
            __html: `
              .ol-page {
                background: #050505;
                color: #ffffff;
                font-family: var(--font-main), 'Satoshi', sans-serif;
                min-height: 100vh;
                padding-top: 130px;
                padding-bottom: 90px;
                overflow-x: hidden;
              }
              .ol-container {
                max-width: 1220px;
                margin: 0 auto;
                padding: 0 24px;
              }

              /* Breadcrumb & Navigation */
              .ol-back-nav {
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
              .ol-back-nav:hover {
                color: #caf280;
              }
              .ol-back-nav svg {
                transition: transform 0.2s ease;
              }
              .ol-back-nav:hover svg {
                transform: translateX(-3px);
              }

              /* SECTION 1: TOP HERO VIDEO FRAME */
              .ol-hero-frame {
                border-radius: 24px;
                background: #0a0a0c;
                border: 1px solid rgba(255, 255, 255, 0.12);
                overflow: hidden;
                box-shadow: 0 28px 70px rgba(0, 0, 0, 0.75), 0 0 50px rgba(202, 242, 128, 0.08);
                margin-bottom: 72px;
              }
              .ol-hero-video-box {
                position: relative;
                background: #000000;
                display: flex;
                align-items: center;
                justify-content: center;
                overflow: hidden;
                width: 100%;
                aspect-ratio: 16 / 9;
              }
              .ol-hero-video-box img,
              .ol-hero-video-box video {
                width: 100%;
                height: 100%;
                object-fit: cover;
                display: block;
              }

              /* SECTION 2: THE VISION */
              .ol-vision-section {
                padding: 48px 0 72px;
                border-bottom: 1px solid rgba(255, 255, 255, 0.08);
                text-align: left;
              }
              .ol-col-kicker {
                display: flex;
                align-items: center;
                gap: 8px;
                font-size: 12px;
                font-weight: 700;
                letter-spacing: 0.12em;
                text-transform: uppercase;
                color: #caf280;
                margin-bottom: 18px;
              }
              .ol-col-kicker::before {
                content: "";
                display: inline-block;
                width: 18px;
                height: 2px;
                background: #caf280;
              }
              .ol-vision-title {
                font-size: clamp(30px, 3.8vw, 48px);
                font-weight: 800;
                letter-spacing: -0.025em;
                line-height: 1.12;
                color: #ffffff;
                margin: 0 0 22px 0;
              }
              .ol-vision-body {
                font-size: 17px;
                line-height: 1.75;
                color: rgba(255, 255, 255, 0.74);
                max-width: 820px;
                margin: 0;
              }

              /* SECTION 3: BRAND DESIGN SYSTEM SPEC */
              .ol-spec-section {
                padding: 80px 0;
                border-bottom: 1px solid rgba(255, 255, 255, 0.08);
              }
              .ol-spec-container {
                background: #0a0a0c;
                border: 1px solid rgba(255, 255, 255, 0.12);
                border-radius: 24px;
                padding: 40px;
                box-shadow: 0 20px 50px rgba(0, 0, 0, 0.5);
              }
              .ol-spec-topbar {
                display: flex;
                align-items: flex-end;
                justify-content: space-between;
                margin-bottom: 36px;
                border-bottom: 1px solid rgba(255, 255, 255, 0.08);
                padding-bottom: 20px;
              }
              .ol-spec-heading-box {
                text-align: left;
              }
              .ol-spec-kicker {
                font-family: monospace;
                font-size: 11.5px;
                font-weight: 700;
                letter-spacing: 0.1em;
                color: #caf280;
                margin-bottom: 6px;
                display: block;
              }
              .ol-spec-title {
                font-size: clamp(24px, 2.8vw, 36px);
                font-weight: 800;
                letter-spacing: -0.02em;
                color: #ffffff;
                margin: 0;
              }
              .ol-spec-type {
                font-family: monospace;
                font-size: 11.5px;
                font-weight: 600;
                letter-spacing: 0.1em;
                color: rgba(255, 255, 255, 0.4);
              }

              /* Swatch Cards Stack */
              .ol-swatch-list {
                display: flex;
                flex-direction: column;
                gap: 24px;
              }
              .ol-swatch-card {
                display: grid;
                grid-template-columns: 180px 1fr;
                gap: 32px;
                background: #050505;
                border: 1px solid rgba(255, 255, 255, 0.08);
                border-radius: 18px;
                padding: 26px;
                align-items: center;
                text-align: left;
                transition: border-color 0.2s ease, transform 0.2s ease;
              }
              .ol-swatch-card:hover {
                border-color: rgba(202, 242, 128, 0.3);
                transform: translateY(-2px);
              }
              .ol-swatch-box {
                width: 100%;
                aspect-ratio: 1;
                border-radius: 16px;
                box-shadow: inset 0 0 0 1px rgba(255, 255, 255, 0.12);
              }
              .ol-swatch-info {
                display: flex;
                flex-direction: column;
                gap: 12px;
              }
              .ol-swatch-title-row {
                display: flex;
                align-items: baseline;
                gap: 10px;
                flex-wrap: wrap;
              }
              .ol-swatch-name {
                font-size: 19px;
                font-weight: 800;
                letter-spacing: 0.02em;
                color: #ffffff;
              }
              .ol-swatch-role {
                font-family: monospace;
                font-size: 11px;
                font-weight: 700;
                letter-spacing: 0.08em;
                color: #caf280;
                text-transform: uppercase;
              }
              .ol-swatch-desc {
                font-size: 14px;
                line-height: 1.6;
                color: rgba(255, 255, 255, 0.65);
                margin: 0;
              }
              .ol-swatch-specs-grid {
                display: grid;
                grid-template-columns: repeat(3, 1fr);
                gap: 14px;
                padding: 12px 16px;
                background: rgba(255, 255, 255, 0.025);
                border: 1px solid rgba(255, 255, 255, 0.06);
                border-radius: 10px;
              }
              .ol-spec-item {
                display: flex;
                flex-direction: column;
                gap: 3px;
              }
              .ol-spec-label {
                font-family: monospace;
                font-size: 10px;
                font-weight: 600;
                letter-spacing: 0.08em;
                color: rgba(255, 255, 255, 0.4);
                text-transform: uppercase;
              }
              .ol-spec-value {
                font-family: monospace;
                font-size: 13px;
                font-weight: 700;
                color: #ffffff;
              }
              .ol-swatch-apps {
                font-size: 12.5px;
                line-height: 1.5;
                color: rgba(255, 255, 255, 0.52);
              }
              .ol-swatch-apps strong {
                font-family: monospace;
                font-size: 10.5px;
                font-weight: 700;
                letter-spacing: 0.06em;
                color: rgba(255, 255, 255, 0.75);
                text-transform: uppercase;
                margin-right: 6px;
              }

              /* SECTION 4: PROJECT GALLERY */
              .ol-gallery-section {
                padding: 80px 0;
                border-bottom: 1px solid rgba(255, 255, 255, 0.08);
              }
              .ol-sec-kicker {
                font-family: monospace;
                font-size: 11.5px;
                font-weight: 700;
                letter-spacing: 0.12em;
                color: #caf280;
                text-transform: uppercase;
                margin-bottom: 10px;
                display: block;
              }
              .ol-sec-title {
                font-size: clamp(30px, 3.6vw, 46px);
                font-weight: 800;
                letter-spacing: -0.025em;
                line-height: 1.12;
                color: #ffffff;
                margin: 0 0 14px 0;
              }
              .ol-gallery-topbar {
                display: flex;
                align-items: flex-end;
                justify-content: space-between;
                margin-bottom: 36px;
                text-align: left;
              }
              .ol-gallery-ctrls {
                display: flex;
                align-items: center;
                gap: 10px;
              }
              .ol-gallery-btn {
                width: 44px;
                height: 44px;
                border-radius: 50%;
                background: #0f0f13;
                border: 1px solid rgba(255, 255, 255, 0.14);
                color: #ffffff;
                display: flex;
                align-items: center;
                justify-content: center;
                cursor: pointer;
                transition: all 0.2s ease;
              }
              .ol-gallery-btn:hover {
                background: #caf280;
                border-color: #caf280;
                color: #050505;
                transform: scale(1.06);
              }
              .ol-gallery-stage {
                border-radius: 20px;
                background: #0a0a0c;
                border: 1px solid rgba(255, 255, 255, 0.12);
                padding: 16px;
                box-shadow: 0 24px 60px rgba(0, 0, 0, 0.6);
              }
              .ol-gallery-img-frame {
                width: 100%;
                border-radius: 14px;
                overflow: hidden;
                background: #000;
                display: flex;
                align-items: center;
                justify-content: center;
              }
              .ol-gallery-img-frame img {
                width: 100%;
                height: auto;
                max-height: 720px;
                object-fit: contain;
                display: block;
              }
              .ol-gallery-caption {
                padding: 20px 8px 8px;
                display: flex;
                align-items: center;
                justify-content: space-between;
                flex-wrap: wrap;
                gap: 14px;
                text-align: left;
              }
              .ol-gallery-info h4 {
                font-size: 16px;
                font-weight: 700;
                color: #ffffff;
                margin: 0 0 4px 0;
              }
              .ol-gallery-info p {
                font-size: 13.5px;
                color: rgba(255, 255, 255, 0.6);
                margin: 0;
              }
              .ol-gallery-counter {
                font-family: monospace;
                font-size: 12px;
                font-weight: 700;
                color: #caf280;
                padding: 4px 12px;
                border-radius: 6px;
                background: rgba(202, 242, 128, 0.12);
                border: 1px solid rgba(202, 242, 128, 0.28);
              }

              /* SECTION 5: BOTTOM CTA ORB BOX */
              .ol-bottom-cta {
                max-width: 880px;
                margin: 80px auto 20px;
                padding: 60px 36px;
                background: rgba(10, 10, 14, 0.75);
                border: 1px solid rgba(255, 255, 255, 0.12);
                border-radius: 24px;
                text-align: center;
                position: relative;
                overflow: hidden;
              }
              .ol-bottom-cta-inner {
                position: relative;
                z-index: 2;
              }
              .ol-bottom-cta h3 {
                font-size: clamp(26px, 3.4vw, 38px);
                font-weight: 700;
                letter-spacing: -0.025em;
                color: #ffffff;
                margin: 0 0 16px 0;
              }
              .ol-bottom-cta h3 .serif-italic {
                font-family: var(--font-serif), 'Instrument Serif', serif;
                font-style: italic;
                font-weight: 400;
              }
              .ol-bottom-cta p {
                font-size: 16px;
                line-height: 1.65;
                color: rgba(255, 255, 255, 0.68);
                max-width: 600px;
                margin: 0 auto 30px;
              }
              .ol-cta-btn-row {
                display: flex;
                align-items: center;
                justify-content: center;
                gap: 14px;
                flex-wrap: wrap;
              }
              .ol-primary-cta {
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
              .ol-primary-cta:hover {
                background: #ff5a4a;
                transform: translateY(-2px);
                box-shadow: 0 10px 25px rgba(255, 69, 51, 0.45);
              }
              .ol-secondary-cta {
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
              .ol-secondary-cta:hover {
                background: rgba(255, 255, 255, 0.1);
                border-color: rgba(255, 255, 255, 0.25);
              }

              @media (max-width: 960px) {
                .ol-swatch-card {
                  grid-template-columns: 1fr;
                  gap: 20px;
                }
                .ol-swatch-box {
                  max-width: 140px;
                }
                .ol-swatch-specs-grid {
                  grid-template-columns: 1fr;
                }
              }

              @media (max-width: 640px) {
                .ol-page {
                  padding-top: 105px;
                  padding-bottom: 60px;
                }
                .ol-container {
                  padding: 0 16px;
                }
                .ol-spec-container {
                  padding: 24px 18px;
                }
                .ol-spec-topbar {
                  flex-direction: column;
                  align-items: flex-start;
                  gap: 8px;
                }
                .ol-bottom-cta {
                  padding: 40px 20px;
                }
                .ol-cta-btn-row a {
                  width: 100%;
                  justify-content: center;
                }
              }
            `,
          }}
        />

        <div className="ol-container">
          {/* Breadcrumb */}
          <Link href="/case-studies" className="ol-back-nav">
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
          <section className="ol-hero-frame">
            <div className="ol-hero-video-box">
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
                  src="/images/olympus1.png"
                  alt="Olympus Performance & Strength Club"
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
                color: "#CAF280",
                textTransform: "uppercase",
                marginBottom: "10px",
              }}
            >
              CONCEPT BUILD • FITNESS &amp; MEMBERSHIP PLATFORM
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
              Olympus Gym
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
              Built in-house as a UI and engineering concept for strength clubs and fitness brands, showing how we build fast, dark-mode membership sites with clear pricing and direct sign-up flows.
            </p>
          </div>

          {/* ========================================================
              SECTION 2: THE VISION
             ======================================================== */}
          <section className="ol-vision-section">
            <div className="ol-col-kicker">THE CONCEPT</div>
            <h2 className="ol-vision-title" style={{ textAlign: "left" }}>
              A HIGH-CONTRAST SITE FOR MODERN STRENGTH CLUBS.
            </h2>
            <p className="ol-vision-body">
              We built Olympus Gym as an in-house concept for fitness clubs and performance gyms. Most local gym websites look outdated, bury their pricing, and make joining harder than it needs to be. We designed a sharp, dark-mode interface on a #050505 near-black canvas with #CAF280 neon green accents, putting facility photography, bold typography, and tiered membership options front and center.
            </p>
          </section>

          {/* ========================================================
              SECTION 3: BRAND DESIGN SYSTEM SPEC
             ======================================================== */}
          <section className="ol-spec-section">
            <div className="ol-spec-container">
              <div className="ol-spec-topbar">
                <div className="ol-spec-heading-box">
                  <span className="ol-spec-kicker">SYSTEM SPEC // 01</span>
                  <h2 className="ol-spec-title">BRAND DESIGN SYSTEM</h2>
                </div>
                <div className="ol-spec-type">RGB / HEX / HSL</div>
              </div>

              <div className="ol-swatch-list">
                {/* Swatch 1: Olympus Neon Green */}
                <div className="ol-swatch-card">
                  <div
                    className="ol-swatch-box"
                    style={{ background: "#caf280" }}
                  />
                  <div className="ol-swatch-info">
                    <div className="ol-swatch-title-row">
                      <span className="ol-swatch-name">OLYMPUS NEON GREEN</span>
                      <span className="ol-swatch-role">
                        // PRIMARY ACCENT
                      </span>
                    </div>
                    <p className="ol-swatch-desc">
                      A bright lime-green accent used sparingly against the dark canvas to pull the eye straight to membership CTAs, active tabs, and pricing highlights.
                    </p>
                    <div className="ol-swatch-specs-grid">
                      <div className="ol-spec-item">
                        <span className="ol-spec-label">HEX CODE</span>
                        <span className="ol-spec-value">#CAF280</span>
                      </div>
                      <div className="ol-spec-item">
                        <span className="ol-spec-label">RGB SPEC</span>
                        <span className="ol-spec-value">rgb(202, 242, 128)</span>
                      </div>
                      <div className="ol-spec-item">
                        <span className="ol-spec-label">HSL VALUE</span>
                        <span className="ol-spec-value">hsl(81, 84%, 73%)</span>
                      </div>
                    </div>
                    <div className="ol-swatch-apps">
                      <strong>APPLICATIONS:</strong> Primary CTA buttons, active highlights, pricing badges, and interactive hover states.
                    </div>
                  </div>
                </div>

                {/* Swatch 2: Obsidian Deep Black */}
                <div className="ol-swatch-card">
                  <div
                    className="ol-swatch-box"
                    style={{
                      background: "#050505",
                      border: "1px solid rgba(255, 255, 255, 0.16)",
                    }}
                  />
                  <div className="ol-swatch-info">
                    <div className="ol-swatch-title-row">
                      <span className="ol-swatch-name">OBSIDIAN DEEP BLACK</span>
                      <span className="ol-swatch-role">
                        // LAYOUT SCAFFOLD BASE
                      </span>
                    </div>
                    <p className="ol-swatch-desc">
                      A near-black base that anchors the dark-mode layout, keeping bold typography, gym photography, and neon green buttons crisp and easy to scan.
                    </p>
                    <div className="ol-swatch-specs-grid">
                      <div className="ol-spec-item">
                        <span className="ol-spec-label">HEX CODE</span>
                        <span className="ol-spec-value">#050505</span>
                      </div>
                      <div className="ol-spec-item">
                        <span className="ol-spec-label">RGB SPEC</span>
                        <span className="ol-spec-value">rgb(5, 5, 5)</span>
                      </div>
                      <div className="ol-spec-item">
                        <span className="ol-spec-label">HSL VALUE</span>
                        <span className="ol-spec-value">hsl(0, 0%, 2%)</span>
                      </div>
                    </div>
                    <div className="ol-swatch-apps">
                      <strong>APPLICATIONS:</strong> Primary page background, section wrappers, header grids, and card surfaces.
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* ========================================================
              SECTION 4: VISUAL SHOWCASE / PROJECT GALLERY
             ======================================================== */}
          <section className="ol-gallery-section">
            <div className="ol-gallery-topbar">
              <div>
                <span className="ol-sec-kicker">VISUAL SHOWCASE</span>
                <h2 className="ol-sec-title" style={{ margin: 0 }}>
                  PROJECT GALLERY
                </h2>
              </div>

              <div className="ol-gallery-ctrls">
                <button
                  type="button"
                  className="ol-gallery-btn"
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
                  className="ol-gallery-btn"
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

            <div className="ol-gallery-stage">
              <div className="ol-gallery-img-frame">
                <img
                  src={galleryImages[activeGalleryIdx].src}
                  alt={galleryImages[activeGalleryIdx].title}
                />
              </div>

              <div className="ol-gallery-caption">
                <div className="ol-gallery-info">
                  <h4>{galleryImages[activeGalleryIdx].title}</h4>
                  <p>{galleryImages[activeGalleryIdx].caption}</p>
                </div>
                <div className="ol-gallery-counter">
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
