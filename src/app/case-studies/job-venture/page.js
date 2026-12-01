"use client";

import { useState } from "react";
import Link from "next/link";
import MoreCaseStudies from "@/components/MoreCaseStudies";
import { SvgSprites, Navbar, Footer, ChatWidget } from "@/components";

export default function JobVentureCaseStudyPage() {
  const [videoSrc, setVideoSrc] = useState("/videos/dejob.mp4");
  const [videoError, setVideoError] = useState(false);
  const [activeGalleryIdx, setActiveGalleryIdx] = useState(0);

  const galleryImages = [
    {
      src: "/images/Job-Venture1.png",
      title: "Job-Venture - Full Stack Student Job Marketplace in Germany",
      caption:
        "Engineered for students across Germany to discover verified student jobs, login with Google, and apply with instant application tracking.",
    },
    {
      src: "/images/Job-Venture2.png",
      title: "Real-Time Admin & Inquiries Management Portal",
      caption:
        "Comprehensive administrative dashboard to receive, triage, and manage student inquiries that automatically reflect on each student's personal account.",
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

      <main className="dj-page">
        <style
          dangerouslySetInnerHTML={{
            __html: `
              .dj-page {
                background: #000000;
                color: #ffffff;
                font-family: var(--font-main), 'Satoshi', sans-serif;
                min-height: 100vh;
                padding-top: 130px;
                padding-bottom: 90px;
                overflow-x: hidden;
              }
              .dj-container {
                max-width: 1220px;
                margin: 0 auto;
                padding: 0 24px;
              }
              .dj-back-nav {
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
              .dj-back-nav:hover {
                color: #6ac451;
              }
              .dj-hero-frame {
                border-radius: 24px;
                background: #161f33;
                border: 1px solid rgba(255, 255, 255, 0.12);
                overflow: hidden;
                box-shadow: 0 24px 60px rgba(0, 0, 0, 0.6);
              }
              .dj-hero-video-box {
                position: relative;
                width: 100%;
                background: #161f33;
              }
              .dj-hero-video-box video,
              .dj-hero-video-box img {
                width: 100%;
                height: auto;
                max-height: 620px;
                object-fit: contain;
                display: block;
                margin: 0 auto;
              }

              /* Problem & Solution Clean Grid */
              .dj-split-section {
                display: grid;
                grid-template-columns: 1fr 1fr;
                gap: 36px;
                padding: 80px 0 60px;
                border-bottom: 1px solid rgba(255, 255, 255, 0.08);
              }
              .dj-split-col {
                display: flex;
                flex-direction: column;
                gap: 16px;
                background: #0a0d14;
                border: 1px solid rgba(255, 255, 255, 0.08);
                border-radius: 20px;
                padding: 36px 32px;
              }
              .dj-col-kicker {
                font-family: monospace;
                font-size: 12px;
                font-weight: 700;
                letter-spacing: 0.1em;
                text-transform: uppercase;
              }
              .dj-col-kicker.problem {
                color: #f87171;
              }
              .dj-col-kicker.solution {
                color: #6ac451;
              }
              .dj-col-title {
                font-size: clamp(26px, 3.2vw, 36px);
                font-weight: 800;
                letter-spacing: -0.03em;
                line-height: 1.15;
                color: #ffffff;
                margin: 0;
              }
              .dj-col-body {
                font-size: 15.5px;
                line-height: 1.65;
                color: rgba(255, 255, 255, 0.68);
                margin: 0;
              }

              /* Architecture Feature Highlights */
              .dj-feature-grid {
                display: grid;
                grid-template-columns: repeat(3, 1fr);
                gap: 24px;
                padding: 60px 0;
                border-bottom: 1px solid rgba(255, 255, 255, 0.08);
              }
              .dj-feature-card {
                background: #090c12;
                border: 1px solid rgba(255, 255, 255, 0.08);
                border-radius: 18px;
                padding: 28px;
                display: flex;
                flex-direction: column;
                gap: 12px;
                box-shadow: 0 10px 30px rgba(0, 0, 0, 0.4);
                transition: transform 0.2s ease, border-color 0.2s ease;
              }
              .dj-feature-card:hover {
                transform: translateY(-3px);
                border-color: #6ac451;
              }
              .dj-feat-icon {
                width: 44px;
                height: 44px;
                border-radius: 12px;
                background: rgba(106, 196, 81, 0.15);
                color: #6ac451;
                display: flex;
                align-items: center;
                justify-content: center;
                font-size: 20px;
                font-weight: 700;
              }
              .dj-feat-title {
                font-size: 18px;
                font-weight: 700;
                color: #ffffff;
                margin: 0;
              }
              .dj-feat-desc {
                font-size: 14px;
                line-height: 1.6;
                color: rgba(255, 255, 255, 0.62);
                margin: 0;
              }

              /* Brand System Spec Section */
              .dj-spec-section {
                padding: 70px 0;
                border-bottom: 1px solid rgba(255, 255, 255, 0.08);
              }
              .dj-spec-topbar {
                display: flex;
                align-items: flex-end;
                justify-content: space-between;
                margin-bottom: 36px;
                border-bottom: 1px solid rgba(255, 255, 255, 0.12);
                padding-bottom: 16px;
              }
              .dj-spec-kicker {
                font-family: monospace;
                font-size: 12px;
                color: #6ac451;
                font-weight: 700;
                letter-spacing: 0.08em;
                display: block;
              }
              .dj-spec-title {
                font-size: clamp(24px, 2.8vw, 36px);
                font-weight: 800;
                color: #ffffff;
                margin: 0;
              }
              .dj-spec-type {
                font-family: monospace;
                font-size: 12px;
                color: rgba(255, 255, 255, 0.45);
              }
              .dj-swatch-list {
                display: flex;
                flex-direction: column;
                gap: 24px;
              }
              .dj-swatch-card {
                display: grid;
                grid-template-columns: 180px 1fr;
                gap: 32px;
                background: #090c12;
                border: 1px solid rgba(255, 255, 255, 0.08);
                border-radius: 18px;
                padding: 26px;
                align-items: center;
              }
              .dj-swatch-box {
                width: 100%;
                aspect-ratio: 1;
                border-radius: 16px;
                box-shadow: 0 4px 20px rgba(0, 0, 0, 0.5);
              }
              .dj-swatch-name {
                font-size: 19px;
                font-weight: 800;
                color: #ffffff;
                margin-right: 10px;
              }
              .dj-swatch-role {
                font-family: monospace;
                font-size: 11.5px;
                font-weight: 700;
                color: #6ac451;
              }
              .dj-swatch-desc {
                font-size: 14px;
                line-height: 1.6;
                color: rgba(255, 255, 255, 0.65);
                margin: 10px 0 14px;
              }
              .dj-swatch-specs-grid {
                display: grid;
                grid-template-columns: repeat(3, 1fr);
                gap: 14px;
                padding: 12px 16px;
                background: rgba(255, 255, 255, 0.03);
                border: 1px solid rgba(255, 255, 255, 0.06);
                border-radius: 10px;
              }
              .dj-spec-label {
                font-family: monospace;
                font-size: 10px;
                color: rgba(255, 255, 255, 0.4);
                display: block;
              }
              .dj-spec-value {
                font-family: monospace;
                font-size: 13px;
                font-weight: 700;
                color: #ffffff;
              }

              /* Gallery Section */
              .dj-gallery-section {
                padding: 80px 0;
                border-bottom: 1px solid rgba(255, 255, 255, 0.08);
              }
              .dj-gallery-topbar {
                display: flex;
                align-items: flex-end;
                justify-content: space-between;
                margin-bottom: 32px;
              }
              .dj-sec-kicker {
                font-family: monospace;
                font-size: 12px;
                font-weight: 700;
                color: #6ac451;
                letter-spacing: 0.08em;
                display: block;
              }
              .dj-sec-title {
                font-size: clamp(26px, 3.2vw, 38px);
                font-weight: 800;
                color: #ffffff;
                margin: 4px 0 0 0;
              }
              .dj-gallery-ctrls {
                display: flex;
                gap: 8px;
              }
              .dj-gallery-btn {
                width: 44px;
                height: 44px;
                border-radius: 12px;
                background: #11141b;
                border: 1px solid rgba(255, 255, 255, 0.14);
                color: #ffffff;
                font-size: 20px;
                font-weight: 700;
                display: flex;
                align-items: center;
                justify-content: center;
                cursor: pointer;
                transition: all 0.2s ease;
              }
              .dj-gallery-btn:hover {
                background: #6ac451;
                color: #ffffff;
                border-color: #6ac451;
              }
              .dj-gallery-stage {
                background: #090c12;
                border: 1px solid rgba(255, 255, 255, 0.08);
                border-radius: 20px;
                overflow: hidden;
              }
              .dj-gallery-img-frame {
                width: 100%;
                background: #161f33;
                display: flex;
                align-items: center;
                justify-content: center;
              }
              .dj-gallery-img-frame img {
                width: 100%;
                max-height: 580px;
                object-fit: contain;
                display: block;
              }
              .dj-gallery-caption {
                padding: 24px 30px;
                background: #0d1017;
                border-top: 1px solid rgba(255, 255, 255, 0.08);
                display: flex;
                align-items: center;
                justify-content: space-between;
              }
              .dj-gallery-info h4 {
                font-size: 17px;
                font-weight: 700;
                color: #ffffff;
                margin: 0 0 4px 0;
              }
              .dj-gallery-info p {
                font-size: 14px;
                color: rgba(255, 255, 255, 0.65);
                margin: 0;
              }
              .dj-gallery-counter {
                font-family: monospace;
                font-size: 13px;
                font-weight: 700;
                color: #6ac451;
                background: rgba(106, 196, 81, 0.12);
                padding: 6px 14px;
                border-radius: 8px;
              }

              /* Bottom CTA Banner */
              .dj-bottom-cta {
                margin-top: 70px;
                background: #161f33;
                border-radius: 24px;
                padding: 60px 36px;
                text-align: center;
                color: #ffffff;
                position: relative;
                overflow: hidden;
                box-shadow: 0 20px 60px rgba(0, 0, 0, 0.5);
              }
              .dj-bottom-cta h3 {
                font-size: clamp(26px, 3.4vw, 38px);
                font-weight: 700;
                color: #ffffff;
                margin: 0 0 16px 0;
              }
              .dj-bottom-cta p {
                font-size: 16px;
                line-height: 1.65;
                color: rgba(255, 255, 255, 0.72);
                max-width: 620px;
                margin: 0 auto 30px;
              }
              .dj-cta-btn-row {
                display: flex;
                align-items: center;
                justify-content: center;
                gap: 14px;
                flex-wrap: wrap;
              }
              .dj-primary-cta {
                display: inline-flex;
                align-items: center;
                gap: 8px;
                background: #6ac451;
                color: #ffffff;
                font-size: 15px;
                font-weight: 700;
                padding: 13px 28px;
                border-radius: 10px;
                text-decoration: none;
                transition: transform 0.2s ease, background 0.2s ease;
              }
              .dj-primary-cta:hover {
                background: #5ab143;
                transform: translateY(-2px);
              }
              .dj-secondary-cta {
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
              .dj-secondary-cta:hover {
                background: rgba(255, 255, 255, 0.14);
              }

              @media (max-width: 960px) {
                .dj-split-section { grid-template-columns: 1fr; }
                .dj-feature-grid { grid-template-columns: 1fr; }
                .dj-swatch-card { grid-template-columns: 1fr; }
                .dj-swatch-box { max-width: 140px; }
                .dj-swatch-specs-grid { grid-template-columns: 1fr; }
              }
            `,
          }}
        />

        <div className="dj-container">
          <Link href="/case-studies" className="dj-back-nav">
            <span>← Back to Case Studies</span>
          </Link>

          {/* Video Preview Frame */}
          <section className="dj-hero-frame">
            <div className="dj-hero-video-box">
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
                  src="/images/Job-Venture1.png"
                  alt="Job-Venture German Talent & Career Platform"
                />
              )}
            </div>
          </section>

          {/* Problem & Solution Grid */}
          <section className="dj-split-section">
            <div className="dj-split-col">
              <div className="dj-col-kicker problem">THE PROBLEM</div>
              <h2 className="dj-col-title">
                FRAGMENTED STUDENT
                <br />
                HIRING IN GERMANY.
              </h2>
              <p className="dj-col-body">
                Most students in Germany looking for a job struggle to find suitable student-friendly opportunities. Generic German job portals have cumbersome registration flows, lack transparency on student visa regulations, and leave applicants waiting weeks with zero status updates.
              </p>
            </div>
            <div className="dj-split-col">
              <div className="dj-col-kicker solution">THE SOLUTION</div>
              <h2 className="dj-col-title">
                FULL-STACK PORTAL
                <br />
                &amp; REAL-TIME SYNC.
              </h2>
              <p className="dj-col-body">
                Engineered a comprehensive full-stack student job portal where students can instantly login with Google, create candidate accounts, and apply directly to verified openings. Includes a dedicated admin portal to manage all incoming inquiries with automatic account updates.
              </p>
            </div>
          </section>

          {/* 3 Core Architecture Pillars */}
          <section className="dj-feature-grid">
            <div className="dj-feature-card">
              <div className="dj-feat-icon">🔐</div>
              <h3 className="dj-feat-title">1-Click Google OAuth &amp; Profiles</h3>
              <p className="dj-feat-desc">
                Frictionless Google authentication allowing international and domestic students across German universities to spin up verified profiles in under 30 seconds.
              </p>
            </div>

            <div className="dj-feature-card">
              <div className="dj-feat-icon">⚡</div>
              <h3 className="dj-feat-title">Instant Job Applications</h3>
              <p className="dj-feat-desc">
                Structured application pipelines where students can submit CVs, academic status, and work permit criteria directly to employer listings without third-party redirects.
              </p>
            </div>

            <div className="dj-feature-card">
              <div className="dj-feat-icon">📊</div>
              <h3 className="dj-feat-title">Real-Time Admin Management</h3>
              <p className="dj-feat-desc">
                Admins receive all student inquiries in a unified triage dashboard. As status transitions occur, updates synchronize automatically to the student&apos;s personal portal view.
              </p>
            </div>
          </section>

          {/* Brand & Palette System Spec */}
          <section className="dj-spec-section">
            <div className="dj-spec-container">
              <div className="dj-spec-topbar">
                <div>
                  <span className="dj-spec-kicker">SYSTEM SPEC // 01</span>
                  <h2 className="dj-spec-title">BRAND DESIGN SYSTEM</h2>
                </div>
                <div className="dj-spec-type">RGB / HEX / HSL</div>
              </div>

              <div className="dj-swatch-list">
                {/* Primary Swatch */}
                <div className="dj-swatch-card">
                  <div
                    className="dj-swatch-box"
                    style={{ background: "#6ac451" }}
                  />
                  <div>
                    <div>
                      <span className="dj-swatch-name">VIBRANT GREEN</span>
                      <span className="dj-swatch-role">// PRIMARY COLOR (#6ac451)</span>
                    </div>
                    <p className="dj-swatch-desc">
                      Energetic, fresh green hue representing career growth, confirmed job applications, and student success across the German marketplace.
                    </p>
                    <div className="dj-swatch-specs-grid">
                      <div>
                        <span className="dj-spec-label">HEX CODE</span>
                        <span className="dj-spec-value">#6ac451</span>
                      </div>
                      <div>
                        <span className="dj-spec-label">RGB SPEC</span>
                        <span className="dj-spec-value">rgb(106, 196, 81)</span>
                      </div>
                      <div>
                        <span className="dj-spec-label">HSL VALUE</span>
                        <span className="dj-spec-value">hsl(107, 49%, 54%)</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Secondary Swatch */}
                <div className="dj-swatch-card">
                  <div
                    className="dj-swatch-box"
                    style={{ background: "#161f33" }}
                  />
                  <div>
                    <div>
                      <span className="dj-swatch-name">DEEP OBSIDIAN NAVY</span>
                      <span className="dj-swatch-role">// SECONDARY COLOR (#161f33)</span>
                    </div>
                    <p className="dj-swatch-desc">
                      Authoritative, high-trust corporate navy providing structural contrast across navigation, admin headers, and technical dashboard cards.
                    </p>
                    <div className="dj-swatch-specs-grid">
                      <div>
                        <span className="dj-spec-label">HEX CODE</span>
                        <span className="dj-spec-value">#161f33</span>
                      </div>
                      <div>
                        <span className="dj-spec-label">RGB SPEC</span>
                        <span className="dj-spec-value">rgb(22, 31, 51)</span>
                      </div>
                      <div>
                        <span className="dj-spec-label">HSL VALUE</span>
                        <span className="dj-spec-value">hsl(221, 40%, 14%)</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Visual Showcase Gallery */}
          <section className="dj-gallery-section">
            <div className="dj-gallery-topbar">
              <div>
                <span className="dj-sec-kicker">VISUAL SHOWCASE</span>
                <h2 className="dj-sec-title">PROJECT GALLERY</h2>
              </div>
              <div className="dj-gallery-ctrls">
                <button
                  type="button"
                  className="dj-gallery-btn"
                  onClick={handlePrevGallery}
                  aria-label="Previous showcase slide"
                >
                  ‹
                </button>
                <button
                  type="button"
                  className="dj-gallery-btn"
                  onClick={handleNextGallery}
                  aria-label="Next showcase slide"
                >
                  ›
                </button>
              </div>
            </div>

            <div className="dj-gallery-stage">
              <div className="dj-gallery-img-frame">
                <img
                  src={galleryImages[activeGalleryIdx].src}
                  alt={galleryImages[activeGalleryIdx].title}
                />
              </div>
              <div className="dj-gallery-caption">
                <div className="dj-gallery-info">
                  <h4>{galleryImages[activeGalleryIdx].title}</h4>
                  <p>{galleryImages[activeGalleryIdx].caption}</p>
                </div>
                <div className="dj-gallery-counter">
                  0{activeGalleryIdx + 1} / 0{galleryImages.length}
                </div>
              </div>
            </div>
          </section>

          {/* Bottom Call to Action */}
          <section className="dj-bottom-cta">
            <h3>Need a Full-Stack Web App Built for Scale?</h3>
            <p>
              Talk directly with Faizan &amp; Talha at Sky Ignition Labs. We engineer custom portals, authentication flows, and real-time admin sync engines under your agency brand.
            </p>
            <div className="dj-cta-btn-row">
              <Link href="/#contact" className="dj-primary-cta">
                <span>Book a 30-Minute Partner Call</span>
                <span>→</span>
              </Link>
              <Link href="/case-studies" className="dj-secondary-cta">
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
