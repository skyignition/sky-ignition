"use client";

import { useState } from "react";
import Link from "next/link";
import MoreCaseStudies from "@/components/MoreCaseStudies";
import { SvgSprites, Navbar, Footer, ChatWidget } from "@/components";

export default function RevenueRoomCaseStudyPage() {
  const [videoSrc, setVideoSrc] = useState("/videos/reveune.mp4");
  const [videoError, setVideoError] = useState(false);
  const [activeGalleryIdx, setActiveGalleryIdx] = useState(0);

  const galleryImages = [
    {
      src: "/images/revenue1.png",
      title: "Revenue Room Digital Growth & Performance Agency",
      caption:
        "High-converting agency platform featuring electric volt lime (#d8fc4d) accents, dedicated individual service pages, and instant consultation intake.",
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

      <main className="rr-page">
        <style
          dangerouslySetInnerHTML={{
            __html: `
              .rr-page {
                background: #0c0d0d;
                color: #ffffff;
                font-family: var(--font-main), 'Satoshi', sans-serif;
                min-height: 100vh;
                padding-top: 130px;
                padding-bottom: 90px;
                overflow-x: hidden;
              }
              .rr-container {
                max-width: 1220px;
                margin: 0 auto;
                padding: 0 24px;
              }

              /* Breadcrumb & Navigation */
              .rr-back-nav {
                display: inline-flex;
                align-items: center;
                gap: 9px;
                color: #9d9d9e;
                text-decoration: none;
                font-size: 13.5px;
                font-weight: 500;
                margin-bottom: 28px;
                transition: color 0.2s ease;
              }
              .rr-back-nav:hover {
                color: #d8fc4d;
              }
              .rr-back-nav svg {
                transition: transform 0.2s ease;
              }
              .rr-back-nav:hover svg {
                transform: translateX(-3px);
              }

              /* SECTION 1: TOP HERO VIDEO FRAME */
              .rr-hero-frame {
                border-radius: 24px;
                background: #0c0d0d;
                border: 1px solid rgba(255, 255, 255, 0.12);
                overflow: hidden;
                box-shadow: 0 28px 70px rgba(0, 0, 0, 0.75), 0 0 50px rgba(216, 252, 77, 0.08);
                margin-bottom: 72px;
              }
              .rr-hero-video-box {
                position: relative;
                background: #000000;
                display: flex;
                align-items: center;
                justify-content: center;
                overflow: hidden;
                width: 100%;
                aspect-ratio: 16 / 9;
              }
              .rr-hero-video-box img,
              .rr-hero-video-box video {
                width: 100%;
                height: 100%;
                object-fit: cover;
                display: block;
              }

              /* SECTION 2: THE CHALLENGE VS THE SOLUTION */
              .rr-split-section {
                display: grid;
                grid-template-columns: 1fr 1fr;
                gap: 56px;
                padding: 48px 0 72px;
                border-bottom: 1px solid rgba(255, 255, 255, 0.08);
              }
              .rr-split-col {
                text-align: left;
              }
              .rr-col-kicker {
                display: flex;
                align-items: center;
                gap: 8px;
                font-size: 12px;
                font-weight: 700;
                letter-spacing: 0.12em;
                text-transform: uppercase;
                margin-bottom: 18px;
              }
              .rr-col-kicker::before {
                content: "";
                display: inline-block;
                width: 18px;
                height: 2px;
              }
              .rr-col-kicker.gray {
                color: #9d9d9e;
              }
              .rr-col-kicker.gray::before {
                background: #9d9d9e;
              }
              .rr-col-kicker.lime {
                color: #d8fc4d;
              }
              .rr-col-kicker.lime::before {
                background: #d8fc4d;
              }
              .rr-col-title {
                font-size: clamp(28px, 3.2vw, 42px);
                font-weight: 800;
                letter-spacing: -0.025em;
                line-height: 1.14;
                color: #ffffff;
                margin: 0 0 24px 0;
              }
              .rr-col-body {
                font-size: 15.5px;
                line-height: 1.75;
                color: #9d9d9e;
                margin: 0;
              }
              .rr-inline-badge {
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
              .rr-inline-color-box {
                width: 11px;
                height: 11px;
                border-radius: 3px;
                display: inline-block;
              }

              /* SECTION 3: BRAND DESIGN SYSTEM SPEC */
              .rr-spec-section {
                padding: 80px 0;
                border-bottom: 1px solid rgba(255, 255, 255, 0.08);
              }
              .rr-spec-container {
                background: #0a0b0b;
                border: 1px solid rgba(255, 255, 255, 0.12);
                border-radius: 24px;
                padding: 40px;
                box-shadow: 0 20px 50px rgba(0, 0, 0, 0.5);
              }
              .rr-spec-topbar {
                display: flex;
                align-items: flex-end;
                justify-content: space-between;
                margin-bottom: 36px;
                border-bottom: 1px solid rgba(255, 255, 255, 0.08);
                padding-bottom: 20px;
              }
              .rr-spec-heading-box {
                text-align: left;
              }
              .rr-spec-kicker {
                font-family: monospace;
                font-size: 11.5px;
                font-weight: 700;
                letter-spacing: 0.1em;
                color: #d8fc4d;
                margin-bottom: 6px;
                display: block;
              }
              .rr-spec-title {
                font-size: clamp(24px, 2.8vw, 36px);
                font-weight: 800;
                letter-spacing: -0.02em;
                color: #ffffff;
                margin: 0;
              }
              .rr-spec-type {
                font-family: monospace;
                font-size: 11.5px;
                font-weight: 600;
                letter-spacing: 0.1em;
                color: #9d9d9e;
              }

              /* Swatch Cards Stack */
              .rr-swatch-list {
                display: flex;
                flex-direction: column;
                gap: 24px;
              }
              .rr-swatch-card {
                display: grid;
                grid-template-columns: 180px 1fr;
                gap: 32px;
                background: #060707;
                border: 1px solid rgba(255, 255, 255, 0.08);
                border-radius: 18px;
                padding: 26px;
                align-items: center;
                text-align: left;
                transition: border-color 0.2s ease, transform 0.2s ease;
              }
              .rr-swatch-card:hover {
                border-color: rgba(216, 252, 77, 0.3);
                transform: translateY(-2px);
              }
              .rr-swatch-box {
                width: 100%;
                aspect-ratio: 1;
                border-radius: 16px;
                box-shadow: inset 0 0 0 1px rgba(255, 255, 255, 0.12);
              }
              .rr-swatch-info {
                display: flex;
                flex-direction: column;
                gap: 12px;
              }
              .rr-swatch-title-row {
                display: flex;
                align-items: baseline;
                gap: 10px;
                flex-wrap: wrap;
              }
              .rr-swatch-name {
                font-size: 19px;
                font-weight: 800;
                letter-spacing: 0.02em;
                color: #ffffff;
              }
              .rr-swatch-role {
                font-family: monospace;
                font-size: 11px;
                font-weight: 700;
                letter-spacing: 0.08em;
                color: #d8fc4d;
                text-transform: uppercase;
              }
              .rr-swatch-desc {
                font-size: 14px;
                line-height: 1.6;
                color: #9d9d9e;
                margin: 0;
              }
              .rr-swatch-specs-grid {
                display: grid;
                grid-template-columns: repeat(3, 1fr);
                gap: 14px;
                padding: 12px 16px;
                background: rgba(255, 255, 255, 0.025);
                border: 1px solid rgba(255, 255, 255, 0.06);
                border-radius: 10px;
              }
              .rr-spec-item {
                display: flex;
                flex-direction: column;
                gap: 3px;
              }
              .rr-spec-label {
                font-family: monospace;
                font-size: 10px;
                font-weight: 600;
                letter-spacing: 0.08em;
                color: #9d9d9e;
                text-transform: uppercase;
              }
              .rr-spec-value {
                font-family: monospace;
                font-size: 13px;
                font-weight: 700;
                color: #ffffff;
              }
              .rr-swatch-apps {
                font-size: 12.5px;
                line-height: 1.5;
                color: #9d9d9e;
              }
              .rr-swatch-apps strong {
                font-family: monospace;
                font-size: 10.5px;
                font-weight: 700;
                letter-spacing: 0.06em;
                color: #ffffff;
                text-transform: uppercase;
                margin-right: 6px;
              }

              /* SECTION 4: KEY IMPLEMENTATION & STRATEGIC OUTCOME */
              .rr-features-section {
                padding: 84px 0;
                border-bottom: 1px solid rgba(255, 255, 255, 0.08);
                text-align: left;
              }
              .rr-sec-kicker {
                font-family: monospace;
                font-size: 11.5px;
                font-weight: 700;
                letter-spacing: 0.12em;
                color: #d8fc4d;
                text-transform: uppercase;
                margin-bottom: 10px;
                display: block;
              }
              .rr-sec-title {
                font-size: clamp(30px, 3.6vw, 46px);
                font-weight: 800;
                letter-spacing: -0.025em;
                line-height: 1.12;
                color: #ffffff;
                margin: 0 0 14px 0;
              }
              .rr-feat-grid {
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
              .rr-feat-card {
                background: #070808;
                padding: 28px 30px;
                display: flex;
                flex-direction: column;
                gap: 14px;
                transition: background 0.25s ease;
              }
              .rr-feat-card:hover {
                background: #101212;
              }
              .rr-feat-top {
                display: flex;
                align-items: center;
                justify-content: space-between;
              }
              .rr-feat-num {
                font-family: monospace;
                font-size: 11.5px;
                font-weight: 700;
                letter-spacing: 0.1em;
                color: #d8fc4d;
              }
              .rr-feat-icon-box {
                width: 32px;
                height: 32px;
                border-radius: 8px;
                background: rgba(255, 255, 255, 0.04);
                border: 1px solid rgba(255, 255, 255, 0.1);
                display: flex;
                align-items: center;
                justify-content: center;
                color: #9d9d9e;
                transition: all 0.2s ease;
              }
              .rr-feat-card:hover .rr-feat-icon-box {
                background: rgba(216, 252, 77, 0.14);
                border-color: rgba(216, 252, 77, 0.45);
                color: #d8fc4d;
              }
              .rr-feat-info {
                display: flex;
                flex-direction: column;
                gap: 8px;
              }
              .rr-feat-title {
                font-size: 14px;
                font-weight: 800;
                letter-spacing: 0.05em;
                color: #ffffff;
                text-transform: uppercase;
                margin: 0;
              }
              .rr-feat-desc {
                font-size: 14px;
                line-height: 1.65;
                color: #9d9d9e;
                margin: 0;
              }

              /* Outcome Box */
              .rr-outcome-box {
                text-align: left;
                background: radial-gradient(600px 260px at 0% 0%, rgba(216, 252, 77, 0.09) 0%, transparent 70%), #090a0a;
                border: 1px solid rgba(255, 255, 255, 0.1);
                border-radius: 20px;
                padding: 36px 40px;
              }
              .rr-outcome-kicker {
                font-family: monospace;
                font-size: 11px;
                font-weight: 700;
                letter-spacing: 0.12em;
                color: #d8fc4d;
                text-transform: uppercase;
                margin-bottom: 10px;
                display: block;
              }
              .rr-outcome-title {
                font-size: clamp(24px, 2.6vw, 32px);
                font-weight: 800;
                letter-spacing: -0.02em;
                color: #ffffff;
                margin: 0 0 14px 0;
              }
              .rr-outcome-desc {
                font-size: 15.5px;
                line-height: 1.75;
                color: #9d9d9e;
                max-width: 920px;
                margin: 0 0 26px 0;
              }
              .rr-outcome-pills {
                display: flex;
                flex-wrap: wrap;
                gap: 10px;
              }
              .rr-outcome-pill {
                padding: 7px 14px;
                border-radius: 8px;
                background: rgba(255, 255, 255, 0.03);
                border: 1px solid rgba(255, 255, 255, 0.1);
                font-family: monospace;
                font-size: 11px;
                font-weight: 600;
                letter-spacing: 0.06em;
                color: #ffffff;
                text-transform: uppercase;
              }

              /* SECTION 5: PROJECT GALLERY */
              .rr-gallery-section {
                padding: 80px 0;
                border-bottom: 1px solid rgba(255, 255, 255, 0.08);
              }
              .rr-gallery-topbar {
                display: flex;
                align-items: flex-end;
                justify-content: space-between;
                margin-bottom: 36px;
              }
              .rr-gallery-ctrls {
                display: flex;
                align-items: center;
                gap: 10px;
              }
              .rr-gallery-btn {
                width: 44px;
                height: 44px;
                border-radius: 50%;
                background: #0f1010;
                border: 1px solid rgba(255, 255, 255, 0.14);
                color: #ffffff;
                display: flex;
                align-items: center;
                justify-content: center;
                cursor: pointer;
                transition: all 0.2s ease;
              }
              .rr-gallery-btn:hover {
                background: #d8fc4d;
                border-color: #d8fc4d;
                color: #0c0d0d;
                transform: scale(1.06);
              }
              .rr-gallery-stage {
                border-radius: 20px;
                background: #0a0b0b;
                border: 1px solid rgba(255, 255, 255, 0.12);
                padding: 16px;
                box-shadow: 0 24px 60px rgba(0, 0, 0, 0.6);
              }
              .rr-gallery-img-frame {
                width: 100%;
                border-radius: 14px;
                overflow: hidden;
                background: #000;
                display: flex;
                align-items: center;
                justify-content: center;
              }
              .rr-gallery-img-frame img {
                width: 100%;
                height: auto;
                max-height: 720px;
                object-fit: contain;
                display: block;
              }
              .rr-gallery-caption {
                padding: 20px 8px 8px;
                display: flex;
                align-items: center;
                justify-content: space-between;
                flex-wrap: wrap;
                gap: 14px;
                text-align: left;
              }
              .rr-gallery-info h4 {
                font-size: 16px;
                font-weight: 700;
                color: #ffffff;
                margin: 0 0 4px 0;
              }
              .rr-gallery-info p {
                font-size: 13.5px;
                color: #9d9d9e;
                margin: 0;
              }
              .rr-gallery-counter {
                font-family: monospace;
                font-size: 12px;
                font-weight: 700;
                color: #d8fc4d;
                padding: 4px 12px;
                border-radius: 6px;
                background: rgba(216, 252, 77, 0.12);
                border: 1px solid rgba(216, 252, 77, 0.28);
              }

              /* SECTION 6: BOTTOM CTA ORB BOX */
              .rr-bottom-cta {
                max-width: 880px;
                margin: 80px auto 20px;
                padding: 60px 36px;
                background: rgba(12, 13, 13, 0.8);
                border: 1px solid rgba(255, 255, 255, 0.12);
                border-radius: 24px;
                text-align: center;
                position: relative;
                overflow: hidden;
              }
              .rr-bottom-cta-inner {
                position: relative;
                z-index: 2;
              }
              .rr-bottom-cta h3 {
                font-size: clamp(26px, 3.4vw, 38px);
                font-weight: 700;
                letter-spacing: -0.025em;
                color: #ffffff;
                margin: 0 0 16px 0;
              }
              .rr-bottom-cta h3 .serif-italic {
                font-family: var(--font-serif), 'Instrument Serif', serif;
                font-style: italic;
                font-weight: 400;
              }
              .rr-bottom-cta p {
                font-size: 16px;
                line-height: 1.65;
                color: #9d9d9e;
                max-width: 600px;
                margin: 0 auto 30px;
              }
              .rr-cta-btn-row {
                display: flex;
                align-items: center;
                justify-content: center;
                gap: 14px;
                flex-wrap: wrap;
              }
              .rr-primary-cta {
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
              .rr-primary-cta:hover {
                background: #ff5a4a;
                transform: translateY(-2px);
                box-shadow: 0 10px 25px rgba(255, 69, 51, 0.45);
              }
              .rr-secondary-cta {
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
              .rr-secondary-cta:hover {
                background: rgba(255, 255, 255, 0.1);
                border-color: rgba(255, 255, 255, 0.25);
              }

              @media (max-width: 960px) {
                .rr-split-section {
                  grid-template-columns: 1fr;
                  gap: 36px;
                }
                .rr-swatch-card {
                  grid-template-columns: 1fr;
                  gap: 20px;
                }
                .rr-swatch-box {
                  max-width: 140px;
                }
                .rr-swatch-specs-grid {
                  grid-template-columns: 1fr;
                }
                .rr-feat-grid {
                  grid-template-columns: 1fr;
                }
              }

              @media (max-width: 640px) {
                .rr-page {
                  padding-top: 105px;
                  padding-bottom: 60px;
                }
                .rr-container {
                  padding: 0 16px;
                }
                .rr-spec-container {
                  padding: 24px 18px;
                }
                .rr-spec-topbar {
                  flex-direction: column;
                  align-items: flex-start;
                  gap: 8px;
                }
                .rr-outcome-box {
                  padding: 26px 20px;
                }
                .rr-bottom-cta {
                  padding: 40px 20px;
                }
                .rr-cta-btn-row a {
                  width: 100%;
                  justify-content: center;
                }
              }
            `,
          }}
        />

        <div className="rr-container">
          {/* Breadcrumb */}
          <Link href="/case-studies" className="rr-back-nav">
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
          <section className="rr-hero-frame">
            <div className="rr-hero-video-box">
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
                  src="/images/revenue1.png"
                  alt="Revenue Room Digital Growth Agency Platform"
                />
              )}
            </div>
          </section>

          {/* ========================================================
              SECTION 2: THE CHALLENGE VS THE SOLUTION
             ======================================================== */}
          <section className="rr-split-section">
            {/* The Challenge Column */}
            <div className="rr-split-col">
              <div className="rr-col-kicker gray">THE CHALLENGE</div>
              <h2 className="rr-col-title">
                IDENTIFYING
                <br />
                THE CORE PROBLEM.
              </h2>
              <p className="rr-col-body">
                Ryan, the former owner of Dlux Hand Car Wash, sold his detailing
                business and wanted to launch a full-service digital marketing
                agency. Starting from scratch in a competitive agency market, he
                needed a high-converting, authoritative web presence that
                immediately communicated credibility and clearly broke down each
                growth service on its own dedicated page.
              </p>
            </div>

            {/* The Solution Column */}
            <div className="rr-split-col">
              <div className="rr-col-kicker lime">THE SOLUTION</div>
              <h2 className="rr-col-title">
                DESIGNING
                <br />
                THE SOLUTION.
              </h2>
              <p className="rr-col-body">
                I engineered a bold, conversion-first agency platform built on a
                deep obsidian dark canvas (
                <span className="rr-inline-badge">
                  <span
                    className="rr-inline-color-box"
                    style={{ background: "#0c0d0d", border: "1px solid #444" }}
                  />
                  #0c0d0d
                </span>
                ), paired with high-energy electric volt lime (
                <span className="rr-inline-badge">
                  <span
                    className="rr-inline-color-box"
                    style={{ background: "#d8fc4d" }}
                  />
                  #d8fc4d
                </span>
                ) for primary CTAs and clean neutral gray (
                <span className="rr-inline-badge">
                  <span
                    className="rr-inline-color-box"
                    style={{ background: "#9d9d9e" }}
                  />
                  #9d9d9e
                </span>
                ) for crisp readability. Every agency offering was structured
                into dedicated individual service pages explaining the exact
                deliverables, ROI mechanics, and consultation pathways.
              </p>
            </div>
          </section>

          {/* ========================================================
              SECTION 3: BRAND DESIGN SYSTEM SPEC
             ======================================================== */}
          <section className="rr-spec-section">
            <div className="rr-spec-container">
              <div className="rr-spec-topbar">
                <div className="rr-spec-heading-box">
                  <span className="rr-spec-kicker">SYSTEM SPEC // 01</span>
                  <h2 className="rr-spec-title">BRAND DESIGN SYSTEM</h2>
                </div>
                <div className="rr-spec-type">RGB / HEX / HSL</div>
              </div>

              <div className="rr-swatch-list">
                {/* Swatch 1: Electric Volt Lime */}
                <div className="rr-swatch-card">
                  <div
                    className="rr-swatch-box"
                    style={{ background: "#d8fc4d" }}
                  />
                  <div className="rr-swatch-info">
                    <div className="rr-swatch-title-row">
                      <span className="rr-swatch-name">ELECTRIC VOLT LIME</span>
                      <span className="rr-swatch-role">
                        // PRIMARY BRAND ACCENT
                      </span>
                    </div>
                    <p className="rr-swatch-desc">
                      A high-voltage, performance-driven lime accent engineered
                      to command immediate visual attention and drive decisive
                      action on primary agency CTAs and conversion triggers.
                    </p>
                    <div className="rr-swatch-specs-grid">
                      <div className="rr-spec-item">
                        <span className="rr-spec-label">HEX CODE</span>
                        <span className="rr-spec-value">#d8fc4d</span>
                      </div>
                      <div className="rr-spec-item">
                        <span className="rr-spec-label">RGB SPEC</span>
                        <span className="rr-spec-value">rgb(216, 252, 77)</span>
                      </div>
                      <div className="rr-spec-item">
                        <span className="rr-spec-label">HSL VALUE</span>
                        <span className="rr-spec-value">hsl(72, 97%, 65%)</span>
                      </div>
                    </div>
                    <div className="rr-swatch-apps">
                      <strong>APPLICATIONS:</strong> Primary CTA buttons,
                      active navigation highlights, ROI telemetry badges, and
                      key conversion accents.
                    </div>
                  </div>
                </div>

                {/* Swatch 2: Obsidian Dark */}
                <div className="rr-swatch-card">
                  <div
                    className="rr-swatch-box"
                    style={{
                      background: "#0c0d0d",
                      border: "1px solid rgba(255, 255, 255, 0.16)",
                    }}
                  />
                  <div className="rr-swatch-info">
                    <div className="rr-swatch-title-row">
                      <span className="rr-swatch-name">OBSIDIAN DARK</span>
                      <span className="rr-swatch-role">
                        // DARK SCAFFOLD BASE
                      </span>
                    </div>
                    <p className="rr-swatch-desc">
                      A refined, near-black obsidian surface that anchors the
                      agency&apos;s dark-mode aesthetic, giving white headlines
                      and volt lime accents maximum contrast.
                    </p>
                    <div className="rr-swatch-specs-grid">
                      <div className="rr-spec-item">
                        <span className="rr-spec-label">HEX CODE</span>
                        <span className="rr-spec-value">#0c0d0d</span>
                      </div>
                      <div className="rr-spec-item">
                        <span className="rr-spec-label">RGB SPEC</span>
                        <span className="rr-spec-value">rgb(12, 13, 13)</span>
                      </div>
                      <div className="rr-spec-item">
                        <span className="rr-spec-label">HSL VALUE</span>
                        <span className="rr-spec-value">hsl(180, 4%, 5%)</span>
                      </div>
                    </div>
                    <div className="rr-swatch-apps">
                      <strong>APPLICATIONS:</strong> Global page canvas,
                      service card surfaces, section containers, and header
                      backdrops.
                    </div>
                  </div>
                </div>

                {/* Swatch 3: Graphite Neutral Gray */}
                <div className="rr-swatch-card">
                  <div
                    className="rr-swatch-box"
                    style={{ background: "#9d9d9e" }}
                  />
                  <div className="rr-swatch-info">
                    <div className="rr-swatch-title-row">
                      <span className="rr-swatch-name">
                        GRAPHITE NEUTRAL GRAY
                      </span>
                      <span className="rr-swatch-role">
                        // BODY TEXT CONTRAST
                      </span>
                    </div>
                    <p className="rr-swatch-desc">
                      A balanced neutral gray calibrated for long-form service
                      explanations and supporting copy, keeping crisp white
                      headings dominant without eye strain.
                    </p>
                    <div className="rr-swatch-specs-grid">
                      <div className="rr-spec-item">
                        <span className="rr-spec-label">HEX CODE</span>
                        <span className="rr-spec-value">#9d9d9e</span>
                      </div>
                      <div className="rr-spec-item">
                        <span className="rr-spec-label">RGB SPEC</span>
                        <span className="rr-spec-value">rgb(157, 157, 158)</span>
                      </div>
                      <div className="rr-spec-item">
                        <span className="rr-spec-label">HSL VALUE</span>
                        <span className="rr-spec-value">hsl(240, 1%, 62%)</span>
                      </div>
                    </div>
                    <div className="rr-swatch-apps">
                      <strong>APPLICATIONS:</strong> Service descriptions,
                      secondary metadata, spec labels, and subtle divider copy.
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* ========================================================
              SECTION 4: KEY IMPLEMENTATION & STRATEGIC OUTCOME
             ======================================================== */}
          <section className="rr-features-section">
            <span className="rr-sec-kicker">ENGINEERED DELIVERABLES</span>
            <h2 className="rr-sec-title">KEY IMPLEMENTATION &amp; FEATURES</h2>

            <div className="rr-feat-grid">
              {/* 01 */}
              <div className="rr-feat-card">
                <div className="rr-feat-top">
                  <span className="rr-feat-num">01</span>
                  <div className="rr-feat-icon-box">
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <polygon points="12 2 2 7 12 12 22 7 12 2" />
                      <polyline points="2 17 12 22 22 17" />
                      <polyline points="2 12 12 17 22 12" />
                    </svg>
                  </div>
                </div>
                <div className="rr-feat-info">
                  <h3 className="rr-feat-title">DEDICATED SERVICE PAGES</h3>
                  <p className="rr-feat-desc">
                    Individualized pages breaking down each digital marketing
                    service, scope, and expected client outcome clearly.
                  </p>
                </div>
              </div>

              {/* 02 */}
              <div className="rr-feat-card">
                <div className="rr-feat-top">
                  <span className="rr-feat-num">02</span>
                  <div className="rr-feat-icon-box">
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
                    </svg>
                  </div>
                </div>
                <div className="rr-feat-info">
                  <h3 className="rr-feat-title">VOLT LIME CONVERSION SYSTEM</h3>
                  <p className="rr-feat-desc">
                    High-contrast #d8fc4d primary CTAs on #0c0d0d dark surfaces
                    engineered to maximize consultation clicks.
                  </p>
                </div>
              </div>

              {/* 03 */}
              <div className="rr-feat-card">
                <div className="rr-feat-top">
                  <span className="rr-feat-num">03</span>
                  <div className="rr-feat-icon-box">
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <polyline points="22 12 18 12 15 21 9 3 6 12 2 12" />
                    </svg>
                  </div>
                </div>
                <div className="rr-feat-info">
                  <h3 className="rr-feat-title">INTERACTIVE ROAS TELEMETRY</h3>
                  <p className="rr-feat-desc">
                    Live performance marketing metrics and growth indicators
                    demonstrating agency ROI upfront.
                  </p>
                </div>
              </div>

              {/* 04 */}
              <div className="rr-feat-card">
                <div className="rr-feat-top">
                  <span className="rr-feat-num">04</span>
                  <div className="rr-feat-icon-box">
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
                      <circle cx="9" cy="7" r="4" />
                      <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
                      <path d="M16 3.13a4 4 0 0 1 0 7.75" />
                    </svg>
                  </div>
                </div>
                <div className="rr-feat-info">
                  <h3 className="rr-feat-title">THREE-TIER ENGAGEMENT FUNNEL</h3>
                  <p className="rr-feat-desc">
                    Structured pathways for Agency retainers, Growth Courses,
                    and 1-on-1 Advisory inquiries.
                  </p>
                </div>
              </div>

              {/* 05 */}
              <div className="rr-feat-card">
                <div className="rr-feat-top">
                  <span className="rr-feat-num">05</span>
                  <div className="rr-feat-icon-box">
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
                      <line x1="16" y1="2" x2="16" y2="6" />
                      <line x1="8" y1="2" x2="8" y2="6" />
                      <line x1="3" y1="10" x2="21" y2="10" />
                    </svg>
                  </div>
                </div>
                <div className="rr-feat-info">
                  <h3 className="rr-feat-title">INSTANT CONSULTATION INTAKE</h3>
                  <p className="rr-feat-desc">
                    Frictionless booking flow qualifying prospective clients
                    before scheduling strategy calls.
                  </p>
                </div>
              </div>

              {/* 06 */}
              <div className="rr-feat-card">
                <div className="rr-feat-top">
                  <span className="rr-feat-num">06</span>
                  <div className="rr-feat-icon-box">
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <rect x="2" y="3" width="20" height="14" rx="2" ry="2" />
                      <line x1="8" y1="21" x2="16" y2="21" />
                      <line x1="12" y1="17" x2="12" y2="21" />
                    </svg>
                  </div>
                </div>
                <div className="rr-feat-info">
                  <h3 className="rr-feat-title">HIGH-SPEED NEXT.JS ARCHITECTURE</h3>
                  <p className="rr-feat-desc">
                    Instantaneous page transitions and responsive layouts
                    calibrated for desktop and mobile decision-makers.
                  </p>
                </div>
              </div>
            </div>

            {/* Strategic Outcome */}
            <div className="rr-outcome-box">
              <span className="rr-outcome-kicker">RESULTS &amp; IMPACT</span>
              <h3 className="rr-outcome-title">THE STRATEGIC OUTCOME</h3>
              <p className="rr-outcome-desc">
                Ryan successfully transitioned from selling his car detailing
                business to launching a credible, high-converting digital
                marketing agency. With dedicated service pages explaining every
                offering and a sharp volt-lime conversion system, Revenue Room
                immediately positioned itself as a serious growth partner.
              </p>

              <div className="rr-outcome-pills">
                <span className="rr-outcome-pill">
                  AGENCY LAUNCH ARCHITECTURE
                </span>
                <span className="rr-outcome-pill">
                  DEDICATED SERVICE PAGES
                </span>
                <span className="rr-outcome-pill">
                  HIGH-CONVERTING CTA SYSTEM
                </span>
                <span className="rr-outcome-pill">
                  OBSIDIAN &amp; VOLT LIME UI
                </span>
                <span className="rr-outcome-pill">
                  CONSULTATION INTAKE FUNNEL
                </span>
              </div>
            </div>
          </section>

          {/* ========================================================
              SECTION 5: VISUAL SHOWCASE / PROJECT GALLERY
             ======================================================== */}
          <section className="rr-gallery-section">
            <div className="rr-gallery-topbar">
              <div>
                <span className="rr-sec-kicker">VISUAL SHOWCASE</span>
                <h2 className="rr-sec-title" style={{ margin: 0 }}>
                  PROJECT GALLERY
                </h2>
              </div>

              <div className="rr-gallery-ctrls">
                <button
                  type="button"
                  className="rr-gallery-btn"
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
                  className="rr-gallery-btn"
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

            <div className="rr-gallery-stage">
              <div className="rr-gallery-img-frame">
                <img
                  src={galleryImages[activeGalleryIdx].src}
                  alt={galleryImages[activeGalleryIdx].title}
                />
              </div>

              <div className="rr-gallery-caption">
                <div className="rr-gallery-info">
                  <h4>{galleryImages[activeGalleryIdx].title}</h4>
                  <p>{galleryImages[activeGalleryIdx].caption}</p>
                </div>
                <div className="rr-gallery-counter">
                  0{activeGalleryIdx + 1} / 0{galleryImages.length}
                </div>
              </div>
            </div>
          </section>

          {/* ========================================================
              SECTION 6: BOTTOM ORB CTA BANNER
             ======================================================== */}
          <section className="rr-bottom-cta">
            <div className="rr-bottom-cta-inner">
              <h3>
                Need a High-Converting Engine Like This For{" "}
                <span className="serif-italic">Your Clients?</span>
              </h3>
              <p>
                Talk directly with Faizan &amp; Talha at Sky Ignition Labs. We
                engineer production Next.js websites, agency platforms, and
                custom conversion funnels under your brand.
              </p>
              <div className="rr-cta-btn-row">
                <Link href="/#contact" className="rr-primary-cta">
                  <span>Book a 30-Minute Partner Call</span>
                  <span>→</span>
                </Link>
                <Link href="/case-studies" className="rr-secondary-cta">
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
