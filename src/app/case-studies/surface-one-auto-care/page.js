"use client";

import { useState } from "react";
import Link from "next/link";
import MoreCaseStudies from "@/components/MoreCaseStudies";
import { SvgSprites, Navbar, Footer, ChatWidget } from "@/components";

export default function SurfaceOneAutoCareCaseStudyPage() {
  const [videoSrc, setVideoSrc] = useState("/videos/surface.mp4");
  const [videoError, setVideoError] = useState(false);
  const [activeGalleryIdx, setActiveGalleryIdx] = useState(0);

  const galleryImages = [
    {
      src: "/images/surface1.png",
      title: "Surface One Auto Care - Hero & Detailing Showcase",
      caption:
        "Dark-mode detailing storefront built to turn Instagram traffic into direct inquiries with clear ceramic coating tiers and paint correction menus.",
    },
    {
      src: "/images/surface2.png",
      title: "In-Depth Service Menus & Paint Correction Breakdown",
      caption:
        "Comprehensive educational breakdowns detailing stage-1/2 paint correction, multi-year ceramic bonds, and instant appointment booking flows.",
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

      <main className="so-page">
        <style
          dangerouslySetInnerHTML={{
            __html: `
              .so-page {
                background: #000000;
                color: #ffffff;
                font-family: var(--font-main), 'Satoshi', sans-serif;
                min-height: 100vh;
                padding-top: 130px;
                padding-bottom: 90px;
                overflow-x: hidden;
              }
              .so-container {
                max-width: 1220px;
                margin: 0 auto;
                padding: 0 24px;
              }
              .so-back-nav {
                display: inline-flex;
                align-items: center;
                gap: 9px;
                color: rgba(255, 255, 255, 0.65);
                text-decoration: none;
                font-size: 14px;
                font-weight: 600;
                margin-bottom: 28px;
                transition: color 0.2s ease;
              }
              .so-back-nav:hover {
                color: #f10309;
              }
              .so-hero-frame {
                border-radius: 24px;
                background: #050505;
                border: 1px solid rgba(255, 255, 255, 0.12);
                overflow: hidden;
                box-shadow: 0 24px 60px rgba(5, 5, 5, 0.15);
              }
              .so-hero-video-box {
                position: relative;
                width: 100%;
                background: #050505;
              }
              .so-hero-video-box video,
              .so-hero-video-box img {
                width: 100%;
                height: auto;
                max-height: 620px;
                object-fit: contain;
                display: block;
                margin: 0 auto;
              }

              /* Problem & Solution Grid */
              .so-split-section {
                display: grid;
                grid-template-columns: 1fr 1fr;
                gap: 36px;
                padding: 80px 0 60px;
                border-bottom: 1px solid rgba(255, 255, 255, 0.1);
              }
              .so-split-col {
                display: flex;
                flex-direction: column;
                gap: 16px;
                background: #0d0e12;
                border: 1px solid rgba(255, 255, 255, 0.1);
                border-radius: 20px;
                padding: 36px 32px;
              }
              .so-col-kicker {
                font-family: monospace;
                font-size: 12px;
                font-weight: 700;
                letter-spacing: 0.1em;
                text-transform: uppercase;
              }
              .so-col-kicker.problem {
                color: #f10309;
              }
              .so-col-kicker.solution {
                color: #ffffff;
              }
              .so-col-title {
                font-size: clamp(26px, 3.2vw, 36px);
                font-weight: 800;
                letter-spacing: -0.03em;
                line-height: 1.15;
                color: #ffffff;
                margin: 0;
              }
              .so-col-body {
                font-size: 15.5px;
                line-height: 1.65;
                color: rgba(255, 255, 255, 0.65);
                margin: 0;
              }

              /* 3 Key Solution Pillars */
              .so-feature-grid {
                display: grid;
                grid-template-columns: repeat(3, 1fr);
                gap: 24px;
                padding: 60px 0;
                border-bottom: 1px solid rgba(255, 255, 255, 0.1);
              }
              .so-feature-card {
                background: #000000;
                border: 1px solid rgba(255, 255, 255, 0.1);
                border-radius: 18px;
                padding: 28px;
                display: flex;
                flex-direction: column;
                gap: 12px;
                box-shadow: 0 4px 20px rgba(0, 0, 0, 0.04);
                transition: transform 0.2s ease, border-color 0.2s ease;
              }
              .so-feature-card:hover {
                transform: translateY(-3px);
                border-color: #f10309;
              }
              .so-feat-icon {
                width: 44px;
                height: 44px;
                border-radius: 12px;
                background: rgba(241, 3, 9, 0.1);
                color: #f10309;
                display: flex;
                align-items: center;
                justify-content: center;
                font-size: 20px;
                font-weight: 700;
              }
              .so-feat-title {
                font-size: 18px;
                font-weight: 700;
                color: #ffffff;
                margin: 0;
              }
              .so-feat-desc {
                font-size: 14px;
                line-height: 1.6;
                color: rgba(255, 255, 255, 0.65);
                margin: 0;
              }

              /* Brand System Spec Section */
              .so-spec-section {
                padding: 70px 0;
                border-bottom: 1px solid rgba(255, 255, 255, 0.1);
              }
              .so-spec-topbar {
                display: flex;
                align-items: flex-end;
                justify-content: space-between;
                margin-bottom: 36px;
                border-bottom: 1px solid rgba(255, 255, 255, 0.16);
                padding-bottom: 16px;
              }
              .so-spec-kicker {
                font-family: monospace;
                font-size: 12px;
                color: #f10309;
                font-weight: 700;
                letter-spacing: 0.08em;
                display: block;
              }
              .so-spec-title {
                font-size: clamp(24px, 2.8vw, 36px);
                font-weight: 800;
                color: #ffffff;
                margin: 0;
              }
              .so-spec-type {
                font-family: monospace;
                font-size: 12px;
                color: rgba(255, 255, 255, 0.65);
              }
              .so-swatch-list {
                display: flex;
                flex-direction: column;
                gap: 24px;
              }
              .so-swatch-card {
                display: grid;
                grid-template-columns: 180px 1fr;
                gap: 32px;
                background: #0d0e12;
                border: 1px solid rgba(255, 255, 255, 0.1);
                border-radius: 18px;
                padding: 26px;
                align-items: center;
              }
              .so-swatch-box {
                width: 100%;
                aspect-ratio: 1;
                border-radius: 16px;
                box-shadow: 0 4px 14px rgba(0, 0, 0, 0.1);
              }
              .so-swatch-name {
                font-size: 19px;
                font-weight: 800;
                color: #ffffff;
                margin-right: 10px;
              }
              .so-swatch-role {
                font-family: monospace;
                font-size: 11.5px;
                font-weight: 700;
                color: #f10309;
              }
              .so-swatch-desc {
                font-size: 14px;
                line-height: 1.6;
                color: rgba(255, 255, 255, 0.65);
                margin: 10px 0 14px;
              }
              .so-swatch-specs-grid {
                display: grid;
                grid-template-columns: repeat(3, 1fr);
                gap: 14px;
                padding: 12px 16px;
                background: #000000;
                border: 1px solid rgba(255, 255, 255, 0.1);
                border-radius: 10px;
              }
              .so-spec-label {
                font-family: monospace;
                font-size: 10px;
                color: #777777;
                display: block;
              }
              .so-spec-value {
                font-family: monospace;
                font-size: 13px;
                font-weight: 700;
                color: #ffffff;
              }

              /* Gallery Section */
              .so-gallery-section {
                padding: 80px 0;
                border-bottom: 1px solid rgba(255, 255, 255, 0.1);
              }
              .so-gallery-topbar {
                display: flex;
                align-items: flex-end;
                justify-content: space-between;
                margin-bottom: 32px;
              }
              .so-sec-kicker {
                font-family: monospace;
                font-size: 12px;
                font-weight: 700;
                color: #f10309;
                letter-spacing: 0.08em;
                display: block;
              }
              .so-sec-title {
                font-size: clamp(26px, 3.2vw, 38px);
                font-weight: 800;
                color: #ffffff;
                margin: 4px 0 0 0;
              }
              .so-gallery-ctrls {
                display: flex;
                gap: 8px;
              }
              .so-gallery-btn {
                width: 44px;
                height: 44px;
                border-radius: 12px;
                background: #f1f1f1;
                border: 1px solid #d5d5d5;
                color: #ffffff;
                font-size: 20px;
                font-weight: 700;
                display: flex;
                align-items: center;
                justify-content: center;
                cursor: pointer;
                transition: all 0.2s ease;
              }
              .so-gallery-btn:hover {
                background: #f10309;
                color: #ffffff;
                border-color: #f10309;
              }
              .so-gallery-stage {
                background: #0d0e12;
                border: 1px solid rgba(255, 255, 255, 0.1);
                border-radius: 20px;
                overflow: hidden;
              }
              .so-gallery-img-frame {
                width: 100%;
                background: #050505;
                display: flex;
                align-items: center;
                justify-content: center;
              }
              .so-gallery-img-frame img {
                width: 100%;
                max-height: 580px;
                object-fit: contain;
                display: block;
              }
              .so-gallery-caption {
                padding: 24px 30px;
                background: #000000;
                border-top: 1px solid #ebebeb;
                display: flex;
                align-items: center;
                justify-content: space-between;
              }
              .so-gallery-info h4 {
                font-size: 17px;
                font-weight: 700;
                color: #ffffff;
                margin: 0 0 4px 0;
              }
              .so-gallery-info p {
                font-size: 14px;
                color: rgba(255, 255, 255, 0.65);
                margin: 0;
              }
              .so-gallery-counter {
                font-family: monospace;
                font-size: 13px;
                font-weight: 700;
                color: #f10309;
                background: rgba(241, 3, 9, 0.1);
                padding: 6px 14px;
                border-radius: 8px;
              }

              /* Bottom Call to Action */
              .so-bottom-cta {
                margin-top: 70px;
                background: #050505;
                border-radius: 24px;
                padding: 60px 36px;
                text-align: center;
                color: #ffffff;
                position: relative;
                overflow: hidden;
              }
              .so-bottom-cta h3 {
                font-size: clamp(26px, 3.4vw, 38px);
                font-weight: 700;
                color: #ffffff;
                margin: 0 0 16px 0;
              }
              .so-bottom-cta p {
                font-size: 16px;
                line-height: 1.65;
                color: rgba(255, 255, 255, 0.72);
                max-width: 620px;
                margin: 0 auto 30px;
              }
              .so-cta-btn-row {
                display: flex;
                align-items: center;
                justify-content: center;
                gap: 14px;
                flex-wrap: wrap;
              }
              .so-primary-cta {
                display: inline-flex;
                align-items: center;
                gap: 8px;
                background: #f10309;
                color: #ffffff;
                font-size: 15px;
                font-weight: 700;
                padding: 13px 28px;
                border-radius: 10px;
                text-decoration: none;
                transition: transform 0.2s ease, background 0.2s ease;
              }
              .so-primary-cta:hover {
                background: #d40005;
                transform: translateY(-2px);
              }
              .so-secondary-cta {
                display: inline-flex;
                align-items: center;
                gap: 8px;
                background: rgba(255, 255, 255, 0.08);
                border: 1px solid rgba(255, 255, 255, 0.2);
                color: #ffffff;
                font-size: 15px;
                font-weight: 600;
                padding: 13px 24px;
                border-radius: 10px;
                text-decoration: none;
                transition: background 0.2s ease;
              }
              .so-secondary-cta:hover {
                background: rgba(255, 255, 255, 0.14);
              }

              @media (max-width: 960px) {
                .so-split-section { grid-template-columns: 1fr; }
                .so-feature-grid { grid-template-columns: 1fr; }
                .so-swatch-card { grid-template-columns: 1fr; }
                .so-swatch-box { max-width: 140px; }
                .so-swatch-specs-grid { grid-template-columns: 1fr; }
              }
            `,
          }}
        />

        <div className="so-container">
          <Link href="/case-studies" className="so-back-nav">
            <span>← Back to Case Studies</span>
          </Link>

          {/* Hero Video Preview Frame */}
          <section className="so-hero-frame">
            <div className="so-hero-video-box">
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
                  src="/images/surface1.png"
                  alt="Surface One Auto Care Detailing & Ceramic Coating"
                />
              )}
            </div>
          </section>

          {/* The Problem & The Solution Grid */}
          <div style={{ marginBottom: "32px", padding: "14px 16px", borderRadius: "10px", background: "rgba(255, 255, 255, 0.03)", border: "1px solid rgba(255, 255, 255, 0.1)", fontSize: "13.5px", lineHeight: 1.6, color: "rgba(255, 255, 255, 0.78)", maxWidth: "760px" }}><strong style={{ color: "#ffffff" }}>Client Privacy Note:</strong> To protect our client&apos;s confidentiality under our white-label NDA, the company and brand name have been changed to Surface One Auto Care for this showcase.</div><section className="so-split-section">
            <div className="so-split-col">
              <div className="so-col-kicker problem">THE CHALLENGE</div>
              <h2 className="so-col-title">
                ZERO WEB PRESENCE &amp;
                <br />
                INSTAGRAM BOTTLENECK.
              </h2>
              <p className="so-col-body">
                The shop had no website beyond an Instagram profile. Prospective clients had to message over DMs just to ask for pricing tiers, service breakdowns, and shop location, leading to repetitive back-and-forth, missed quote requests, and lost bookings.
              </p>
            </div>
            <div className="so-split-col">
              <div className="so-col-kicker solution">THE SOLUTION</div>
              <h2 className="so-col-title">
                CLEAR SERVICE MENUS &amp; DIRECT BOOKING.
                <br />
                &amp; SERVICE ARCHITECTURE.
              </h2>
              <p className="so-col-body">
                We built a fast, dark-mode storefront designed to turn Instagram visitors into informed leads. The site lays out multi-stage paint correction steps, ceramic coating comparisons, and direct booking buttons so vehicle owners get their answers upfront before reaching out.
              </p>
            </div>
          </section>

          {/* 3 Core Architecture Highlights */}
          <section className="so-feature-grid">
            <div className="so-feature-card">
              <div className="so-feat-icon">🏎️</div>
              <h3 className="so-feat-title">Instagram-to-Web Landing Hub</h3>
              <p className="so-feat-desc">
                Built specifically as a link-in-bio destination that answers common questions on pricing, turnaround times, and vehicle prep without a single DM.
              </p>
            </div>

            <div className="so-feature-card">
              <div className="so-feat-icon">💎</div>
              <h3 className="so-feat-title">Ceramic &amp; Detailing Menus</h3>
              <p className="so-feat-desc">
                Clear service tiers breaking down 3-year, 5-year, and lifetime ceramic coatings, full vehicle decontamination, and multi-stage machine polishing.
              </p>
            </div>

            <div className="so-feature-card">
              <div className="so-feat-icon">📍</div>
              <h3 className="so-feat-title">Direct Consultation Triggers</h3>
              <p className="so-feat-desc">
                Prominent WhatsApp and phone call buttons placed across service pages so ready-to-book vehicle owners can lock in an inspection slot immediately.
              </p>
            </div>
          </section>

          {/* Brand Design System Spec */}
          <section className="so-spec-section">
            <div className="so-spec-container">
              <div className="so-spec-topbar">
                <div>
                  <span className="so-spec-kicker">SYSTEM SPEC // 01</span>
                  <h2 className="so-spec-title">BRAND DESIGN SYSTEM</h2>
                </div>
                <div className="so-spec-type">RGB / HEX / HSL</div>
              </div>

              <div className="so-swatch-list">
                {/* Primary Swatch */}
                <div className="so-swatch-card">
                  <div
                    className="so-swatch-box"
                    style={{ background: "#f10309" }}
                  />
                  <div>
                    <div>
                      <span className="so-swatch-name">SURFACE RACING RED</span>
                      <span className="so-swatch-role">// PRIMARY BRAND ACCENT (#f10309)</span>
                    </div>
                    <p className="so-swatch-desc">
                      A high-contrast automotive red used sparingly against the dark canvas to pull attention straight to primary booking buttons, active tabs, and service highlights.
                    </p>
                    <div className="so-swatch-specs-grid">
                      <div>
                        <span className="so-spec-label">HEX CODE</span>
                        <span className="so-spec-value">#f10309</span>
                      </div>
                      <div>
                        <span className="so-spec-label">RGB SPEC</span>
                        <span className="so-spec-value">rgb(241, 3, 9)</span>
                      </div>
                      <div>
                        <span className="so-spec-label">HSL VALUE</span>
                        <span className="so-spec-value">hsl(358, 98%, 48%)</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Contrasting Dark Swatch */}
                <div className="so-swatch-card">
                  <div
                    className="so-swatch-box"
                    style={{ background: "#050505" }}
                  />
                  <div>
                    <div>
                      <span className="so-swatch-name">CARBON BLACK OBSIDIAN</span>
                      <span className="so-swatch-role">// DARK SCAFFOLD BASE (#050505)</span>
                    </div>
                    <p className="so-swatch-desc">
                      A deep near-black background that anchors the layout, giving vehicle photography, video previews, and red CTAs clean visual separation.
                    </p>
                    <div className="so-swatch-specs-grid">
                      <div>
                        <span className="so-spec-label">HEX CODE</span>
                        <span className="so-spec-value">#050505</span>
                      </div>
                      <div>
                        <span className="so-spec-label">RGB SPEC</span>
                        <span className="so-spec-value">rgb(5, 5, 5)</span>
                      </div>
                      <div>
                        <span className="so-spec-label">HSL VALUE</span>
                        <span className="so-spec-value">hsl(0, 0%, 2%)</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Visual Showcase Gallery */}
          <section className="so-gallery-section">
            <div className="so-gallery-topbar">
              <div>
                <span className="so-sec-kicker">VISUAL SHOWCASE</span>
                <h2 className="so-sec-title">PROJECT GALLERY</h2>
              </div>
              <div className="so-gallery-ctrls">
                <button
                  type="button"
                  className="so-gallery-btn"
                  onClick={handlePrevGallery}
                  aria-label="Previous showcase slide"
                >
                  ‹
                </button>
                <button
                  type="button"
                  className="so-gallery-btn"
                  onClick={handleNextGallery}
                  aria-label="Next showcase slide"
                >
                  ›
                </button>
              </div>
            </div>

            <div className="so-gallery-stage">
              <div className="so-gallery-img-frame">
                <img
                  src={galleryImages[activeGalleryIdx].src}
                  alt={galleryImages[activeGalleryIdx].title}
                />
              </div>
              <div className="so-gallery-caption">
                <div className="so-gallery-info">
                  <h4>{galleryImages[activeGalleryIdx].title}</h4>
                  <p>{galleryImages[activeGalleryIdx].caption}</p>
                </div>
                <div className="so-gallery-counter">
                  0{activeGalleryIdx + 1} / 0{galleryImages.length}
                </div>
              </div>
            </div>
          </section>

          {/* Bottom Call to Action */}
          <section className="so-bottom-cta" style={{ display: "none" }}>
            <h3>Need a Conversion-Engineered Service Build?</h3>
            <p>
              Talk directly with Faizan &amp; Talha at Sky Ignition Labs. We turn social audiences into high-ticket booked clients with clean, high-speed custom web builds.
            </p>
            <div className="so-cta-btn-row">
              <Link href="/#contact" className="so-primary-cta">
                <span>Book a 30-Minute Partner Call</span>
                <span>→</span>
              </Link>
              <Link href="/case-studies" className="so-secondary-cta">
                <span>Explore More Case Studies</span>
              </Link>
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
