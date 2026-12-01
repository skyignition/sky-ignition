"use client";

import { useState } from "react";
import Link from "next/link";
import MoreCaseStudies from "@/components/MoreCaseStudies";
import { SvgSprites, Navbar, Footer, ChatWidget } from "@/components";

export default function MindCareCaseStudyPage() {
  const [videoSrc, setVideoSrc] = useState("/videos/mindcare.mp4");
  const [videoError, setVideoError] = useState(false);
  const [activeGalleryIdx, setActiveGalleryIdx] = useState(0);

  const galleryImages = [
    {
      src: "/images/mindcare1.png",
      title: "MindCare Clinical Therapy & Session Booking Platform",
      caption:
        "Restorative dark green and sand heritage beige UI featuring treatment pathways, Getting Started roadmap, FAQ drawer, and dual inquiry/booking forms.",
    },
    {
      src: "/images/mindcare-main.png",
      title: "Specialty Pathways & Confidential Consultation Intake",
      caption:
        "Calming, trust-first patient onboarding flow designed to reduce booking friction across mobile and desktop viewports.",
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

      <main className="mc-page">
        <style
          dangerouslySetInnerHTML={{
            __html: `
              .mc-page {
                background: #000000;
                color: #ffffff;
                font-family: var(--font-main), 'Satoshi', sans-serif;
                min-height: 100vh;
                padding-top: 130px;
                padding-bottom: 90px;
                overflow-x: hidden;
              }
              .mc-container {
                max-width: 1220px;
                margin: 0 auto;
                padding: 0 24px;
              }

              /* Breadcrumb & Navigation */
              .mc-back-nav {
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
              .mc-back-nav:hover {
                color: #1b7551;
              }
              .mc-back-nav svg {
                transition: transform 0.2s ease;
              }
              .mc-back-nav:hover svg {
                transform: translateX(-3px);
              }

              /* SECTION 1: TOP HERO VIDEO FRAME */
              .mc-hero-frame {
                border-radius: 24px;
                background: #0a0a0c;
                border: 1px solid rgba(255, 255, 255, 0.12);
                overflow: hidden;
                box-shadow: 0 28px 70px rgba(0, 0, 0, 0.75), 0 0 50px rgba(27, 117, 81, 0.1);
                margin-bottom: 72px;
              }
              .mc-hero-video-box {
                position: relative;
                background: #000000;
                display: flex;
                align-items: center;
                justify-content: center;
                overflow: hidden;
                width: 100%;
                aspect-ratio: 16 / 9;
              }
              .mc-hero-video-box img,
              .mc-hero-video-box video {
                width: 100%;
                height: 100%;
                object-fit: cover;
                display: block;
              }

              /* SECTION 2: THE CHALLENGE VS THE SOLUTION */
              .mc-split-section {
                display: grid;
                grid-template-columns: 1fr 1fr;
                gap: 56px;
                padding: 48px 0 72px;
                border-bottom: 1px solid rgba(255, 255, 255, 0.08);
              }
              .mc-split-col {
                text-align: left;
              }
              .mc-col-kicker {
                display: flex;
                align-items: center;
                gap: 8px;
                font-size: 12px;
                font-weight: 700;
                letter-spacing: 0.12em;
                text-transform: uppercase;
                margin-bottom: 18px;
              }
              .mc-col-kicker::before {
                content: "";
                display: inline-block;
                width: 18px;
                height: 2px;
              }
              .mc-col-kicker.sand {
                color: #f7f0e4;
              }
              .mc-col-kicker.sand::before {
                background: #f7f0e4;
              }
              .mc-col-kicker.emerald {
                color: #1b7551;
              }
              .mc-col-kicker.emerald::before {
                background: #1b7551;
              }
              .mc-col-title {
                font-size: clamp(28px, 3.2vw, 42px);
                font-weight: 800;
                letter-spacing: -0.025em;
                line-height: 1.14;
                color: #ffffff;
                margin: 0 0 24px 0;
              }
              .mc-col-body {
                font-size: 15.5px;
                line-height: 1.75;
                color: rgba(255, 255, 255, 0.72);
                margin: 0;
              }
              .mc-inline-badge {
                display: inline-flex;
                align-items: center;
                gap: 6px;
                padding: 2px 7px;
                border-radius: 6px;
                background: rgba(255, 255, 255, 0.08);
                border: 1px solid rgba(255, 255, 255, 0.14);
                font-family: monospace;
                font-size: 13px;
                color: #ffffff;
                vertical-align: middle;
                margin: 0 3px;
              }
              .mc-inline-color-box {
                width: 11px;
                height: 11px;
                border-radius: 3px;
                display: inline-block;
              }

              /* SECTION 3: BRAND DESIGN SYSTEM SPEC */
              .mc-spec-section {
                padding: 80px 0;
                border-bottom: 1px solid rgba(255, 255, 255, 0.08);
              }
              .mc-spec-container {
                background: #0a0a0d;
                border: 1px solid rgba(255, 255, 255, 0.12);
                border-radius: 24px;
                padding: 40px;
                box-shadow: 0 20px 50px rgba(0, 0, 0, 0.5);
              }
              .mc-spec-topbar {
                display: flex;
                align-items: flex-end;
                justify-content: space-between;
                margin-bottom: 36px;
                border-bottom: 1px solid rgba(255, 255, 255, 0.08);
                padding-bottom: 20px;
              }
              .mc-spec-heading-box {
                text-align: left;
              }
              .mc-spec-kicker {
                font-family: monospace;
                font-size: 11.5px;
                font-weight: 700;
                letter-spacing: 0.1em;
                color: #1b7551;
                margin-bottom: 6px;
                display: block;
              }
              .mc-spec-title {
                font-size: clamp(24px, 2.8vw, 36px);
                font-weight: 800;
                letter-spacing: -0.02em;
                color: #ffffff;
                margin: 0;
              }
              .mc-spec-type {
                font-family: monospace;
                font-size: 11.5px;
                font-weight: 600;
                letter-spacing: 0.1em;
                color: rgba(255, 255, 255, 0.4);
              }

              /* Swatch Cards Stack */
              .mc-swatch-list {
                display: flex;
                flex-direction: column;
                gap: 24px;
              }
              .mc-swatch-card {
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
              .mc-swatch-card:hover {
                border-color: rgba(255, 255, 255, 0.18);
                transform: translateY(-2px);
              }
              .mc-swatch-box {
                width: 100%;
                aspect-ratio: 1;
                border-radius: 16px;
                box-shadow: inset 0 0 0 1px rgba(255, 255, 255, 0.12);
              }
              .mc-swatch-info {
                display: flex;
                flex-direction: column;
                gap: 12px;
              }
              .mc-swatch-title-row {
                display: flex;
                align-items: baseline;
                gap: 10px;
                flex-wrap: wrap;
              }
              .mc-swatch-name {
                font-size: 19px;
                font-weight: 800;
                letter-spacing: 0.02em;
                color: #ffffff;
              }
              .mc-swatch-role {
                font-family: monospace;
                font-size: 11px;
                font-weight: 700;
                letter-spacing: 0.08em;
                color: #1b7551;
                text-transform: uppercase;
              }
              .mc-swatch-desc {
                font-size: 14px;
                line-height: 1.6;
                color: rgba(255, 255, 255, 0.65);
                margin: 0;
              }
              .mc-swatch-specs-grid {
                display: grid;
                grid-template-columns: repeat(3, 1fr);
                gap: 14px;
                padding: 12px 16px;
                background: rgba(255, 255, 255, 0.025);
                border: 1px solid rgba(255, 255, 255, 0.06);
                border-radius: 10px;
              }
              .mc-spec-item {
                display: flex;
                flex-direction: column;
                gap: 3px;
              }
              .mc-spec-label {
                font-family: monospace;
                font-size: 10px;
                font-weight: 600;
                letter-spacing: 0.08em;
                color: rgba(255, 255, 255, 0.4);
                text-transform: uppercase;
              }
              .mc-spec-value {
                font-family: monospace;
                font-size: 13px;
                font-weight: 700;
                color: #ffffff;
              }
              .mc-swatch-apps {
                font-size: 12.5px;
                line-height: 1.5;
                color: rgba(255, 255, 255, 0.52);
              }
              .mc-swatch-apps strong {
                font-family: monospace;
                font-size: 10.5px;
                font-weight: 700;
                letter-spacing: 0.06em;
                color: rgba(255, 255, 255, 0.75);
                text-transform: uppercase;
                margin-right: 6px;
              }

              /* SECTION 4: KEY IMPLEMENTATION & STRATEGIC OUTCOME */
              .mc-features-section {
                padding: 84px 0;
                border-bottom: 1px solid rgba(255, 255, 255, 0.08);
                text-align: left;
              }
              .mc-sec-kicker {
                font-family: monospace;
                font-size: 11.5px;
                font-weight: 700;
                letter-spacing: 0.12em;
                color: #1b7551;
                text-transform: uppercase;
                margin-bottom: 10px;
                display: block;
              }
              .mc-sec-title {
                font-size: clamp(30px, 3.6vw, 46px);
                font-weight: 800;
                letter-spacing: -0.025em;
                line-height: 1.12;
                color: #ffffff;
                margin: 0 0 14px 0;
              }
              .mc-feat-grid {
                display: grid;
                grid-template-columns: repeat(2, 1fr);
                gap: 1px;
                background: rgba(255, 255, 255, 0.08);
                border: 1px solid rgba(255, 255, 255, 0.08);
                border-radius: 20px;
                overflow: hidden;
                margin-top: 32px;
                margin-bottom: 48px;
              }
              .mc-feat-card {
                background: #070709;
                padding: 28px 30px;
                display: flex;
                flex-direction: column;
                gap: 14px;
                transition: background 0.25s ease;
              }
              .mc-feat-card:hover {
                background: #0d0d11;
              }
              .mc-feat-top {
                display: flex;
                align-items: center;
                justify-content: space-between;
              }
              .mc-feat-num {
                font-family: monospace;
                font-size: 11.5px;
                font-weight: 700;
                letter-spacing: 0.1em;
                color: #1b7551;
              }
              .mc-feat-icon-box {
                width: 32px;
                height: 32px;
                border-radius: 8px;
                background: rgba(255, 255, 255, 0.04);
                border: 1px solid rgba(255, 255, 255, 0.1);
                display: flex;
                align-items: center;
                justify-content: center;
                color: rgba(255, 255, 255, 0.75);
                transition: all 0.2s ease;
              }
              .mc-feat-card:hover .mc-feat-icon-box {
                background: rgba(27, 117, 81, 0.18);
                border-color: rgba(27, 117, 81, 0.45);
                color: #2ecc8f;
              }
              .mc-feat-info {
                display: flex;
                flex-direction: column;
                gap: 8px;
              }
              .mc-feat-title {
                font-size: 14px;
                font-weight: 800;
                letter-spacing: 0.05em;
                color: #ffffff;
                text-transform: uppercase;
                margin: 0;
              }
              .mc-feat-desc {
                font-size: 14px;
                line-height: 1.65;
                color: rgba(255, 255, 255, 0.62);
                margin: 0;
              }

              /* Outcome Box */
              .mc-outcome-box {
                text-align: left;
                background: radial-gradient(600px 260px at 0% 0%, rgba(27, 117, 81, 0.12) 0%, transparent 70%), #09090c;
                border: 1px solid rgba(255, 255, 255, 0.1);
                border-radius: 20px;
                padding: 36px 40px;
              }
              .mc-outcome-kicker {
                font-family: monospace;
                font-size: 11px;
                font-weight: 700;
                letter-spacing: 0.12em;
                color: #2ecc8f;
                text-transform: uppercase;
                margin-bottom: 10px;
                display: block;
              }
              .mc-outcome-title {
                font-size: clamp(24px, 2.6vw, 32px);
                font-weight: 800;
                letter-spacing: -0.02em;
                color: #ffffff;
                margin: 0 0 14px 0;
              }
              .mc-outcome-desc {
                font-size: 15.5px;
                line-height: 1.75;
                color: rgba(255, 255, 255, 0.72);
                max-width: 920px;
                margin: 0 0 26px 0;
              }
              .mc-outcome-pills {
                display: flex;
                flex-wrap: wrap;
                gap: 10px;
              }
              .mc-outcome-pill {
                padding: 7px 14px;
                border-radius: 8px;
                background: rgba(255, 255, 255, 0.03);
                border: 1px solid rgba(255, 255, 255, 0.1);
                font-family: monospace;
                font-size: 11px;
                font-weight: 600;
                letter-spacing: 0.06em;
                color: rgba(255, 255, 255, 0.82);
                text-transform: uppercase;
              }

              /* SECTION 5: PROJECT GALLERY */
              .mc-gallery-section {
                padding: 80px 0;
                border-bottom: 1px solid rgba(255, 255, 255, 0.08);
              }
              .mc-gallery-topbar {
                display: flex;
                align-items: flex-end;
                justify-content: space-between;
                margin-bottom: 36px;
              }
              .mc-gallery-ctrls {
                display: flex;
                align-items: center;
                gap: 10px;
              }
              .mc-gallery-btn {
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
              .mc-gallery-btn:hover {
                background: #1b7551;
                border-color: #1b7551;
                transform: scale(1.06);
              }
              .mc-gallery-stage {
                border-radius: 20px;
                background: #0a0a0d;
                border: 1px solid rgba(255, 255, 255, 0.12);
                padding: 16px;
                box-shadow: 0 24px 60px rgba(0, 0, 0, 0.6);
              }
              .mc-gallery-img-frame {
                width: 100%;
                border-radius: 14px;
                overflow: hidden;
                background: #000;
                display: flex;
                align-items: center;
                justify-content: center;
              }
              .mc-gallery-img-frame img {
                width: 100%;
                height: auto;
                max-height: 720px;
                object-fit: contain;
                display: block;
              }
              .mc-gallery-caption {
                padding: 20px 8px 8px;
                display: flex;
                align-items: center;
                justify-content: space-between;
                flex-wrap: wrap;
                gap: 14px;
                text-align: left;
              }
              .mc-gallery-info h4 {
                font-size: 16px;
                font-weight: 700;
                color: #ffffff;
                margin: 0 0 4px 0;
              }
              .mc-gallery-info p {
                font-size: 13.5px;
                color: rgba(255, 255, 255, 0.6);
                margin: 0;
              }
              .mc-gallery-counter {
                font-family: monospace;
                font-size: 12px;
                font-weight: 700;
                color: #2ecc8f;
                padding: 4px 12px;
                border-radius: 6px;
                background: rgba(27, 117, 81, 0.15);
                border: 1px solid rgba(27, 117, 81, 0.35);
              }

              /* SECTION 6: BOTTOM CTA ORB BOX */
              .mc-bottom-cta {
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
              .mc-bottom-cta-inner {
                position: relative;
                z-index: 2;
              }
              .mc-bottom-cta h3 {
                font-size: clamp(26px, 3.4vw, 38px);
                font-weight: 700;
                letter-spacing: -0.025em;
                color: #ffffff;
                margin: 0 0 16px 0;
              }
              .mc-bottom-cta h3 .serif-italic {
                font-family: var(--font-serif), 'Instrument Serif', serif;
                font-style: italic;
                font-weight: 400;
              }
              .mc-bottom-cta p {
                font-size: 16px;
                line-height: 1.65;
                color: rgba(255, 255, 255, 0.68);
                max-width: 600px;
                margin: 0 auto 30px;
              }
              .mc-cta-btn-row {
                display: flex;
                align-items: center;
                justify-content: center;
                gap: 14px;
                flex-wrap: wrap;
              }
              .mc-primary-cta {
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
              .mc-primary-cta:hover {
                background: #ff5a4a;
                transform: translateY(-2px);
                box-shadow: 0 10px 25px rgba(255, 69, 51, 0.45);
              }
              .mc-secondary-cta {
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
              .mc-secondary-cta:hover {
                background: rgba(255, 255, 255, 0.1);
                border-color: rgba(255, 255, 255, 0.25);
              }

              @media (max-width: 960px) {
                .mc-split-section {
                  grid-template-columns: 1fr;
                  gap: 36px;
                }
                .mc-swatch-card {
                  grid-template-columns: 1fr;
                  gap: 20px;
                }
                .mc-swatch-box {
                  max-width: 140px;
                }
                .mc-swatch-specs-grid {
                  grid-template-columns: 1fr;
                }
                .mc-feat-grid {
                  grid-template-columns: 1fr;
                }
              }

              @media (max-width: 640px) {
                .mc-page {
                  padding-top: 105px;
                  padding-bottom: 60px;
                }
                .mc-container {
                  padding: 0 16px;
                }
                .mc-spec-container {
                  padding: 24px 18px;
                }
                .mc-spec-topbar {
                  flex-direction: column;
                  align-items: flex-start;
                  gap: 8px;
                }
                .mc-outcome-box {
                  padding: 26px 20px;
                }
                .mc-bottom-cta {
                  padding: 40px 20px;
                }
                .mc-cta-btn-row a {
                  width: 100%;
                  justify-content: center;
                }
              }
            `,
          }}
        />

        <div className="mc-container">
          {/* Breadcrumb */}
          <Link href="/case-studies" className="mc-back-nav">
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
          <section className="mc-hero-frame">
            <div className="mc-hero-video-box">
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
                  src="/images/mindcare1.png"
                  alt="MindCare Clinical Therapy Platform"
                />
              )}
            </div>
          </section>

          {/* ========================================================
              SECTION 2: THE CHALLENGE VS THE SOLUTION
             ======================================================== */}
          <section className="mc-split-section">
            {/* The Challenge Column */}
            <div className="mc-split-col">
              <div className="mc-col-kicker sand">THE CHALLENGE</div>
              <h2 className="mc-col-title">
                IDENTIFYING
                <br />
                THE CORE PROBLEM.
              </h2>
              <p className="mc-col-body">
                She was a Clinical Psychologist from Canada who previously had
                no digital web presence. Therapeutic spaces must feel safe and
                simple. The major challenge was designing a warm, serene digital
                gateway that instantly replaces standard corporate coldness with
                a deep, healing reassurance, while presenting clear treatment
                pathways for vulnerable clients.
              </p>
            </div>

            {/* The Solution Column */}
            <div className="mc-split-col">
              <div className="mc-col-kicker emerald">THE SOLUTION</div>
              <h2 className="mc-col-title">
                DESIGNING
                <br />
                THE SOLUTION.
              </h2>
              <p className="mc-col-body">
                I engineered a minimalist, high-trust digital platform centered
                on ultimate simplicity and healing colors. The curated palette
                uses a vibrant Emerald Healing Green (
                <span className="mc-inline-badge">
                  <span
                    className="mc-inline-color-box"
                    style={{ background: "#1b7551" }}
                  />
                  #1b7551
                </span>
                ) for active clinical highlights, combined with warm sand beige (
                <span className="mc-inline-badge">
                  <span
                    className="mc-inline-color-box"
                    style={{ background: "#f7f0e4" }}
                  />
                  #f7f0e4
                </span>
                ) and a deep, healing dark forest green (
                <span className="mc-inline-badge">
                  <span
                    className="mc-inline-color-box"
                    style={{ background: "#1E3F20" }}
                  />
                  #1E3F20
                </span>
                ) that resembles restoration. To establish immediate
                doctor-patient trust, the landing page directly asks visitors
                why they chose to discuss their matters with her, guiding them
                seamlessly into her services, &apos;Getting Started&apos;
                roadmap, and an FAQ drawer. I also built two separate
                high-conversion forms: one for direct general inquiries, and one
                for private, secure session bookings.
              </p>
            </div>
          </section>

          {/* ========================================================
              SECTION 3: BRAND DESIGN SYSTEM SPEC
             ======================================================== */}
          <section className="mc-spec-section">
            <div className="mc-spec-container">
              <div className="mc-spec-topbar">
                <div className="mc-spec-heading-box">
                  <span className="mc-spec-kicker">SYSTEM SPEC // 01</span>
                  <h2 className="mc-spec-title">BRAND DESIGN SYSTEM</h2>
                </div>
                <div className="mc-spec-type">RGB / HEX / HSL</div>
              </div>

              <div className="mc-swatch-list">
                {/* Swatch 1: Sand Heritage Beige */}
                <div className="mc-swatch-card">
                  <div
                    className="mc-swatch-box"
                    style={{ background: "#f7f0e4" }}
                  />
                  <div className="mc-swatch-info">
                    <div className="mc-swatch-title-row">
                      <span className="mc-swatch-name">
                        SAND HERITAGE BEIGE
                      </span>
                      <span className="mc-swatch-role">
                        // HEALING FOUNDATION THEME
                      </span>
                    </div>
                    <p className="mc-swatch-desc">
                      A warm, premium sand beige selected to establish immediate
                      comfort. It serves as a gentle canvas contrast,
                      eliminating harsh absolute whites to cultivate a soothing
                      therapeutic digital experience.
                    </p>
                    <div className="mc-swatch-specs-grid">
                      <div className="mc-spec-item">
                        <span className="mc-spec-label">HEX CODE</span>
                        <span className="mc-spec-value">#f7f0e4</span>
                      </div>
                      <div className="mc-spec-item">
                        <span className="mc-spec-label">RGB SPEC</span>
                        <span className="mc-spec-value">rgb(247, 240, 228)</span>
                      </div>
                      <div className="mc-spec-item">
                        <span className="mc-spec-label">HSL VALUE</span>
                        <span className="mc-spec-value">hsl(38, 44%, 93%)</span>
                      </div>
                    </div>
                    <div className="mc-swatch-apps">
                      <strong>APPLICATIONS:</strong> Warm primary card
                      backgrounds, structural sections, soft content canvas
                      accents, and secondary text backgrounds.
                    </div>
                  </div>
                </div>

                {/* Swatch 2: Restorative Dark Green */}
                <div className="mc-swatch-card">
                  <div
                    className="mc-swatch-box"
                    style={{ background: "#1E3F20" }}
                  />
                  <div className="mc-swatch-info">
                    <div className="mc-swatch-title-row">
                      <span className="mc-swatch-name">
                        RESTORATIVE DARK GREEN
                      </span>
                      <span className="mc-swatch-role">
                        // PRIMARY ACCENT &amp; TRUST ANCHOR
                      </span>
                    </div>
                    <p className="mc-swatch-desc">
                      A deep, organic dark forest green representing healing,
                      clinical safety, and mental recovery. It gives the patient
                      immediate confidence in the doctor&apos;s professionalism
                      while inducing psychological calm.
                    </p>
                    <div className="mc-swatch-specs-grid">
                      <div className="mc-spec-item">
                        <span className="mc-spec-label">HEX CODE</span>
                        <span className="mc-spec-value">#1E3F20</span>
                      </div>
                      <div className="mc-spec-item">
                        <span className="mc-spec-label">RGB SPEC</span>
                        <span className="mc-spec-value">rgb(30, 63, 32)</span>
                      </div>
                      <div className="mc-spec-item">
                        <span className="mc-spec-label">HSL VALUE</span>
                        <span className="mc-spec-value">hsl(124, 35%, 18%)</span>
                      </div>
                    </div>
                    <div className="mc-swatch-apps">
                      <strong>APPLICATIONS:</strong> Primary typography
                      headings, high-contrast action CTAs, key brand highlights,
                      and interactive button active states.
                    </div>
                  </div>
                </div>

                {/* Swatch 3: Emerald Healing Green */}
                <div className="mc-swatch-card">
                  <div
                    className="mc-swatch-box"
                    style={{ background: "#1b7551" }}
                  />
                  <div className="mc-swatch-info">
                    <div className="mc-swatch-title-row">
                      <span className="mc-swatch-name">
                        EMERALD HEALING GREEN
                      </span>
                      <span className="mc-swatch-role">
                        // SECONDARY ACCENT &amp; GROWTH ANCHOR
                      </span>
                    </div>
                    <p className="mc-swatch-desc">
                      A vibrant emerald healing green that represents active
                      growth, mental balance, and peace. It provides a warm
                      clinical accent that bridges our deep forest green and
                      warm sand beige.
                    </p>
                    <div className="mc-swatch-specs-grid">
                      <div className="mc-spec-item">
                        <span className="mc-spec-label">HEX CODE</span>
                        <span className="mc-spec-value">#1b7551</span>
                      </div>
                      <div className="mc-spec-item">
                        <span className="mc-spec-label">RGB SPEC</span>
                        <span className="mc-spec-value">rgb(27, 117, 81)</span>
                      </div>
                      <div className="mc-spec-item">
                        <span className="mc-spec-label">HSL VALUE</span>
                        <span className="mc-spec-value">hsl(156, 62%, 28%)</span>
                      </div>
                    </div>
                    <div className="mc-swatch-apps">
                      <strong>APPLICATIONS:</strong> Supporting buttons, active
                      interactive states, hover-state card borders, and key
                      recovery highlights.
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* ========================================================
              SECTION 4: KEY IMPLEMENTATION & STRATEGIC OUTCOME
             ======================================================== */}
          <section className="mc-features-section">
            <span className="mc-sec-kicker">ENGINEERED DELIVERABLES</span>
            <h2 className="mc-sec-title">KEY IMPLEMENTATION &amp; FEATURES</h2>

            <div className="mc-feat-grid">
              {/* 01 */}
              <div className="mc-feat-card">
                <div className="mc-feat-top">
                  <span className="mc-feat-num">01</span>
                  <div className="mc-feat-icon-box">
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <circle cx="13.5" cy="6.5" r=".5" fill="currentColor" />
                      <circle cx="17.5" cy="10.5" r=".5" fill="currentColor" />
                      <circle cx="8.5" cy="7.5" r=".5" fill="currentColor" />
                      <circle cx="6.5" cy="12.5" r=".5" fill="currentColor" />
                      <path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.926 0 1.648-.746 1.648-1.688 0-.437-.18-.835-.437-1.125-.29-.289-.438-.652-.438-1.125a1.64 1.64 0 0 1 1.668-1.668h1.996c3.051 0 5.555-2.503 5.555-5.554C21.965 6.012 17.461 2 12 2z" />
                    </svg>
                  </div>
                </div>
                <div className="mc-feat-info">
                  <h3 className="mc-feat-title">HEALING VISUAL THEME</h3>
                  <p className="mc-feat-desc">
                    Serene user interface utilizing restorative dark green
                    (#1E3F20) and soft sand beige (#f7f0e4) tones.
                  </p>
                </div>
              </div>

              {/* 02 */}
              <div className="mc-feat-card">
                <div className="mc-feat-top">
                  <span className="mc-feat-num">02</span>
                  <div className="mc-feat-icon-box">
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
                    </svg>
                  </div>
                </div>
                <div className="mc-feat-info">
                  <h3 className="mc-feat-title">COMPASSIONATE TRUST FUNNEL</h3>
                  <p className="mc-feat-desc">
                    A prominent homepage trigger asking clients why they choose
                    her, driving instant, safe interaction.
                  </p>
                </div>
              </div>

              {/* 03 */}
              <div className="mc-feat-card">
                <div className="mc-feat-top">
                  <span className="mc-feat-num">03</span>
                  <div className="mc-feat-icon-box">
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                      <polyline points="22,6 12,13 2,6" />
                    </svg>
                  </div>
                </div>
                <div className="mc-feat-info">
                  <h3 className="mc-feat-title">BESPOKE GENERAL CONTACT FORM</h3>
                  <p className="mc-feat-desc">
                    A warm, simplified communication box for clients seeking
                    initial clinical queries.
                  </p>
                </div>
              </div>

              {/* 04 */}
              <div className="mc-feat-card">
                <div className="mc-feat-top">
                  <span className="mc-feat-num">04</span>
                  <div className="mc-feat-icon-box">
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
                      <line x1="16" y1="2" x2="16" y2="6" />
                      <line x1="8" y1="2" x2="8" y2="6" />
                      <line x1="3" y1="10" x2="21" y2="10" />
                    </svg>
                  </div>
                </div>
                <div className="mc-feat-info">
                  <h3 className="mc-feat-title">SECURE SESSION BOOKING FORM</h3>
                  <p className="mc-feat-desc">
                    A private, dedicated intake form designed to easily schedule
                    confidential consultations.
                  </p>
                </div>
              </div>

              {/* 05 */}
              <div className="mc-feat-card">
                <div className="mc-feat-top">
                  <span className="mc-feat-num">05</span>
                  <div className="mc-feat-icon-box">
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <polygon points="12 2 2 7 12 12 22 7 12 2" />
                      <polyline points="2 17 12 22 22 17" />
                      <polyline points="2 12 12 17 22 12" />
                    </svg>
                  </div>
                </div>
                <div className="mc-feat-info">
                  <h3 className="mc-feat-title">TREATMENT PATHWAYS DIRECTORY</h3>
                  <p className="mc-feat-desc">
                    An elegant services panel highlighting specialized
                    psychological care options.
                  </p>
                </div>
              </div>

              {/* 06 */}
              <div className="mc-feat-card">
                <div className="mc-feat-top">
                  <span className="mc-feat-num">06</span>
                  <div className="mc-feat-icon-box">
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <circle cx="12" cy="12" r="10" />
                      <path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3" />
                      <line x1="12" y1="17" x2="12.01" y2="17" />
                    </svg>
                  </div>
                </div>
                <div className="mc-feat-info">
                  <h3 className="mc-feat-title">GETTING STARTED &amp; FAQ SYSTEM</h3>
                  <p className="mc-feat-desc">
                    Simple, structured step-by-step onboarding directions and
                    answers to common mental health FAQs.
                  </p>
                </div>
              </div>
            </div>

            {/* Strategic Outcome */}
            <div className="mc-outcome-box">
              <span className="mc-outcome-kicker">RESULTS &amp; IMPACT</span>
              <h3 className="mc-outcome-title">THE STRATEGIC OUTCOME</h3>
              <p className="mc-outcome-desc">
                By transforming a clean slate into a beautiful digital
                sanctuary, I helped the psychologist launch her online practice
                with absolute trust. The compassionate homepage inquiry flow and
                dual-form system (Contact &amp; Booking) removed mental barriers
                for patients, driving a substantial boost in secure session
                inquiries.
              </p>

              <div className="mc-outcome-pills">
                <span className="mc-outcome-pill">
                  CANADIAN CLINICAL BRANDING
                </span>
                <span className="mc-outcome-pill">
                  HEALING VISUAL AESTHETICS SYSTEM
                </span>
                <span className="mc-outcome-pill">
                  COMPASSIONATE TRUST FUNNEL FLOW
                </span>
                <span className="mc-outcome-pill">
                  PATIENT GENERAL INQUIRY FORM
                </span>
                <span className="mc-outcome-pill">CLINICAL BOOKING ENGINE</span>
              </div>
            </div>
          </section>

          {/* ========================================================
              SECTION 5: VISUAL SHOWCASE / PROJECT GALLERY
             ======================================================== */}
          <section className="mc-gallery-section">
            <div className="mc-gallery-topbar">
              <div>
                <span className="mc-sec-kicker">VISUAL SHOWCASE</span>
                <h2 className="mc-sec-title" style={{ margin: 0 }}>
                  PROJECT GALLERY
                </h2>
              </div>

              <div className="mc-gallery-ctrls">
                <button
                  type="button"
                  className="mc-gallery-btn"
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
                  className="mc-gallery-btn"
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

            <div className="mc-gallery-stage">
              <div className="mc-gallery-img-frame">
                <img
                  src={galleryImages[activeGalleryIdx].src}
                  alt={galleryImages[activeGalleryIdx].title}
                />
              </div>

              <div className="mc-gallery-caption">
                <div className="mc-gallery-info">
                  <h4>{galleryImages[activeGalleryIdx].title}</h4>
                  <p>{galleryImages[activeGalleryIdx].caption}</p>
                </div>
                <div className="mc-gallery-counter">
                  0{activeGalleryIdx + 1} / 0{galleryImages.length}
                </div>
              </div>
            </div>
          </section>

          {/* ========================================================
              SECTION 6: BOTTOM ORB CTA BANNER
             ======================================================== */}
          <section className="mc-bottom-cta">
            <div className="mc-bottom-cta-inner">
              <h3>
                Need a High-Converting Engine Like This For{" "}
                <span className="serif-italic">Your Clients?</span>
              </h3>
              <p>
                Talk directly with Faizan &amp; Talha at Sky Ignition Labs. We
                engineer production Next.js websites, clinical booking portals,
                and custom web platforms under your agency brand.
              </p>
              <div className="mc-cta-btn-row">
                <Link href="/#contact" className="mc-primary-cta">
                  <span>Book a 30-Minute Partner Call</span>
                  <span>→</span>
                </Link>
                <Link href="/case-studies" className="mc-secondary-cta">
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
