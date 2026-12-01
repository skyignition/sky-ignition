"use client";

import { useState } from "react";
import Link from "next/link";
import MoreCaseStudies from "@/components/MoreCaseStudies";
import { SvgSprites, Navbar, Footer, ChatWidget } from "@/components";

export default function ChronosCaseStudyPage() {
  const [videoSrc, setVideoSrc] = useState("/videos/chronos.mp4");
  const [videoError, setVideoError] = useState(false);
  const [activeGalleryIdx, setActiveGalleryIdx] = useState(0);

  const galleryImages = [
    {
      src: "/images/chronos1.png",
      title: "Chronos Luxury Timepiece Vault & Consignment Storefront",
      caption:
        "High-net-worth luxury watch e-commerce experience featuring #e84135 signature red CTAs on a #0d0c0c deep obsidian canvas.",
    },
    {
      src: "/images/chronos-main.png",
      title: "Curated Watch Inventory, Consignment & Valuation Intake",
      caption:
        "Full-screen vault layout showcasing certified luxury timepieces, editorial framing, and direct appraisal booking.",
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

      <main className="ch-page">
        <style
          dangerouslySetInnerHTML={{
            __html: `
              .ch-page {
                background: #0d0c0c;
                color: #ffffff;
                font-family: var(--font-main), 'Satoshi', sans-serif;
                min-height: 100vh;
                padding-top: 130px;
                padding-bottom: 90px;
                overflow-x: hidden;
              }
              .ch-container {
                max-width: 1220px;
                margin: 0 auto;
                padding: 0 24px;
              }

              /* Breadcrumb & Navigation */
              .ch-back-nav {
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
              .ch-back-nav:hover {
                color: #e84135;
              }
              .ch-back-nav svg {
                transition: transform 0.2s ease;
              }
              .ch-back-nav:hover svg {
                transform: translateX(-3px);
              }

              /* SECTION 1: TOP HERO VIDEO FRAME */
              .ch-hero-frame {
                border-radius: 24px;
                background: #0a0909;
                border: 1px solid rgba(255, 255, 255, 0.12);
                overflow: hidden;
                box-shadow: 0 28px 70px rgba(0, 0, 0, 0.75), 0 0 50px rgba(232, 65, 53, 0.08);
                margin-bottom: 72px;
              }
              .ch-hero-video-box {
                position: relative;
                background: #000000;
                display: flex;
                align-items: center;
                justify-content: center;
                overflow: hidden;
                width: 100%;
                aspect-ratio: 16 / 9;
              }
              .ch-hero-video-box img,
              .ch-hero-video-box video {
                width: 100%;
                height: 100%;
                object-fit: cover;
                display: block;
              }

              /* SECTION 2: THE VISION */
              .ch-vision-section {
                padding: 48px 0 72px;
                border-bottom: 1px solid rgba(255, 255, 255, 0.08);
                text-align: left;
              }
              .ch-col-kicker {
                display: flex;
                align-items: center;
                gap: 8px;
                font-size: 12px;
                font-weight: 700;
                letter-spacing: 0.12em;
                text-transform: uppercase;
                color: #e84135;
                margin-bottom: 18px;
              }
              .ch-col-kicker::before {
                content: "";
                display: inline-block;
                width: 18px;
                height: 2px;
                background: #e84135;
              }
              .ch-vision-title {
                font-size: clamp(30px, 3.8vw, 48px);
                font-weight: 800;
                letter-spacing: -0.025em;
                line-height: 1.12;
                color: #ffffff;
                margin: 0 0 22px 0;
              }
              .ch-vision-body {
                font-size: 17px;
                line-height: 1.75;
                color: rgba(255, 255, 255, 0.74);
                max-width: 860px;
                margin: 0;
              }

              /* SECTION 3: BRAND DESIGN SYSTEM SPEC */
              .ch-spec-section {
                padding: 80px 0;
                border-bottom: 1px solid rgba(255, 255, 255, 0.08);
              }
              .ch-spec-container {
                background: #090808;
                border: 1px solid rgba(255, 255, 255, 0.12);
                border-radius: 24px;
                padding: 40px;
                box-shadow: 0 20px 50px rgba(0, 0, 0, 0.5);
              }
              .ch-spec-topbar {
                display: flex;
                align-items: flex-end;
                justify-content: space-between;
                margin-bottom: 36px;
                border-bottom: 1px solid rgba(255, 255, 255, 0.08);
                padding-bottom: 20px;
              }
              .ch-spec-heading-box {
                text-align: left;
              }
              .ch-spec-kicker {
                font-family: monospace;
                font-size: 11.5px;
                font-weight: 700;
                letter-spacing: 0.1em;
                color: #e84135;
                margin-bottom: 6px;
                display: block;
              }
              .ch-spec-title {
                font-size: clamp(24px, 2.8vw, 36px);
                font-weight: 800;
                letter-spacing: -0.02em;
                color: #ffffff;
                margin: 0;
              }
              .ch-spec-type {
                font-family: monospace;
                font-size: 11.5px;
                font-weight: 600;
                letter-spacing: 0.1em;
                color: rgba(255, 255, 255, 0.4);
              }

              /* Swatch Cards Stack */
              .ch-swatch-list {
                display: flex;
                flex-direction: column;
                gap: 24px;
              }
              .ch-swatch-card {
                display: grid;
                grid-template-columns: 180px 1fr;
                gap: 32px;
                background: #0d0c0c;
                border: 1px solid rgba(255, 255, 255, 0.08);
                border-radius: 18px;
                padding: 26px;
                align-items: center;
                text-align: left;
                transition: border-color 0.2s ease, transform 0.2s ease;
              }
              .ch-swatch-card:hover {
                border-color: rgba(232, 65, 53, 0.35);
                transform: translateY(-2px);
              }
              .ch-swatch-box {
                width: 100%;
                aspect-ratio: 1;
                border-radius: 16px;
                box-shadow: inset 0 0 0 1px rgba(255, 255, 255, 0.12);
              }
              .ch-swatch-info {
                display: flex;
                flex-direction: column;
                gap: 12px;
              }
              .ch-swatch-title-row {
                display: flex;
                align-items: baseline;
                gap: 10px;
                flex-wrap: wrap;
              }
              .ch-swatch-name {
                font-size: 19px;
                font-weight: 800;
                letter-spacing: 0.02em;
                color: #ffffff;
              }
              .ch-swatch-role {
                font-family: monospace;
                font-size: 11px;
                font-weight: 700;
                letter-spacing: 0.08em;
                color: #e84135;
                text-transform: uppercase;
              }
              .ch-swatch-desc {
                font-size: 14px;
                line-height: 1.6;
                color: rgba(255, 255, 255, 0.65);
                margin: 0;
              }
              .ch-swatch-specs-grid {
                display: grid;
                grid-template-columns: repeat(3, 1fr);
                gap: 14px;
                padding: 12px 16px;
                background: rgba(255, 255, 255, 0.025);
                border: 1px solid rgba(255, 255, 255, 0.06);
                border-radius: 10px;
              }
              .ch-spec-item {
                display: flex;
                flex-direction: column;
                gap: 3px;
              }
              .ch-spec-label {
                font-family: monospace;
                font-size: 10px;
                font-weight: 600;
                letter-spacing: 0.08em;
                color: rgba(255, 255, 255, 0.4);
                text-transform: uppercase;
              }
              .ch-spec-value {
                font-family: monospace;
                font-size: 13px;
                font-weight: 700;
                color: #ffffff;
              }
              .ch-swatch-apps {
                font-size: 12.5px;
                line-height: 1.5;
                color: rgba(255, 255, 255, 0.52);
              }
              .ch-swatch-apps strong {
                font-family: monospace;
                font-size: 10.5px;
                font-weight: 700;
                letter-spacing: 0.06em;
                color: rgba(255, 255, 255, 0.75);
                text-transform: uppercase;
                margin-right: 6px;
              }

              /* SECTION 4: PROJECT GALLERY */
              .ch-gallery-section {
                padding: 80px 0;
                border-bottom: 1px solid rgba(255, 255, 255, 0.08);
              }
              .ch-sec-kicker {
                font-family: monospace;
                font-size: 11.5px;
                font-weight: 700;
                letter-spacing: 0.12em;
                color: #e84135;
                text-transform: uppercase;
                margin-bottom: 10px;
                display: block;
              }
              .ch-sec-title {
                font-size: clamp(30px, 3.6vw, 46px);
                font-weight: 800;
                letter-spacing: -0.025em;
                line-height: 1.12;
                color: #ffffff;
                margin: 0 0 14px 0;
              }
              .ch-gallery-topbar {
                display: flex;
                align-items: flex-end;
                justify-content: space-between;
                margin-bottom: 36px;
                text-align: left;
              }
              .ch-gallery-ctrls {
                display: flex;
                align-items: center;
                gap: 10px;
              }
              .ch-gallery-btn {
                width: 44px;
                height: 44px;
                border-radius: 50%;
                background: #141212;
                border: 1px solid rgba(255, 255, 255, 0.14);
                color: #ffffff;
                display: flex;
                align-items: center;
                justify-content: center;
                cursor: pointer;
                transition: all 0.2s ease;
              }
              .ch-gallery-btn:hover {
                background: #e84135;
                border-color: #e84135;
                transform: scale(1.06);
              }
              .ch-gallery-stage {
                border-radius: 20px;
                background: #090808;
                border: 1px solid rgba(255, 255, 255, 0.12);
                padding: 16px;
                box-shadow: 0 24px 60px rgba(0, 0, 0, 0.6);
              }
              .ch-gallery-img-frame {
                width: 100%;
                border-radius: 14px;
                overflow: hidden;
                background: #000;
                display: flex;
                align-items: center;
                justify-content: center;
              }
              .ch-gallery-img-frame img {
                width: 100%;
                height: auto;
                max-height: 720px;
                object-fit: contain;
                display: block;
              }
              .ch-gallery-caption {
                padding: 20px 8px 8px;
                display: flex;
                align-items: center;
                justify-content: space-between;
                flex-wrap: wrap;
                gap: 14px;
                text-align: left;
              }
              .ch-gallery-info h4 {
                font-size: 16px;
                font-weight: 700;
                color: #ffffff;
                margin: 0 0 4px 0;
              }
              .ch-gallery-info p {
                font-size: 13.5px;
                color: rgba(255, 255, 255, 0.6);
                margin: 0;
              }
              .ch-gallery-counter {
                font-family: monospace;
                font-size: 12px;
                font-weight: 700;
                color: #e84135;
                padding: 4px 12px;
                border-radius: 6px;
                background: rgba(232, 65, 53, 0.12);
                border: 1px solid rgba(232, 65, 53, 0.28);
              }

              /* SECTION 5: BOTTOM CTA ORB BOX */
              .ch-bottom-cta {
                max-width: 880px;
                margin: 80px auto 20px;
                padding: 60px 36px;
                background: rgba(13, 12, 12, 0.8);
                border: 1px solid rgba(255, 255, 255, 0.12);
                border-radius: 24px;
                text-align: center;
                position: relative;
                overflow: hidden;
              }
              .ch-bottom-cta-inner {
                position: relative;
                z-index: 2;
              }
              .ch-bottom-cta h3 {
                font-size: clamp(26px, 3.4vw, 38px);
                font-weight: 700;
                letter-spacing: -0.025em;
                color: #ffffff;
                margin: 0 0 16px 0;
              }
              .ch-bottom-cta h3 .serif-italic {
                font-family: var(--font-serif), 'Instrument Serif', serif;
                font-style: italic;
                font-weight: 400;
              }
              .ch-bottom-cta p {
                font-size: 16px;
                line-height: 1.65;
                color: rgba(255, 255, 255, 0.68);
                max-width: 600px;
                margin: 0 auto 30px;
              }
              .ch-cta-btn-row {
                display: flex;
                align-items: center;
                justify-content: center;
                gap: 14px;
                flex-wrap: wrap;
              }
              .ch-primary-cta {
                display: inline-flex;
                align-items: center;
                gap: 8px;
                background: #e84135;
                color: #ffffff;
                font-size: 15px;
                font-weight: 700;
                padding: 13px 28px;
                border-radius: 10px;
                text-decoration: none;
                transition: all 0.2s ease;
                box-shadow: 0 6px 20px rgba(232, 65, 53, 0.35);
              }
              .ch-primary-cta:hover {
                background: #f05247;
                transform: translateY(-2px);
                box-shadow: 0 10px 25px rgba(232, 65, 53, 0.45);
              }
              .ch-secondary-cta {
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
              .ch-secondary-cta:hover {
                background: rgba(255, 255, 255, 0.1);
                border-color: rgba(255, 255, 255, 0.25);
              }

              @media (max-width: 960px) {
                .ch-swatch-card {
                  grid-template-columns: 1fr;
                  gap: 20px;
                }
                .ch-swatch-box {
                  max-width: 140px;
                }
                .ch-swatch-specs-grid {
                  grid-template-columns: 1fr;
                }
              }

              @media (max-width: 640px) {
                .ch-page {
                  padding-top: 105px;
                  padding-bottom: 60px;
                }
                .ch-container {
                  padding: 0 16px;
                }
                .ch-spec-container {
                  padding: 24px 18px;
                }
                .ch-spec-topbar {
                  flex-direction: column;
                  align-items: flex-start;
                  gap: 8px;
                }
                .ch-bottom-cta {
                  padding: 40px 20px;
                }
                .ch-cta-btn-row a {
                  width: 100%;
                  justify-content: center;
                }
              }
            `,
          }}
        />

        <div className="ch-container">
          {/* Breadcrumb */}
          <Link href="/case-studies" className="ch-back-nav">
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
          <section className="ch-hero-frame">
            <div className="ch-hero-video-box">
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
                  src="/images/chronos1.png"
                  alt="Chronos Luxury Timepiece Storefront"
                />
              )}
            </div>
          </section>

          {/* ========================================================
              SECTION 2: THE VISION
             ======================================================== */}
          <section className="ch-vision-section">
            <div className="ch-col-kicker">THE VISION</div>
            <h1 className="ch-vision-title">
              Timeless Elegance Meets Modern E-Commerce
            </h1>
            <p className="ch-vision-body">
              I designed and engineered this digital storefront specifically for
              high-end luxury watch sellers. The goal was to break away from
              traditional, cluttered retail templates and create an immersive,
              premium experience. Utilizing a bold #e84135 primary red to draw
              focus to calls-to-action against a sleek, deep #0d0c0c dark
              background, the interface exudes exclusivity. It allows the
              intricate details of premium timepieces to shine through
              high-definition visual layouts and seamless interactive product
              galleries.
            </p>
          </section>

          {/* ========================================================
              SECTION 3: BRAND DESIGN SYSTEM SPEC
             ======================================================== */}
          <section className="ch-spec-section">
            <div className="ch-spec-container">
              <div className="ch-spec-topbar">
                <div className="ch-spec-heading-box">
                  <span className="ch-spec-kicker">SYSTEM SPEC // 01</span>
                  <h2 className="ch-spec-title">BRAND DESIGN SYSTEM</h2>
                </div>
                <div className="ch-spec-type">RGB / HEX / HSL</div>
              </div>

              <div className="ch-swatch-list">
                {/* Swatch 1: Chronos Signature Red */}
                <div className="ch-swatch-card">
                  <div
                    className="ch-swatch-box"
                    style={{ background: "#e84135" }}
                  />
                  <div className="ch-swatch-info">
                    <div className="ch-swatch-title-row">
                      <span className="ch-swatch-name">
                        CHRONOS SIGNATURE RED
                      </span>
                      <span className="ch-swatch-role">
                        // PRIMARY ACTION ACCENT
                      </span>
                    </div>
                    <p className="ch-swatch-desc">
                      A bold #e84135 primary red that serves to immediately draw
                      attention against the dark background. It energizes the
                      luxury shopping experience and drives focus directly to
                      add-to-cart actions.
                    </p>
                    <div className="ch-swatch-specs-grid">
                      <div className="ch-spec-item">
                        <span className="ch-spec-label">HEX CODE</span>
                        <span className="ch-spec-value">#e84135</span>
                      </div>
                      <div className="ch-spec-item">
                        <span className="ch-spec-label">RGB SPEC</span>
                        <span className="ch-spec-value">rgb(232, 65, 53)</span>
                      </div>
                      <div className="ch-spec-item">
                        <span className="ch-spec-label">HSL VALUE</span>
                        <span className="ch-spec-value">hsl(4, 78%, 56%)</span>
                      </div>
                    </div>
                    <div className="ch-swatch-apps">
                      <strong>APPLICATIONS:</strong> High-converting CTAs,
                      active highlights, key brand accents, and dynamic
                      triggers.
                    </div>
                  </div>
                </div>

                {/* Swatch 2: Deep Obsidian Base */}
                <div className="ch-swatch-card">
                  <div
                    className="ch-swatch-box"
                    style={{
                      background: "#0d0c0c",
                      border: "1px solid rgba(255, 255, 255, 0.16)",
                    }}
                  />
                  <div className="ch-swatch-info">
                    <div className="ch-swatch-title-row">
                      <span className="ch-swatch-name">DEEP OBSIDIAN BASE</span>
                      <span className="ch-swatch-role">
                        // LAYOUT SCAFFOLD CANVAS
                      </span>
                    </div>
                    <p className="ch-swatch-desc">
                      A sophisticated, deep #0d0c0c dark tone that forms the
                      luxurious backbone of the interface. It allows the
                      intricate metallic and glass details of premium watches to
                      stand out magnificently.
                    </p>
                    <div className="ch-swatch-specs-grid">
                      <div className="ch-spec-item">
                        <span className="ch-spec-label">HEX CODE</span>
                        <span className="ch-spec-value">#0d0c0c</span>
                      </div>
                      <div className="ch-spec-item">
                        <span className="ch-spec-label">RGB SPEC</span>
                        <span className="ch-spec-value">rgb(13, 12, 12)</span>
                      </div>
                      <div className="ch-spec-item">
                        <span className="ch-spec-label">HSL VALUE</span>
                        <span className="ch-spec-value">hsl(0, 4%, 5%)</span>
                      </div>
                    </div>
                    <div className="ch-swatch-apps">
                      <strong>APPLICATIONS:</strong> Primary background canvas,
                      structural cards, and high-contrast foundations.
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* ========================================================
              SECTION 4: VISUAL SHOWCASE / PROJECT GALLERY
             ======================================================== */}
          <section className="ch-gallery-section">
            <div className="ch-gallery-topbar">
              <div>
                <span className="ch-sec-kicker">VISUAL SHOWCASE</span>
                <h2 className="ch-sec-title" style={{ margin: 0 }}>
                  PROJECT GALLERY
                </h2>
              </div>

              <div className="ch-gallery-ctrls">
                <button
                  type="button"
                  className="ch-gallery-btn"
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
                  className="ch-gallery-btn"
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

            <div className="ch-gallery-stage">
              <div className="ch-gallery-img-frame">
                <img
                  src={galleryImages[activeGalleryIdx].src}
                  alt={galleryImages[activeGalleryIdx].title}
                />
              </div>

              <div className="ch-gallery-caption">
                <div className="ch-gallery-info">
                  <h4>{galleryImages[activeGalleryIdx].title}</h4>
                  <p>{galleryImages[activeGalleryIdx].caption}</p>
                </div>
                <div className="ch-gallery-counter">
                  0{activeGalleryIdx + 1} / 0{galleryImages.length}
                </div>
              </div>
            </div>
          </section>

          {/* ========================================================
              SECTION 5: BOTTOM ORB CTA BANNER
             ======================================================== */}
          <section className="ch-bottom-cta">
            <div className="ch-bottom-cta-inner">
              <h3>
                Need a High-Converting Engine Like This For{" "}
                <span className="serif-italic">Your Clients?</span>
              </h3>
              <p>
                Talk directly with Faizan &amp; Talha at Sky Ignition Labs. We
                engineer production Next.js websites, luxury e-commerce
                storefronts, and custom web platforms under your agency brand.
              </p>
              <div className="ch-cta-btn-row">
                <Link href="/#contact" className="ch-primary-cta">
                  <span>Book a 30-Minute Partner Call</span>
                  <span>→</span>
                </Link>
                <Link href="/case-studies" className="ch-secondary-cta">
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
