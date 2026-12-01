"use client";

import { useState } from "react";
import Link from "next/link";
import MoreCaseStudies from "@/components/MoreCaseStudies";
import { SvgSprites, Navbar, Footer, ChatWidget } from "@/components";

export default function FaizanBanksCaseStudyPage() {
  const [videoSrc, setVideoSrc] = useState("/videos/faizanbanks.mp4");
  const [videoError, setVideoError] = useState(false);
  const [activeGalleryIdx, setActiveGalleryIdx] = useState(0);

  const galleryImages = [
    {
      src: "/images/faizanbanks.png",
      title: "FaizanBanks Gold Trading Mentorship & Execution Archive",
      caption:
        "Glassmorphic trading workstation UI featuring live Pips telemetry, Google Sheets lead capture, and student video testimonials.",
    },
    {
      src: "/images/faizanbanks-main.png",
      title: "Session Intake Funnel & Execution Chart Showcase",
      caption:
        "Responsive HTML mentorship landing experience with instant branded email notifications and verified trade log archives.",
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

      <main className="fb-page">
        <style
          dangerouslySetInnerHTML={{
            __html: `
              .fb-page {
                background: #000000;
                color: #ffffff;
                font-family: var(--font-main), 'Satoshi', sans-serif;
                min-height: 100vh;
                padding-top: 130px;
                padding-bottom: 90px;
                overflow-x: hidden;
              }
              .fb-container {
                max-width: 1220px;
                margin: 0 auto;
                padding: 0 24px;
              }

              /* Breadcrumb & Navigation */
              .fb-back-nav {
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
              .fb-back-nav:hover {
                color: #D4AF37;
              }
              .fb-back-nav svg {
                transition: transform 0.2s ease;
              }
              .fb-back-nav:hover svg {
                transform: translateX(-3px);
              }

              /* SECTION 1: TOP HERO VIDEO FRAME */
              .fb-hero-frame {
                border-radius: 24px;
                background: #0a0a0c;
                border: 1px solid rgba(255, 255, 255, 0.12);
                overflow: hidden;
                box-shadow: 0 28px 70px rgba(0, 0, 0, 0.75), 0 0 50px rgba(212, 175, 55, 0.08);
                margin-bottom: 72px;
              }
              .fb-hero-video-box {
                position: relative;
                background: #000000;
                display: flex;
                align-items: center;
                justify-content: center;
                overflow: hidden;
                width: 100%;
                aspect-ratio: 16 / 9;
              }
              .fb-hero-video-box img,
              .fb-hero-video-box video {
                width: 100%;
                height: 100%;
                object-fit: cover;
                display: block;
              }

              /* SECTION 2: THE CHALLENGE VS THE SOLUTION */
              .fb-split-section {
                display: grid;
                grid-template-columns: 1fr 1fr;
                gap: 56px;
                padding: 48px 0 72px;
                border-bottom: 1px solid rgba(255, 255, 255, 0.08);
              }
              .fb-split-col {
                text-align: left;
              }
              .fb-col-kicker {
                display: flex;
                align-items: center;
                gap: 8px;
                font-size: 12px;
                font-weight: 700;
                letter-spacing: 0.12em;
                text-transform: uppercase;
                margin-bottom: 18px;
              }
              .fb-col-kicker::before {
                content: "";
                display: inline-block;
                width: 18px;
                height: 2px;
              }
              .fb-col-kicker.gold {
                color: #D4AF37;
              }
              .fb-col-kicker.gold::before {
                background: #D4AF37;
              }
              .fb-col-kicker.aqua {
                color: #00BCD4;
              }
              .fb-col-kicker.aqua::before {
                background: #00BCD4;
              }
              .fb-col-title {
                font-size: clamp(28px, 3.2vw, 42px);
                font-weight: 800;
                letter-spacing: -0.025em;
                line-height: 1.14;
                color: #ffffff;
                margin: 0 0 24px 0;
              }
              .fb-col-body {
                font-size: 15.5px;
                line-height: 1.75;
                color: rgba(255, 255, 255, 0.72);
                margin: 0;
              }
              .fb-inline-badge {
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
              .fb-inline-color-box {
                width: 11px;
                height: 11px;
                border-radius: 3px;
                display: inline-block;
              }

              /* SECTION 3: BRAND DESIGN SYSTEM SPEC */
              .fb-spec-section {
                padding: 80px 0;
                border-bottom: 1px solid rgba(255, 255, 255, 0.08);
              }
              .fb-spec-container {
                background: #0a0a0d;
                border: 1px solid rgba(255, 255, 255, 0.12);
                border-radius: 24px;
                padding: 40px;
                box-shadow: 0 20px 50px rgba(0, 0, 0, 0.5);
              }
              .fb-spec-topbar {
                display: flex;
                align-items: flex-end;
                justify-content: space-between;
                margin-bottom: 36px;
                border-bottom: 1px solid rgba(255, 255, 255, 0.08);
                padding-bottom: 20px;
              }
              .fb-spec-heading-box {
                text-align: left;
              }
              .fb-spec-kicker {
                font-family: monospace;
                font-size: 11.5px;
                font-weight: 700;
                letter-spacing: 0.1em;
                color: #00BCD4;
                margin-bottom: 6px;
                display: block;
              }
              .fb-spec-title {
                font-size: clamp(24px, 2.8vw, 36px);
                font-weight: 800;
                letter-spacing: -0.02em;
                color: #ffffff;
                margin: 0;
              }
              .fb-spec-type {
                font-family: monospace;
                font-size: 11.5px;
                font-weight: 600;
                letter-spacing: 0.1em;
                color: rgba(255, 255, 255, 0.4);
              }

              /* Swatch Cards Stack */
              .fb-swatch-list {
                display: flex;
                flex-direction: column;
                gap: 24px;
              }
              .fb-swatch-card {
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
              .fb-swatch-card:hover {
                border-color: rgba(255, 255, 255, 0.18);
                transform: translateY(-2px);
              }
              .fb-swatch-box {
                width: 100%;
                aspect-ratio: 1;
                border-radius: 16px;
                box-shadow: inset 0 0 0 1px rgba(255, 255, 255, 0.12);
              }
              .fb-swatch-info {
                display: flex;
                flex-direction: column;
                gap: 12px;
              }
              .fb-swatch-title-row {
                display: flex;
                align-items: baseline;
                gap: 10px;
                flex-wrap: wrap;
              }
              .fb-swatch-name {
                font-size: 19px;
                font-weight: 800;
                letter-spacing: 0.02em;
                color: #ffffff;
              }
              .fb-swatch-role {
                font-family: monospace;
                font-size: 11px;
                font-weight: 700;
                letter-spacing: 0.08em;
                color: #00BCD4;
                text-transform: uppercase;
              }
              .fb-swatch-desc {
                font-size: 14px;
                line-height: 1.6;
                color: rgba(255, 255, 255, 0.65);
                margin: 0;
              }
              .fb-swatch-specs-grid {
                display: grid;
                grid-template-columns: repeat(3, 1fr);
                gap: 14px;
                padding: 12px 16px;
                background: rgba(255, 255, 255, 0.025);
                border: 1px solid rgba(255, 255, 255, 0.06);
                border-radius: 10px;
              }
              .fb-spec-item {
                display: flex;
                flex-direction: column;
                gap: 3px;
              }
              .fb-spec-label {
                font-family: monospace;
                font-size: 10px;
                font-weight: 600;
                letter-spacing: 0.08em;
                color: rgba(255, 255, 255, 0.4);
                text-transform: uppercase;
              }
              .fb-spec-value {
                font-family: monospace;
                font-size: 13px;
                font-weight: 700;
                color: #ffffff;
              }
              .fb-swatch-apps {
                font-size: 12.5px;
                line-height: 1.5;
                color: rgba(255, 255, 255, 0.52);
              }
              .fb-swatch-apps strong {
                font-family: monospace;
                font-size: 10.5px;
                font-weight: 700;
                letter-spacing: 0.06em;
                color: rgba(255, 255, 255, 0.75);
                text-transform: uppercase;
                margin-right: 6px;
              }

              /* SECTION 4: KEY IMPLEMENTATION & STRATEGIC OUTCOME */
              .fb-features-section {
                padding: 84px 0;
                border-bottom: 1px solid rgba(255, 255, 255, 0.08);
                text-align: left;
              }
              .fb-sec-kicker {
                font-family: monospace;
                font-size: 11.5px;
                font-weight: 700;
                letter-spacing: 0.12em;
                color: #00BCD4;
                text-transform: uppercase;
                margin-bottom: 10px;
                display: block;
              }
              .fb-sec-title {
                font-size: clamp(30px, 3.6vw, 46px);
                font-weight: 800;
                letter-spacing: -0.025em;
                line-height: 1.12;
                color: #ffffff;
                margin: 0 0 14px 0;
              }
              .fb-feat-grid {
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
              .fb-feat-card {
                background: #070709;
                padding: 28px 30px;
                display: flex;
                flex-direction: column;
                gap: 14px;
                transition: background 0.25s ease;
              }
              .fb-feat-card:hover {
                background: #0d0d11;
              }
              .fb-feat-top {
                display: flex;
                align-items: center;
                justify-content: space-between;
              }
              .fb-feat-num {
                font-family: monospace;
                font-size: 11.5px;
                font-weight: 700;
                letter-spacing: 0.1em;
                color: #00BCD4;
              }
              .fb-feat-icon-box {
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
              .fb-feat-card:hover .fb-feat-icon-box {
                background: rgba(212, 175, 55, 0.14);
                border-color: rgba(212, 175, 55, 0.4);
                color: #D4AF37;
              }
              .fb-feat-info {
                display: flex;
                flex-direction: column;
                gap: 8px;
              }
              .fb-feat-title {
                font-size: 14px;
                font-weight: 800;
                letter-spacing: 0.05em;
                color: #ffffff;
                text-transform: uppercase;
                margin: 0;
              }
              .fb-feat-desc {
                font-size: 14px;
                line-height: 1.65;
                color: rgba(255, 255, 255, 0.62);
                margin: 0;
              }

              /* Outcome Box */
              .fb-outcome-box {
                text-align: left;
                background: radial-gradient(600px 260px at 0% 0%, rgba(212, 175, 55, 0.09) 0%, transparent 70%), #09090c;
                border: 1px solid rgba(255, 255, 255, 0.1);
                border-radius: 20px;
                padding: 36px 40px;
              }
              .fb-outcome-kicker {
                font-family: monospace;
                font-size: 11px;
                font-weight: 700;
                letter-spacing: 0.12em;
                color: #D4AF37;
                text-transform: uppercase;
                margin-bottom: 10px;
                display: block;
              }
              .fb-outcome-title {
                font-size: clamp(24px, 2.6vw, 32px);
                font-weight: 800;
                letter-spacing: -0.02em;
                color: #ffffff;
                margin: 0 0 14px 0;
              }
              .fb-outcome-desc {
                font-size: 15.5px;
                line-height: 1.75;
                color: rgba(255, 255, 255, 0.72);
                max-width: 920px;
                margin: 0 0 26px 0;
              }
              .fb-outcome-pills {
                display: flex;
                flex-wrap: wrap;
                gap: 10px;
              }
              .fb-outcome-pill {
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
              .fb-gallery-section {
                padding: 80px 0;
                border-bottom: 1px solid rgba(255, 255, 255, 0.08);
              }
              .fb-gallery-topbar {
                display: flex;
                align-items: flex-end;
                justify-content: space-between;
                margin-bottom: 36px;
              }
              .fb-gallery-ctrls {
                display: flex;
                align-items: center;
                gap: 10px;
              }
              .fb-gallery-btn {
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
              .fb-gallery-btn:hover {
                background: #D4AF37;
                border-color: #D4AF37;
                color: #000000;
                transform: scale(1.06);
              }
              .fb-gallery-stage {
                border-radius: 20px;
                background: #0a0a0d;
                border: 1px solid rgba(255, 255, 255, 0.12);
                padding: 16px;
                box-shadow: 0 24px 60px rgba(0, 0, 0, 0.6);
              }
              .fb-gallery-img-frame {
                width: 100%;
                border-radius: 14px;
                overflow: hidden;
                background: #000;
                display: flex;
                align-items: center;
                justify-content: center;
              }
              .fb-gallery-img-frame img {
                width: 100%;
                height: auto;
                max-height: 720px;
                object-fit: contain;
                display: block;
              }
              .fb-gallery-caption {
                padding: 20px 8px 8px;
                display: flex;
                align-items: center;
                justify-content: space-between;
                flex-wrap: wrap;
                gap: 14px;
                text-align: left;
              }
              .fb-gallery-info h4 {
                font-size: 16px;
                font-weight: 700;
                color: #ffffff;
                margin: 0 0 4px 0;
              }
              .fb-gallery-info p {
                font-size: 13.5px;
                color: rgba(255, 255, 255, 0.6);
                margin: 0;
              }
              .fb-gallery-counter {
                font-family: monospace;
                font-size: 12px;
                font-weight: 700;
                color: #D4AF37;
                padding: 4px 12px;
                border-radius: 6px;
                background: rgba(212, 175, 55, 0.12);
                border: 1px solid rgba(212, 175, 55, 0.28);
              }

              /* SECTION 6: BOTTOM CTA ORB BOX */
              .fb-bottom-cta {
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
              .fb-bottom-cta-inner {
                position: relative;
                z-index: 2;
              }
              .fb-bottom-cta h3 {
                font-size: clamp(26px, 3.4vw, 38px);
                font-weight: 700;
                letter-spacing: -0.025em;
                color: #ffffff;
                margin: 0 0 16px 0;
              }
              .fb-bottom-cta h3 .serif-italic {
                font-family: var(--font-serif), 'Instrument Serif', serif;
                font-style: italic;
                font-weight: 400;
              }
              .fb-bottom-cta p {
                font-size: 16px;
                line-height: 1.65;
                color: rgba(255, 255, 255, 0.68);
                max-width: 600px;
                margin: 0 auto 30px;
              }
              .fb-cta-btn-row {
                display: flex;
                align-items: center;
                justify-content: center;
                gap: 14px;
                flex-wrap: wrap;
              }
              .fb-primary-cta {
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
              .fb-primary-cta:hover {
                background: #ff5a4a;
                transform: translateY(-2px);
                box-shadow: 0 10px 25px rgba(255, 69, 51, 0.45);
              }
              .fb-secondary-cta {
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
              .fb-secondary-cta:hover {
                background: rgba(255, 255, 255, 0.1);
                border-color: rgba(255, 255, 255, 0.25);
              }

              @media (max-width: 960px) {
                .fb-split-section {
                  grid-template-columns: 1fr;
                  gap: 36px;
                }
                .fb-swatch-card {
                  grid-template-columns: 1fr;
                  gap: 20px;
                }
                .fb-swatch-box {
                  max-width: 140px;
                }
                .fb-swatch-specs-grid {
                  grid-template-columns: 1fr;
                }
                .fb-feat-grid {
                  grid-template-columns: 1fr;
                }
              }

              @media (max-width: 640px) {
                .fb-page {
                  padding-top: 105px;
                  padding-bottom: 60px;
                }
                .fb-container {
                  padding: 0 16px;
                }
                .fb-spec-container {
                  padding: 24px 18px;
                }
                .fb-spec-topbar {
                  flex-direction: column;
                  align-items: flex-start;
                  gap: 8px;
                }
                .fb-outcome-box {
                  padding: 26px 20px;
                }
                .fb-bottom-cta {
                  padding: 40px 20px;
                }
                .fb-cta-btn-row a {
                  width: 100%;
                  justify-content: center;
                }
              }
            `,
          }}
        />

        <div className="fb-container">
          {/* Breadcrumb */}
          <Link href="/case-studies" className="fb-back-nav">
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
          <section className="fb-hero-frame">
            <div className="fb-hero-video-box">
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
                  src="/images/faizanbanks.png"
                  alt="FaizanBanks Gold Trading Mentorship Platform"
                />
              )}
            </div>
          </section>

          {/* ========================================================
              SECTION 2: THE CHALLENGE VS THE SOLUTION
             ======================================================== */}
          <section className="fb-split-section">
            {/* The Challenge Column */}
            <div className="fb-split-col">
              <div className="fb-col-kicker gold">THE CHALLENGE</div>
              <h2 className="fb-col-title">
                IDENTIFYING
                <br />
                THE CORE PROBLEM.
              </h2>
              <p className="fb-col-body">
                Faizan had no prior web presence. He needed to establish an
                instant, high-trust digital platform to launch his specialized
                gold trading mentorship program. The primary objective was to
                engineer a clean, premium landing page that captivates
                prospective students and converts visitors into warm leads using
                an interactive inquiry system.
              </p>
            </div>

            {/* The Solution Column */}
            <div className="fb-split-col">
              <div className="fb-col-kicker aqua">THE SOLUTION</div>
              <h2 className="fb-col-title">
                DESIGNING
                <br />
                THE SOLUTION.
              </h2>
              <p className="fb-col-body">
                I engineered a bespoke, high-converting landing page wrapped in
                frosted glassmorphic UI containers. I selected an elegant gold
                color palette (
                <span className="fb-inline-badge">
                  <span
                    className="fb-inline-color-box"
                    style={{ background: "#D4AF37" }}
                  />
                  #D4AF37
                </span>
                ) to highlight his specialization in gold trading, supported by
                trading graph indicators like aqua blue (
                <span className="fb-inline-badge">
                  <span
                    className="fb-inline-color-box"
                    style={{ background: "#00BCD4" }}
                  />
                  #00BCD4
                </span>
                ) and alert crimson (
                <span className="fb-inline-badge">
                  <span
                    className="fb-inline-color-box"
                    style={{ background: "#F23645" }}
                  />
                  #F23645
                </span>
                ) to showcase actual trade statistics (secured Pips, duration,
                buy/sell flags). To automate lead captures, I securely connected
                the custom inquiry box to Google Sheets. Finally, I integrated
                dedicated high-impact video testimonials from successful students
                to drive immediate user trust.
              </p>
            </div>
          </section>

          {/* ========================================================
              SECTION 3: BRAND DESIGN SYSTEM SPEC
             ======================================================== */}
          <section className="fb-spec-section">
            <div className="fb-spec-container">
              <div className="fb-spec-topbar">
                <div className="fb-spec-heading-box">
                  <span className="fb-spec-kicker">SYSTEM SPEC // 01</span>
                  <h2 className="fb-spec-title">BRAND DESIGN SYSTEM</h2>
                </div>
                <div className="fb-spec-type">RGB / HEX / HSL</div>
              </div>

              <div className="fb-swatch-list">
                {/* Swatch 1: Liquid Market Gold */}
                <div className="fb-swatch-card">
                  <div
                    className="fb-swatch-box"
                    style={{ background: "#D4AF37" }}
                  />
                  <div className="fb-swatch-info">
                    <div className="fb-swatch-title-row">
                      <span className="fb-swatch-name">LIQUID MARKET GOLD</span>
                      <span className="fb-swatch-role">
                        // PRIMARY BRAND ACCENT
                      </span>
                    </div>
                    <p className="fb-swatch-desc">
                      Specially selected to match Faizan&apos;s core market
                      expertise in gold asset trading. This premium gold tone
                      establishes immediate financial authority and represents
                      high-value growth.
                    </p>
                    <div className="fb-swatch-specs-grid">
                      <div className="fb-spec-item">
                        <span className="fb-spec-label">HEX CODE</span>
                        <span className="fb-spec-value">#D4AF37</span>
                      </div>
                      <div className="fb-spec-item">
                        <span className="fb-spec-label">RGB SPEC</span>
                        <span className="fb-spec-value">rgb(212, 175, 55)</span>
                      </div>
                      <div className="fb-spec-item">
                        <span className="fb-spec-label">HSL VALUE</span>
                        <span className="fb-spec-value">hsl(46, 65%, 52%)</span>
                      </div>
                    </div>
                    <div className="fb-swatch-apps">
                      <strong>APPLICATIONS:</strong> Bespoke highlights, premium
                      typography emphasis, asset selection tabs, and
                      high-converting CTA backdrops.
                    </div>
                  </div>
                </div>

                {/* Swatch 2: Aqua Bullish Indicator */}
                <div className="fb-swatch-card">
                  <div
                    className="fb-swatch-box"
                    style={{ background: "#00BCD4" }}
                  />
                  <div className="fb-swatch-info">
                    <div className="fb-swatch-title-row">
                      <span className="fb-swatch-name">
                        AQUA BULLISH INDICATOR
                      </span>
                      <span className="fb-swatch-role">
                        // TECHNICAL CHART HIGHLIGHT
                      </span>
                    </div>
                    <p className="fb-swatch-desc">
                      Adapted from real-time trading technical charts. This
                      vibrant aqua represents bullish momentum, growth, and
                      successfully secured buy-side trade pips.
                    </p>
                    <div className="fb-swatch-specs-grid">
                      <div className="fb-spec-item">
                        <span className="fb-spec-label">HEX CODE</span>
                        <span className="fb-spec-value">#00BCD4</span>
                      </div>
                      <div className="fb-spec-item">
                        <span className="fb-spec-label">RGB SPEC</span>
                        <span className="fb-spec-value">rgb(0, 188, 212)</span>
                      </div>
                      <div className="fb-spec-item">
                        <span className="fb-spec-label">HSL VALUE</span>
                        <span className="fb-spec-value">hsl(187, 100%, 42%)</span>
                      </div>
                    </div>
                    <div className="fb-swatch-apps">
                      <strong>APPLICATIONS:</strong> Bullish trade trends, Pips
                      count showcases, buy transaction logs, and success badges.
                    </div>
                  </div>
                </div>

                {/* Swatch 3: Bearish Alert Crimson */}
                <div className="fb-swatch-card">
                  <div
                    className="fb-swatch-box"
                    style={{ background: "#F23645" }}
                  />
                  <div className="fb-swatch-info">
                    <div className="fb-swatch-title-row">
                      <span className="fb-swatch-name">
                        BEARISH ALERT CRIMSON
                      </span>
                      <span className="fb-swatch-role">
                        // SELL SIGNAL ACCENT
                      </span>
                    </div>
                    <p className="fb-swatch-desc">
                      A technical trading color representing bear-side
                      transactions and market triggers. Combined with gold and
                      aqua, it perfectly matches the real-world trading graph
                      environments students use daily.
                    </p>
                    <div className="fb-swatch-specs-grid">
                      <div className="fb-spec-item">
                        <span className="fb-spec-label">HEX CODE</span>
                        <span className="fb-spec-value">#F23645</span>
                      </div>
                      <div className="fb-spec-item">
                        <span className="fb-spec-label">RGB SPEC</span>
                        <span className="fb-spec-value">rgb(242, 54, 69)</span>
                      </div>
                      <div className="fb-spec-item">
                        <span className="fb-spec-label">HSL VALUE</span>
                        <span className="fb-spec-value">hsl(355, 88%, 58%)</span>
                      </div>
                    </div>
                    <div className="fb-swatch-apps">
                      <strong>APPLICATIONS:</strong> Sell transaction markers,
                      resistance line highlights, and high-contrast dashboard
                      values.
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* ========================================================
              SECTION 4: KEY IMPLEMENTATION & STRATEGIC OUTCOME
             ======================================================== */}
          <section className="fb-features-section">
            <span className="fb-sec-kicker">ENGINEERED DELIVERABLES</span>
            <h2 className="fb-sec-title">KEY IMPLEMENTATION &amp; FEATURES</h2>

            <div className="fb-feat-grid">
              {/* 01 */}
              <div className="fb-feat-card">
                <div className="fb-feat-top">
                  <span className="fb-feat-num">01</span>
                  <div className="fb-feat-icon-box">
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <circle cx="13.5" cy="6.5" r=".5" fill="currentColor" />
                      <circle cx="17.5" cy="10.5" r=".5" fill="currentColor" />
                      <circle cx="8.5" cy="7.5" r=".5" fill="currentColor" />
                      <circle cx="6.5" cy="12.5" r=".5" fill="currentColor" />
                      <path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.926 0 1.648-.746 1.648-1.688 0-.437-.18-.835-.437-1.125-.29-.289-.438-.652-.438-1.125a1.64 1.64 0 0 1 1.668-1.668h1.996c3.051 0 5.555-2.503 5.555-5.554C21.965 6.012 17.461 2 12 2z" />
                    </svg>
                  </div>
                </div>
                <div className="fb-feat-info">
                  <h3 className="fb-feat-title">GOLD SPECIALIZATION THEME</h3>
                  <p className="fb-feat-desc">
                    Premium visual styling utilizing custom liquid gold branding
                    (#D4AF37) to showcase asset expertise.
                  </p>
                </div>
              </div>

              {/* 02 */}
              <div className="fb-feat-card">
                <div className="fb-feat-top">
                  <span className="fb-feat-num">02</span>
                  <div className="fb-feat-icon-box">
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                      <polyline points="14 2 14 8 20 8" />
                      <line x1="16" y1="13" x2="8" y2="13" />
                      <line x1="16" y1="17" x2="8" y2="17" />
                    </svg>
                  </div>
                </div>
                <div className="fb-feat-info">
                  <h3 className="fb-feat-title">BESPOKE LEAD CAPTURE</h3>
                  <p className="fb-feat-desc">
                    An interactive inquiry and subscription form integrated
                    directly with Google Sheets for real-time lead routing.
                  </p>
                </div>
              </div>

              {/* 03 */}
              <div className="fb-feat-card">
                <div className="fb-feat-top">
                  <span className="fb-feat-num">03</span>
                  <div className="fb-feat-icon-box">
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <rect x="3" y="3" width="18" height="18" rx="2" ry="2" />
                      <line x1="3" y1="9" x2="21" y2="9" />
                      <line x1="9" y1="21" x2="9" y2="9" />
                    </svg>
                  </div>
                </div>
                <div className="fb-feat-info">
                  <h3 className="fb-feat-title">GLASSMORPHISM STYLING</h3>
                  <p className="fb-feat-desc">
                    Sleek frosted glass cards overlaid on clean grids to
                    represent a professional financial workstation.
                  </p>
                </div>
              </div>

              {/* 04 */}
              <div className="fb-feat-card">
                <div className="fb-feat-top">
                  <span className="fb-feat-num">04</span>
                  <div className="fb-feat-icon-box">
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <polyline points="22 12 18 12 15 21 9 3 6 12 2 12" />
                    </svg>
                  </div>
                </div>
                <div className="fb-feat-info">
                  <h3 className="fb-feat-title">DYNAMIC TRADE LOGS</h3>
                  <p className="fb-feat-desc">
                    Custom statistics dashboard highlighting pips secured,
                    transaction duration, and buy/sell status.
                  </p>
                </div>
              </div>

              {/* 05 */}
              <div className="fb-feat-card">
                <div className="fb-feat-top">
                  <span className="fb-feat-num">05</span>
                  <div className="fb-feat-icon-box">
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <line x1="18" y1="20" x2="18" y2="10" />
                      <line x1="12" y1="20" x2="12" y2="4" />
                      <line x1="6" y1="20" x2="6" y2="14" />
                    </svg>
                  </div>
                </div>
                <div className="fb-feat-info">
                  <h3 className="fb-feat-title">AQUA &amp; CRIMSON VISUALIZER</h3>
                  <p className="fb-feat-desc">
                    Colorful chart accents (#00BCD4 &amp; #F23645) mimicking
                    standard trading graph environments.
                  </p>
                </div>
              </div>

              {/* 06 */}
              <div className="fb-feat-card">
                <div className="fb-feat-top">
                  <span className="fb-feat-num">06</span>
                  <div className="fb-feat-icon-box">
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <polygon points="23 7 16 12 23 17 23 7" />
                      <rect x="1" y="5" width="15" height="14" rx="2" ry="2" />
                    </svg>
                  </div>
                </div>
                <div className="fb-feat-info">
                  <h3 className="fb-feat-title">STUDENT VIDEO TESTIMONIAL GRID</h3>
                  <p className="fb-feat-desc">
                    Dedicated high-impact video testimonial grid displaying
                    students&apos; live trading success stories.
                  </p>
                </div>
              </div>
            </div>

            {/* Strategic Outcome */}
            <div className="fb-outcome-box">
              <span className="fb-outcome-kicker">RESULTS &amp; IMPACT</span>
              <h3 className="fb-outcome-title">THE STRATEGIC OUTCOME</h3>
              <p className="fb-outcome-desc">
                By transforming a blank slate into a premier digital platform built
                with clean, lightweight HTML, Faizan established direct authority in
                the gold trading market. The integration of frictionless glassmorphic
                lead capture forms directly linked to Google Sheets resulted in
                hundreds of qualified student sign-ups, while also sending Faizan an
                instant notification email formatted in his own branded email
                template, and student video testimonials established a high-trust
                conversion loop.
              </p>

              <div className="fb-outcome-pills">
                <span className="fb-outcome-pill">
                  GOLD TRADING BRAND AESTHETICS
                </span>
                <span className="fb-outcome-pill">GLASSMORPHIC UI DESIGN</span>
                <span className="fb-outcome-pill">
                  GOOGLE SHEETS API INTEGRATION
                </span>
                <span className="fb-outcome-pill">
                  BRANDED INSTANT EMAIL ALERTS
                </span>
                <span className="fb-outcome-pill">CLEAN HTML ARCHITECTURE</span>
                <span className="fb-outcome-pill">VIDEO SOCIAL PROOF HUB</span>
              </div>

              <div style={{ marginTop: "22px" }}>
                <a
                  href="https://www.faizanbanks.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: "8px",
                    padding: "10px 18px",
                    borderRadius: "7px",
                    background: "#ff4533",
                    color: "#ffffff",
                    fontSize: "13.5px",
                    fontWeight: 600,
                    textDecoration: "none",
                  }}
                >
                  <span>Visit Live Site (faizanbanks.com)</span>
                  <span>→</span>
                </a>
              </div>
            </div>
          </section>

          {/* ========================================================
              SECTION 5: VISUAL SHOWCASE / PROJECT GALLERY
             ======================================================== */}
          <section className="fb-gallery-section">
            <div className="fb-gallery-topbar">
              <div>
                <span className="fb-sec-kicker">VISUAL SHOWCASE</span>
                <h2 className="fb-sec-title" style={{ margin: 0 }}>
                  PROJECT GALLERY
                </h2>
              </div>

              <div className="fb-gallery-ctrls">
                <button
                  type="button"
                  className="fb-gallery-btn"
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
                  className="fb-gallery-btn"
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

            <div className="fb-gallery-stage">
              <div className="fb-gallery-img-frame">
                <img
                  src={galleryImages[activeGalleryIdx].src}
                  alt={galleryImages[activeGalleryIdx].title}
                />
              </div>

              <div className="fb-gallery-caption">
                <div className="fb-gallery-info">
                  <h4>{galleryImages[activeGalleryIdx].title}</h4>
                  <p>{galleryImages[activeGalleryIdx].caption}</p>
                </div>
                <div className="fb-gallery-counter">
                  0{activeGalleryIdx + 1} / 0{galleryImages.length}
                </div>
              </div>
            </div>
          </section>

          {/* ========================================================
              SECTION 6: BOTTOM ORB CTA BANNER
             ======================================================== */}
          <section className="fb-bottom-cta">
            <div className="fb-bottom-cta-inner">
              <h3>
                Need a High-Converting Engine Like This For{" "}
                <span className="serif-italic">Your Clients?</span>
              </h3>
              <p>
                Talk directly with Faizan &amp; Talha at Sky Ignition Labs. We
                engineer production Next.js websites, high-ticket mentorship
                funnels, and custom web platforms under your agency brand.
              </p>
              <div className="fb-cta-btn-row">
                <Link href="/#contact" className="fb-primary-cta">
                  <span>Book a 30-Minute Partner Call</span>
                  <span>→</span>
                </Link>
                <Link href="/case-studies" className="fb-secondary-cta">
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
