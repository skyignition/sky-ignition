"use client";

import { useState } from "react";
import Link from "next/link";
import MoreCaseStudies from "@/components/MoreCaseStudies";
import { SvgSprites, Navbar, Footer, ChatWidget } from "@/components";

export default function FurniroCaseStudyPage() {
  const [videoSrc, setVideoSrc] = useState("/videos/furniro.mp4");
  const [videoError, setVideoError] = useState(false);
  const [activeGalleryIdx, setActiveGalleryIdx] = useState(0);

  const galleryImages = [
    {
      src: "/images/furniro1.png",
      title: "Furniro: Modern Furniture E-Commerce Storefront",
      caption:
        "Pixel-accurate Figma-to-Tailwind CSS e-commerce concept featuring #B88F30 gold accents and #FAF3EB soft ivory product cards.",
    },
    {
      src: "/images/furniro-main.png",
      title: "Room Inspiration Grid & Responsive Product Catalog",
      caption:
        "Clean editorial e-commerce layout with category filtering, hover quick-actions, and mobile-first Tailwind grid architecture.",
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

      <main className="fn-page">
        <style
          dangerouslySetInnerHTML={{
            __html: `
              .fn-page {
                background: #000000;
                color: #ffffff;
                font-family: var(--font-main), 'Satoshi', sans-serif;
                min-height: 100vh;
                padding-top: 130px;
                padding-bottom: 90px;
                overflow-x: hidden;
              }
              .fn-container {
                max-width: 1220px;
                margin: 0 auto;
                padding: 0 24px;
              }

              /* Breadcrumb & Navigation */
              .fn-back-nav {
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
              .fn-back-nav:hover {
                color: #b88f30;
              }
              .fn-back-nav svg {
                transition: transform 0.2s ease;
              }
              .fn-back-nav:hover svg {
                transform: translateX(-3px);
              }

              /* SECTION 1: TOP HERO VIDEO FRAME */
              .fn-hero-frame {
                border-radius: 24px;
                background: #0a0a0c;
                border: 1px solid rgba(255, 255, 255, 0.12);
                overflow: hidden;
                box-shadow: 0 28px 70px rgba(0, 0, 0, 0.75), 0 0 50px rgba(184, 143, 48, 0.08);
                margin-bottom: 72px;
              }
              .fn-hero-video-box {
                position: relative;
                background: #000000;
                display: flex;
                align-items: center;
                justify-content: center;
                overflow: hidden;
                width: 100%;
                aspect-ratio: 16 / 9;
              }
              .fn-hero-video-box img,
              .fn-hero-video-box video {
                width: 100%;
                height: 100%;
                object-fit: cover;
                display: block;
              }

              /* SECTION 2: THE VISION */
              .fn-vision-section {
                padding: 48px 0 72px;
                border-bottom: 1px solid rgba(255, 255, 255, 0.08);
                text-align: left;
              }
              .fn-col-kicker {
                display: flex;
                align-items: center;
                gap: 8px;
                font-size: 12px;
                font-weight: 700;
                letter-spacing: 0.12em;
                text-transform: uppercase;
                color: #b88f30;
                margin-bottom: 18px;
              }
              .fn-col-kicker::before {
                content: "";
                display: inline-block;
                width: 18px;
                height: 2px;
                background: #b88f30;
              }
              .fn-vision-title {
                font-size: clamp(30px, 3.8vw, 48px);
                font-weight: 800;
                letter-spacing: -0.025em;
                line-height: 1.12;
                color: #ffffff;
                margin: 0 0 22px 0;
              }
              .fn-vision-body {
                font-size: 17px;
                line-height: 1.75;
                color: rgba(255, 255, 255, 0.74);
                max-width: 840px;
                margin: 0;
              }

              /* SECTION 3: BRAND DESIGN SYSTEM SPEC */
              .fn-spec-section {
                padding: 80px 0;
                border-bottom: 1px solid rgba(255, 255, 255, 0.08);
              }
              .fn-spec-container {
                background: #0a0a0c;
                border: 1px solid rgba(255, 255, 255, 0.12);
                border-radius: 24px;
                padding: 40px;
                box-shadow: 0 20px 50px rgba(0, 0, 0, 0.5);
              }
              .fn-spec-topbar {
                display: flex;
                align-items: flex-end;
                justify-content: space-between;
                margin-bottom: 36px;
                border-bottom: 1px solid rgba(255, 255, 255, 0.08);
                padding-bottom: 20px;
              }
              .fn-spec-heading-box {
                text-align: left;
              }
              .fn-spec-kicker {
                font-family: monospace;
                font-size: 11.5px;
                font-weight: 700;
                letter-spacing: 0.1em;
                color: #b88f30;
                margin-bottom: 6px;
                display: block;
              }
              .fn-spec-title {
                font-size: clamp(24px, 2.8vw, 36px);
                font-weight: 800;
                letter-spacing: -0.02em;
                color: #ffffff;
                margin: 0;
              }
              .fn-spec-type {
                font-family: monospace;
                font-size: 11.5px;
                font-weight: 600;
                letter-spacing: 0.1em;
                color: rgba(255, 255, 255, 0.4);
              }

              /* Swatch Cards Stack */
              .fn-swatch-list {
                display: flex;
                flex-direction: column;
                gap: 24px;
              }
              .fn-swatch-card {
                display: grid;
                grid-template-columns: 180px 1fr;
                gap: 32px;
                background: #060608;
                border: 1px solid rgba(255, 255, 255, 0.08);
                border-radius: 18px;
                padding: 26px;
                align-items: center;
                text-align: left;
                transition: border-color 0.2s ease, transform 0.2s ease;
              }
              .fn-swatch-card:hover {
                border-color: rgba(184, 143, 48, 0.35);
                transform: translateY(-2px);
              }
              .fn-swatch-box {
                width: 100%;
                aspect-ratio: 1;
                border-radius: 16px;
                box-shadow: inset 0 0 0 1px rgba(255, 255, 255, 0.12);
              }
              .fn-swatch-info {
                display: flex;
                flex-direction: column;
                gap: 12px;
              }
              .fn-swatch-title-row {
                display: flex;
                align-items: baseline;
                gap: 10px;
                flex-wrap: wrap;
              }
              .fn-swatch-name {
                font-size: 19px;
                font-weight: 800;
                letter-spacing: 0.02em;
                color: #ffffff;
              }
              .fn-swatch-role {
                font-family: monospace;
                font-size: 11px;
                font-weight: 700;
                letter-spacing: 0.08em;
                color: #b88f30;
                text-transform: uppercase;
              }
              .fn-swatch-desc {
                font-size: 14px;
                line-height: 1.6;
                color: rgba(255, 255, 255, 0.65);
                margin: 0;
              }
              .fn-swatch-specs-grid {
                display: grid;
                grid-template-columns: repeat(3, 1fr);
                gap: 14px;
                padding: 12px 16px;
                background: rgba(255, 255, 255, 0.025);
                border: 1px solid rgba(255, 255, 255, 0.06);
                border-radius: 10px;
              }
              .fn-spec-item {
                display: flex;
                flex-direction: column;
                gap: 3px;
              }
              .fn-spec-label {
                font-family: monospace;
                font-size: 10px;
                font-weight: 600;
                letter-spacing: 0.08em;
                color: rgba(255, 255, 255, 0.4);
                text-transform: uppercase;
              }
              .fn-spec-value {
                font-family: monospace;
                font-size: 13px;
                font-weight: 700;
                color: #ffffff;
              }
              .fn-swatch-apps {
                font-size: 12.5px;
                line-height: 1.5;
                color: rgba(255, 255, 255, 0.52);
              }
              .fn-swatch-apps strong {
                font-family: monospace;
                font-size: 10.5px;
                font-weight: 700;
                letter-spacing: 0.06em;
                color: rgba(255, 255, 255, 0.75);
                text-transform: uppercase;
                margin-right: 6px;
              }

              /* SECTION 4: PROJECT GALLERY */
              .fn-gallery-section {
                padding: 80px 0;
                border-bottom: 1px solid rgba(255, 255, 255, 0.08);
              }
              .fn-sec-kicker {
                font-family: monospace;
                font-size: 11.5px;
                font-weight: 700;
                letter-spacing: 0.12em;
                color: #b88f30;
                text-transform: uppercase;
                margin-bottom: 10px;
                display: block;
              }
              .fn-sec-title {
                font-size: clamp(30px, 3.6vw, 46px);
                font-weight: 800;
                letter-spacing: -0.025em;
                line-height: 1.12;
                color: #ffffff;
                margin: 0 0 14px 0;
              }
              .fn-gallery-topbar {
                display: flex;
                align-items: flex-end;
                justify-content: space-between;
                margin-bottom: 36px;
                text-align: left;
              }
              .fn-gallery-ctrls {
                display: flex;
                align-items: center;
                gap: 10px;
              }
              .fn-gallery-btn {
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
              .fn-gallery-btn:hover {
                background: #b88f30;
                border-color: #b88f30;
                color: #000000;
                transform: scale(1.06);
              }
              .fn-gallery-stage {
                border-radius: 20px;
                background: #0a0a0c;
                border: 1px solid rgba(255, 255, 255, 0.12);
                padding: 16px;
                box-shadow: 0 24px 60px rgba(0, 0, 0, 0.6);
              }
              .fn-gallery-img-frame {
                width: 100%;
                border-radius: 14px;
                overflow: hidden;
                background: #000;
                display: flex;
                align-items: center;
                justify-content: center;
              }
              .fn-gallery-img-frame img {
                width: 100%;
                height: auto;
                max-height: 720px;
                object-fit: contain;
                display: block;
              }
              .fn-gallery-caption {
                padding: 20px 8px 8px;
                display: flex;
                align-items: center;
                justify-content: space-between;
                flex-wrap: wrap;
                gap: 14px;
                text-align: left;
              }
              .fn-gallery-info h4 {
                font-size: 16px;
                font-weight: 700;
                color: #ffffff;
                margin: 0 0 4px 0;
              }
              .fn-gallery-info p {
                font-size: 13.5px;
                color: rgba(255, 255, 255, 0.6);
                margin: 0;
              }
              .fn-gallery-counter {
                font-family: monospace;
                font-size: 12px;
                font-weight: 700;
                color: #b88f30;
                padding: 4px 12px;
                border-radius: 6px;
                background: rgba(184, 143, 48, 0.12);
                border: 1px solid rgba(184, 143, 48, 0.28);
              }

              /* SECTION 5: BOTTOM CTA ORB BOX */
              .fn-bottom-cta {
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
              .fn-bottom-cta-inner {
                position: relative;
                z-index: 2;
              }
              .fn-bottom-cta h3 {
                font-size: clamp(26px, 3.4vw, 38px);
                font-weight: 700;
                letter-spacing: -0.025em;
                color: #ffffff;
                margin: 0 0 16px 0;
              }
              .fn-bottom-cta h3 .serif-italic {
                font-family: var(--font-serif), 'Instrument Serif', serif;
                font-style: italic;
                font-weight: 400;
              }
              .fn-bottom-cta p {
                font-size: 16px;
                line-height: 1.65;
                color: rgba(255, 255, 255, 0.68);
                max-width: 600px;
                margin: 0 auto 30px;
              }
              .fn-cta-btn-row {
                display: flex;
                align-items: center;
                justify-content: center;
                gap: 14px;
                flex-wrap: wrap;
              }
              .fn-primary-cta {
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
              .fn-primary-cta:hover {
                background: #ff5a4a;
                transform: translateY(-2px);
                box-shadow: 0 10px 25px rgba(255, 69, 51, 0.45);
              }
              .fn-secondary-cta {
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
              .fn-secondary-cta:hover {
                background: rgba(255, 255, 255, 0.1);
                border-color: rgba(255, 255, 255, 0.25);
              }

              @media (max-width: 960px) {
                .fn-swatch-card {
                  grid-template-columns: 1fr;
                  gap: 20px;
                }
                .fn-swatch-box {
                  max-width: 140px;
                }
                .fn-swatch-specs-grid {
                  grid-template-columns: 1fr;
                }
              }

              @media (max-width: 640px) {
                .fn-page {
                  padding-top: 105px;
                  padding-bottom: 60px;
                }
                .fn-container {
                  padding: 0 16px;
                }
                .fn-spec-container {
                  padding: 24px 18px;
                }
                .fn-spec-topbar {
                  flex-direction: column;
                  align-items: flex-start;
                  gap: 8px;
                }
                .fn-bottom-cta {
                  padding: 40px 20px;
                }
                .fn-cta-btn-row a {
                  width: 100%;
                  justify-content: center;
                }
              }
            `,
          }}
        />

        <div className="fn-container">
          {/* Breadcrumb */}
          <Link href="/case-studies" className="fn-back-nav">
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
          <section className="fn-hero-frame">
            <div className="fn-hero-video-box">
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
                  src="/images/furniro1.png"
                  alt="Furniro E-Commerce Storefront"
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
                color: "#B88F30",
                textTransform: "uppercase",
                marginBottom: "10px",
              }}
            >
              CONCEPT BUILD • FURNITURE E-COMMERCE STOREFRONT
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
              Furniro Furniture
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
              Built in-house as a UI and engineering concept for modern furniture retailers, demonstrating clean, responsive Figma-to-code execution in Next.js and Tailwind CSS.
            </p>
          </div>

          {/* ========================================================
              SECTION 2: THE VISION
             ======================================================== */}
          <section className="fn-vision-section">
            <div className="fn-col-kicker">THE CONCEPT</div>
            <h2 className="fn-vision-title" style={{ textAlign: "left" }}>
              PIXEL-ACCURATE FIGMA TO RESPONSIVE CODE.
            </h2>
            <p className="fn-vision-body">
              We built Furniro as an in-house e-commerce concept to show how cleanly we translate detailed Figma designs into production-ready code. Hand-coded with Tailwind CSS and Next.js without bloated templates or page builders, the storefront stays fast and fully responsive across desktop, tablet, and mobile screens while keeping product browsing clean and uncluttered.
            </p>
            <div
              style={{
                marginTop: "18px",
                padding: "14px 16px",
                borderRadius: "10px",
                background: "rgba(255, 255, 255, 0.03)",
                border: "1px solid rgba(255, 255, 255, 0.1)",
                fontSize: "13.5px",
                lineHeight: 1.6,
                color: "rgba(255, 255, 255, 0.78)",
                maxWidth: "760px",
              }}
            >
              <strong style={{ color: "#ffffff" }}>Live Demo Note:</strong> You can explore the live interactive build here:{" "}
              <a
                href="https://labs-store-next.vercel.app/"
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  color: "#B88F30",
                  fontWeight: 600,
                  textDecoration: "underline",
                }}
              >
                https://labs-store-next.vercel.app/
              </a>
            </div>
          </section>

          {/* ========================================================
              SECTION 3: BRAND DESIGN SYSTEM SPEC
             ======================================================== */}
          <section className="fn-spec-section">
            <div className="fn-spec-container">
              <div className="fn-spec-topbar">
                <div className="fn-spec-heading-box">
                  <span className="fn-spec-kicker">SYSTEM SPEC // 01</span>
                  <h2 className="fn-spec-title">BRAND DESIGN SYSTEM</h2>
                </div>
                <div className="fn-spec-type">RGB / HEX / HSL</div>
              </div>

              <div className="fn-swatch-list">
                {/* Swatch 1: Furniro Gold */}
                <div className="fn-swatch-card">
                  <div
                    className="fn-swatch-box"
                    style={{ background: "#b88f30" }}
                  />
                  <div className="fn-swatch-info">
                    <div className="fn-swatch-title-row">
                      <span className="fn-swatch-name">FURNIRO GOLD</span>
                      <span className="fn-swatch-role">
                        // PRIMARY ACTION ACCENT
                      </span>
                    </div>
                    <p className="fn-swatch-desc">
                      A warm gold accent used for primary buttons and active indicators, giving key shopping actions clear visual weight against the light storefront layout.
                    </p>
                    <div className="fn-swatch-specs-grid">
                      <div className="fn-spec-item">
                        <span className="fn-spec-label">HEX CODE</span>
                        <span className="fn-spec-value">#B88F30</span>
                      </div>
                      <div className="fn-spec-item">
                        <span className="fn-spec-label">RGB SPEC</span>
                        <span className="fn-spec-value">rgb(184, 143, 48)</span>
                      </div>
                      <div className="fn-spec-item">
                        <span className="fn-spec-label">HSL VALUE</span>
                        <span className="fn-spec-value">hsl(42, 59%, 45%)</span>
                      </div>
                    </div>
                    <div className="fn-swatch-apps">
                      <strong>APPLICATIONS:</strong> Primary buttons, key UI highlights, and active state markers.
                    </div>
                  </div>
                </div>

                {/* Swatch 2: Soft Ivory Canvas */}
                <div className="fn-swatch-card">
                  <div
                    className="fn-swatch-box"
                    style={{ background: "#faf3eb" }}
                  />
                  <div className="fn-swatch-info">
                    <div className="fn-swatch-title-row">
                      <span className="fn-swatch-name">SOFT IVORY CANVAS</span>
                      <span className="fn-swatch-role">
                        // HIGHLIGHT BACKGROUNDS
                      </span>
                    </div>
                    <p className="fn-swatch-desc">
                      A warm off-white surface used behind product cards and featured sections, keeping furniture photography clear and easy to browse without stark white glare.
                    </p>
                    <div className="fn-swatch-specs-grid">
                      <div className="fn-spec-item">
                        <span className="fn-spec-label">HEX CODE</span>
                        <span className="fn-spec-value">#FAF3EB</span>
                      </div>
                      <div className="fn-spec-item">
                        <span className="fn-spec-label">RGB SPEC</span>
                        <span className="fn-spec-value">rgb(250, 243, 235)</span>
                      </div>
                      <div className="fn-spec-item">
                        <span className="fn-spec-label">HSL VALUE</span>
                        <span className="fn-spec-value">hsl(32, 50%, 95%)</span>
                      </div>
                    </div>
                    <div className="fn-swatch-apps">
                      <strong>APPLICATIONS:</strong> Product card backdrops, featured section backgrounds, and soft UI spacing.
                    </div>
                  </div>
                </div>

                {/* Swatch 3: Deep Oak Brown */}
                <div className="fn-swatch-card">
                  <div
                    className="fn-swatch-box"
                    style={{ background: "#6e561f" }}
                  />
                  <div className="fn-swatch-info">
                    <div className="fn-swatch-title-row">
                      <span className="fn-swatch-name">DEEP OAK BROWN</span>
                      <span className="fn-swatch-role">
                        // BUTTON HOVER STATES
                      </span>
                    </div>
                    <p className="fn-swatch-desc">
                      A dark oak brown applied to button hover states and deep accents, giving interactive elements clear contrast and feedback on click.
                    </p>
                    <div className="fn-swatch-specs-grid">
                      <div className="fn-spec-item">
                        <span className="fn-spec-label">HEX CODE</span>
                        <span className="fn-spec-value">#6E561F</span>
                      </div>
                      <div className="fn-spec-item">
                        <span className="fn-spec-label">RGB SPEC</span>
                        <span className="fn-spec-value">rgb(110, 86, 31)</span>
                      </div>
                      <div className="fn-spec-item">
                        <span className="fn-spec-label">HSL VALUE</span>
                        <span className="fn-spec-value">hsl(42, 56%, 28%)</span>
                      </div>
                    </div>
                    <div className="fn-swatch-apps">
                      <strong>APPLICATIONS:</strong> Button hover states and high-contrast text accents.
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* ========================================================
              SECTION 4: VISUAL SHOWCASE / PROJECT GALLERY
             ======================================================== */}
          <section className="fn-gallery-section">
            <div className="fn-gallery-topbar">
              <div>
                <span className="fn-sec-kicker">VISUAL SHOWCASE</span>
                <h2 className="fn-sec-title" style={{ margin: 0 }}>
                  PROJECT GALLERY
                </h2>
              </div>

              <div className="fn-gallery-ctrls">
                <button
                  type="button"
                  className="fn-gallery-btn"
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
                  className="fn-gallery-btn"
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

            <div className="fn-gallery-stage">
              <div className="fn-gallery-img-frame">
                <img
                  src={galleryImages[activeGalleryIdx].src}
                  alt={galleryImages[activeGalleryIdx].title}
                />
              </div>

              <div className="fn-gallery-caption">
                <div className="fn-gallery-info">
                  <h4>{galleryImages[activeGalleryIdx].title}</h4>
                  <p>{galleryImages[activeGalleryIdx].caption}</p>
                </div>
                <div className="fn-gallery-counter">
                  0{activeGalleryIdx + 1} / 0{galleryImages.length}
                </div>
              </div>
            </div>
          </section>

          {/* ========================================================
              SECTION 5: BOTTOM ORB CTA BANNER
             ======================================================== */}
        </div>
      </main>

      <MoreCaseStudies />
      <Footer />
      <ChatWidget />
    </>
  );
}
