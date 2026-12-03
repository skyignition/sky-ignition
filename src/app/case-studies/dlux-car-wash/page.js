"use client";

import { useState } from "react";
import Link from "next/link";
import MoreCaseStudies from "@/components/MoreCaseStudies";
import { SvgSprites, Navbar, Footer, ChatWidget } from "@/components";

export default function DluxCaseStudyPage() {
  const [videoSrc, setVideoSrc] = useState("/videos/dlux-hero.mp4");
  const [videoError, setVideoError] = useState(false);
  const [beforeVideoError, setBeforeVideoError] = useState(false);
  const [activeGalleryIdx, setActiveGalleryIdx] = useState(0);

  const galleryImages = [
    {
      src: "/images/dlux1.png",
      title: "Hero Layout, Detailing Overview & Reviews",
      caption: "Full-page overview featuring the hero video, Instagram Reels gallery, onsite café showcase, and 5-star Google reviews.",
    },
    {
      src: "/images/dlux2.png",
      title: "Service Packages, Ceramic Coating & Detailing Menus",
      caption: "Interactive tier pricing for Valet Superior, Valet & Hand Polish, Carbon Ceramic New Car, and Paint Restoration packages.",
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

      <main className="dlux-page">
        <style
          dangerouslySetInnerHTML={{
            __html: `
              .dlux-page {
                background: #000000;
                color: #ffffff;
                font-family: var(--font-main), 'Satoshi', sans-serif;
                min-height: 100vh;
                padding-top: 130px;
                padding-bottom: 90px;
                overflow-x: hidden;
              }
              .dlux-container {
                max-width: 1220px;
                margin: 0 auto;
                padding: 0 24px;
              }

              /* Breadcrumb & Navigation */
              .dlux-back-nav {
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
              .dlux-back-nav:hover {
                color: #db3e32;
              }
              .dlux-back-nav svg {
                transition: transform 0.2s ease;
              }
              .dlux-back-nav:hover svg {
                transform: translateX(-3px);
              }

              /* SECTION 1: TOP HERO BROWSER FRAME */
              .dlux-hero-frame {
                border-radius: 24px;
                background: #0a0a0c;
                border: 1px solid rgba(255, 255, 255, 0.12);
                overflow: hidden;
                box-shadow: 0 28px 70px rgba(0, 0, 0, 0.75), 0 0 50px rgba(219, 62, 50, 0.08);
                margin-bottom: 72px;
              }
              /* Right Video Showcase (Full-Width) */
              .dlux-hero-video-box {
                position: relative;
                background: #000000;
                display: flex;
                align-items: center;
                justify-content: center;
                overflow: hidden;
                width: 100%;
                aspect-ratio: 16 / 9;
              }
              .dlux-hero-video-box img,
              .dlux-hero-video-box video {
                width: 100%;
                height: 100%;
                object-fit: cover;
                display: block;
              }
              .dlux-video-fallback-wrap {
                position: relative;
                width: 100%;
                height: 100%;
                display: flex;
                align-items: center;
                justify-content: center;
              }
              .dlux-video-notice-badge {
                position: absolute;
                top: 18px;
                left: 18px;
                background: rgba(10, 10, 14, 0.88);
                backdrop-filter: blur(8px);
                border: 1px solid rgba(255, 255, 255, 0.16);
                border-radius: 10px;
                padding: 10px 14px;
                display: flex;
                flex-direction: column;
                gap: 6px;
                text-align: left;
                z-index: 4;
                max-width: 82%;
              }
              .dlux-notice-title {
                display: flex;
                align-items: center;
                gap: 7px;
                font-family: monospace;
                font-size: 11px;
                font-weight: 700;
                color: #ff9800;
                letter-spacing: 0.08em;
              }
              .dlux-notice-title .dot {
                width: 6px;
                height: 6px;
                border-radius: 50%;
                background: #ff9800;
              }
              .dlux-notice-sub {
                font-size: 11.5px;
                line-height: 1.45;
                color: rgba(255, 255, 255, 0.72);
                margin: 0;
              }
              .dlux-notice-sub code {
                color: #ffffff;
                background: rgba(255, 255, 255, 0.14);
                padding: 1px 5px;
                border-radius: 4px;
              }
              .dlux-upload-mini-btn {
                display: inline-flex;
                align-items: center;
                gap: 6px;
                background: #db3e32;
                color: #ffffff;
                font-size: 11px;
                font-weight: 700;
                padding: 6px 12px;
                border-radius: 6px;
                cursor: pointer;
                width: fit-content;
                transition: background 0.2s ease;
                margin-top: 4px;
              }
              .dlux-upload-mini-btn:hover {
                background: #e6473c;
              }
              .dlux-video-overlay-ctrls {
                position: absolute;
                inset: 0;
                display: flex;
                align-items: center;
                justify-content: center;
                pointer-events: none;
              }
              .dlux-center-ctrls {
                display: flex;
                gap: 12px;
                pointer-events: auto;
              }
              .dlux-ctrl-circle {
                width: 44px;
                height: 44px;
                border-radius: 50%;
                background: rgba(0, 0, 0, 0.65);
                backdrop-filter: blur(8px);
                border: 1px solid rgba(255, 255, 255, 0.25);
                color: #ffffff;
                display: flex;
                align-items: center;
                justify-content: center;
                cursor: pointer;
                transition: all 0.2s ease;
              }
              .dlux-ctrl-circle:hover {
                background: #db3e32;
                border-color: #db3e32;
                transform: scale(1.08);
              }
              .dlux-bottom-right-ctrl {
                position: absolute;
                bottom: 18px;
                right: 18px;
                pointer-events: auto;
              }

              /* SECTION 2: THE CHALLENGE VS THE SOLUTION */
              .dlux-split-section {
                display: grid;
                grid-template-columns: 1fr 1fr;
                gap: 56px;
                padding: 48px 0 72px;
                border-bottom: 1px solid rgba(255, 255, 255, 0.08);
              }
              .dlux-split-col {
                text-align: left;
              }
              .dlux-col-kicker {
                display: flex;
                align-items: center;
                gap: 8px;
                font-size: 12px;
                font-weight: 700;
                letter-spacing: 0.12em;
                text-transform: uppercase;
                margin-bottom: 18px;
              }
              .dlux-col-kicker::before {
                content: "";
                display: inline-block;
                width: 18px;
                height: 2px;
              }
              .dlux-col-kicker.red {
                color: #db3e32;
              }
              .dlux-col-kicker.red::before {
                background: #db3e32;
              }
              .dlux-col-kicker.blue {
                color: #3b82f6;
              }
              .dlux-col-kicker.blue::before {
                background: #3b82f6;
              }
              .dlux-col-title {
                font-size: clamp(28px, 3.2vw, 42px);
                font-weight: 800;
                letter-spacing: -0.025em;
                line-height: 1.14;
                color: #ffffff;
                margin: 0 0 24px 0;
              }
              .dlux-col-body {
                font-size: 15.5px;
                line-height: 1.75;
                color: rgba(255, 255, 255, 0.72);
                margin: 0;
              }
              .dlux-inline-badge {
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
              .dlux-inline-color-box {
                width: 11px;
                height: 11px;
                border-radius: 3px;
                display: inline-block;
              }

              /* SECTION 3: LEGACY VS RE-IMAGINED */
              .dlux-legacy-section {
                padding: 80px 0;
                border-bottom: 1px solid rgba(255, 255, 255, 0.08);
              }
              .dlux-sec-kicker {
                font-family: monospace;
                font-size: 11.5px;
                font-weight: 700;
                letter-spacing: 0.12em;
                color: #3b82f6;
                text-transform: uppercase;
                margin-bottom: 10px;
                display: block;
              }
              .dlux-sec-title {
                font-size: clamp(30px, 3.6vw, 46px);
                font-weight: 800;
                letter-spacing: -0.025em;
                line-height: 1.12;
                color: #ffffff;
                margin: 0 0 14px 0;
              }
              .dlux-sec-sub {
                font-size: 15.5px;
                line-height: 1.6;
                color: rgba(255, 255, 255, 0.62);
                max-width: 680px;
                margin: 0 0 44px 0;
              }

              .dlux-comp-grid {
                display: grid;
                grid-template-columns: 1fr 1fr;
                gap: 36px;
              }
              .dlux-comp-card {
                display: flex;
                flex-direction: column;
                gap: 20px;
              }
              .dlux-comp-label {
                font-family: monospace;
                font-size: 12px;
                font-weight: 700;
                letter-spacing: 0.1em;
                color: rgba(255, 255, 255, 0.5);
                text-transform: uppercase;
              }
              .dlux-comp-frame {
                border-radius: 18px;
                background: #09090b;
                border: 1px solid rgba(255, 255, 255, 0.12);
                overflow: hidden;
                box-shadow: 0 16px 40px rgba(0, 0, 0, 0.6);
                aspect-ratio: 16 / 10;
                position: relative;
              }
              .dlux-comp-frame img,
              .dlux-comp-frame video {
                width: 100%;
                height: 100%;
                object-fit: contain;
                background: #000000;
                display: block;
              }

              /* Before & After Interactive Mockup Details */
              .dlux-before-preview {
                width: 100%;
                height: 100%;
                background: #050507;
                display: flex;
                flex-direction: column;
              }
              .dlux-mock-nav {
                height: 38px;
                background: #ffffff;
                color: #333333;
                display: flex;
                align-items: center;
                justify-content: space-between;
                padding: 0 16px;
                font-size: 10px;
                font-weight: 600;
                border-bottom: 1px solid #ddd;
              }
              .dlux-mock-body-before {
                flex: 1;
                display: flex;
                flex-direction: column;
                align-items: center;
                justify-content: center;
                position: relative;
                padding: 24px;
                background: radial-gradient(circle at center, rgba(30, 30, 35, 0.8) 0%, #000 85%);
              }
              .dlux-broken-headline {
                font-size: clamp(24px, 3.2vw, 38px);
                font-weight: 800;
                letter-spacing: 0.05em;
                color: #ffffff;
                display: flex;
                gap: 16px;
                text-align: center;
              }
              .dlux-broken-badge {
                position: absolute;
                bottom: 14px;
                right: 14px;
                background: rgba(239, 68, 68, 0.18);
                border: 1px solid rgba(239, 68, 68, 0.4);
                color: #ef4444;
                font-size: 11px;
                font-family: monospace;
                padding: 4px 10px;
                border-radius: 6px;
              }

              .dlux-after-preview {
                width: 100%;
                height: 100%;
                display: grid;
                grid-template-columns: 0.9fr 1.1fr;
              }
              .dlux-after-left {
                background: #f7f0e4;
                color: #000;
                padding: 24px;
                display: flex;
                flex-direction: column;
                justify-content: center;
              }
              .dlux-after-title {
                font-size: clamp(16px, 1.8vw, 24px);
                font-weight: 800;
                line-height: 1.1;
                margin-bottom: 10px;
              }
              .dlux-after-title span {
                color: #db3e32;
              }
              .dlux-after-btn {
                display: inline-block;
                background: #db3e32;
                color: #fff;
                font-size: 10.5px;
                font-weight: 700;
                padding: 6px 14px;
                border-radius: 999px;
                width: fit-content;
              }
              .dlux-after-right {
                background: #000;
                position: relative;
                overflow: hidden;
              }
              .dlux-after-right img {
                width: 100%;
                height: 100%;
                object-fit: cover;
              }

              /* Comparison Bullet Cards */
              .dlux-bullet-box {
                background: #0c0c0f;
                border: 1px solid rgba(255, 255, 255, 0.09);
                border-radius: 16px;
                padding: 26px;
                text-align: left;
              }
              .dlux-bullet-header {
                font-family: monospace;
                font-size: 12.5px;
                font-weight: 700;
                letter-spacing: 0.08em;
                text-transform: uppercase;
                margin-bottom: 16px;
              }
              .dlux-bullet-header.red {
                color: #ffffff;
              }
              .dlux-bullet-header.blue {
                color: #3b82f6;
              }
              .dlux-bullet-list {
                list-style: none;
                padding: 0;
                margin: 0;
                display: flex;
                flex-direction: column;
                gap: 12px;
              }
              .dlux-bullet-list li {
                font-size: 14px;
                line-height: 1.6;
                color: rgba(255, 255, 255, 0.72);
                position: relative;
                padding-left: 18px;
              }
              .dlux-bullet-list li::before {
                content: "•";
                position: absolute;
                left: 0;
                color: rgba(255, 255, 255, 0.4);
                font-weight: bold;
              }

              /* SECTION 4: BRAND DESIGN SYSTEM SPEC */
              .dlux-spec-section {
                padding: 80px 0;
                border-bottom: 1px solid rgba(255, 255, 255, 0.08);
              }
              .dlux-spec-container {
                background: #0a0a0d;
                border: 1px solid rgba(255, 255, 255, 0.12);
                border-radius: 24px;
                padding: 40px;
                box-shadow: 0 20px 50px rgba(0, 0, 0, 0.5);
              }
              .dlux-spec-topbar {
                display: flex;
                align-items: flex-end;
                justify-content: space-between;
                margin-bottom: 36px;
                border-bottom: 1px solid rgba(255, 255, 255, 0.08);
                padding-bottom: 20px;
              }
              .dlux-spec-heading-box {
                text-align: left;
              }
              .dlux-spec-kicker {
                font-family: monospace;
                font-size: 11.5px;
                font-weight: 700;
                letter-spacing: 0.1em;
                color: #3b82f6;
                margin-bottom: 6px;
                display: block;
              }
              .dlux-spec-title {
                font-size: clamp(24px, 2.8vw, 36px);
                font-weight: 800;
                letter-spacing: -0.02em;
                color: #ffffff;
                margin: 0;
              }
              .dlux-spec-type {
                font-family: monospace;
                font-size: 11.5px;
                font-weight: 600;
                letter-spacing: 0.1em;
                color: rgba(255, 255, 255, 0.4);
              }

              /* Swatch Cards Stack */
              .dlux-swatch-list {
                display: flex;
                flex-direction: column;
                gap: 24px;
              }
              .dlux-swatch-card {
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
              .dlux-swatch-card:hover {
                border-color: rgba(255, 255, 255, 0.18);
                transform: translateY(-2px);
              }
              .dlux-swatch-box {
                width: 100%;
                aspect-ratio: 1;
                border-radius: 16px;
                box-shadow: inset 0 0 0 1px rgba(255, 255, 255, 0.12);
              }
              .dlux-swatch-info {
                display: flex;
                flex-direction: column;
                gap: 12px;
              }
              .dlux-swatch-title-row {
                display: flex;
                align-items: baseline;
                gap: 10px;
                flex-wrap: wrap;
              }
              .dlux-swatch-name {
                font-size: 19px;
                font-weight: 800;
                letter-spacing: 0.02em;
                color: #ffffff;
              }
              .dlux-swatch-role {
                font-family: monospace;
                font-size: 11px;
                font-weight: 700;
                letter-spacing: 0.08em;
                color: #3b82f6;
                text-transform: uppercase;
              }
              .dlux-swatch-desc {
                font-size: 14px;
                line-height: 1.6;
                color: rgba(255, 255, 255, 0.65);
                margin: 0;
              }
              .dlux-swatch-specs-grid {
                display: grid;
                grid-template-columns: repeat(3, 1fr);
                gap: 14px;
                padding: 12px 16px;
                background: rgba(255, 255, 255, 0.025);
                border: 1px solid rgba(255, 255, 255, 0.06);
                border-radius: 10px;
              }
              .dlux-spec-item {
                display: flex;
                flex-direction: column;
                gap: 3px;
              }
              .dlux-spec-label {
                font-family: monospace;
                font-size: 10px;
                font-weight: 600;
                letter-spacing: 0.08em;
                color: rgba(255, 255, 255, 0.4);
                text-transform: uppercase;
              }
              .dlux-spec-value {
                font-family: monospace;
                font-size: 13px;
                font-weight: 700;
                color: #ffffff;
              }
              .dlux-swatch-apps {
                font-size: 12.5px;
                line-height: 1.5;
                color: rgba(255, 255, 255, 0.52);
              }
              .dlux-swatch-apps strong {
                font-family: monospace;
                font-size: 10.5px;
                font-weight: 700;
                letter-spacing: 0.06em;
                color: rgba(255, 255, 255, 0.75);
                text-transform: uppercase;
                margin-right: 6px;
              }

              /* SECTION 5: KEY IMPLEMENTATION & STRATEGIC OUTCOME */
              .dlux-features-section {
                padding: 84px 0;
                border-bottom: 1px solid rgba(255, 255, 255, 0.08);
                text-align: left;
              }
              .dlux-feat-grid {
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
              .dlux-feat-card {
                background: #070709;
                padding: 28px 30px;
                display: flex;
                flex-direction: column;
                gap: 14px;
                transition: background 0.25s ease;
                position: relative;
              }
              .dlux-feat-card:hover {
                background: #0d0d11;
              }
              .dlux-feat-top {
                display: flex;
                align-items: center;
                justify-content: space-between;
              }
              .dlux-feat-num {
                font-family: monospace;
                font-size: 11.5px;
                font-weight: 700;
                letter-spacing: 0.1em;
                color: #3b82f6;
              }
              .dlux-feat-icon-box {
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
              .dlux-feat-card:hover .dlux-feat-icon-box {
                background: rgba(219, 62, 50, 0.12);
                border-color: rgba(219, 62, 50, 0.35);
                color: #db3e32;
              }
              .dlux-feat-info {
                display: flex;
                flex-direction: column;
                gap: 8px;
              }
              .dlux-feat-title {
                font-size: 14px;
                font-weight: 800;
                letter-spacing: 0.05em;
                color: #ffffff;
                text-transform: uppercase;
                margin: 0;
              }
              .dlux-feat-desc {
                font-size: 14px;
                line-height: 1.65;
                color: rgba(255, 255, 255, 0.62);
                margin: 0;
              }

              /* Outcome Box */
              .dlux-outcome-box {
                text-align: left;
                background: radial-gradient(600px 260px at 0% 0%, rgba(219, 62, 50, 0.08) 0%, transparent 70%), #09090c;
                border: 1px solid rgba(255, 255, 255, 0.1);
                border-radius: 20px;
                padding: 36px 40px;
              }
              .dlux-outcome-kicker {
                font-family: monospace;
                font-size: 11px;
                font-weight: 700;
                letter-spacing: 0.12em;
                color: #db3e32;
                text-transform: uppercase;
                margin-bottom: 10px;
                display: block;
              }
              .dlux-outcome-title {
                font-size: clamp(24px, 2.6vw, 32px);
                font-weight: 800;
                letter-spacing: -0.02em;
                color: #ffffff;
                margin: 0 0 14px 0;
              }
              .dlux-outcome-desc {
                font-size: 15.5px;
                line-height: 1.75;
                color: rgba(255, 255, 255, 0.72);
                max-width: 920px;
                margin: 0 0 26px 0;
              }
              .dlux-outcome-pills {
                display: flex;
                flex-wrap: wrap;
                gap: 10px;
              }
              .dlux-outcome-pill {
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

              /* SECTION 6: PROJECT GALLERY */
              .dlux-gallery-section {
                padding: 80px 0;
                border-bottom: 1px solid rgba(255, 255, 255, 0.08);
              }
              .dlux-gallery-topbar {
                display: flex;
                align-items: flex-end;
                justify-content: space-between;
                margin-bottom: 36px;
              }
              .dlux-gallery-ctrls {
                display: flex;
                align-items: center;
                gap: 10px;
              }
              .dlux-gallery-btn {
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
              .dlux-gallery-btn:hover {
                background: #db3e32;
                border-color: #db3e32;
                transform: scale(1.06);
              }
              .dlux-gallery-stage {
                border-radius: 20px;
                background: #0a0a0d;
                border: 1px solid rgba(255, 255, 255, 0.12);
                padding: 16px;
                box-shadow: 0 24px 60px rgba(0, 0, 0, 0.6);
              }
              .dlux-gallery-img-frame {
                width: 100%;
                border-radius: 14px;
                overflow: hidden;
                background: #000;
                display: flex;
                align-items: center;
                justify-content: center;
              }
              .dlux-gallery-img-frame img {
                width: 100%;
                height: auto;
                max-height: 720px;
                object-fit: contain;
                display: block;
              }
              .dlux-gallery-caption {
                padding: 20px 8px 8px;
                display: flex;
                align-items: center;
                justify-content: space-between;
                flex-wrap: wrap;
                gap: 14px;
                text-align: left;
              }
              .dlux-gallery-info h4 {
                font-size: 16px;
                font-weight: 700;
                color: #ffffff;
                margin: 0 0 4px 0;
              }
              .dlux-gallery-info p {
                font-size: 13.5px;
                color: rgba(255, 255, 255, 0.6);
                margin: 0;
              }
              .dlux-gallery-counter {
                font-family: monospace;
                font-size: 12px;
                font-weight: 700;
                color: #db3e32;
                padding: 4px 12px;
                border-radius: 6px;
                background: rgba(219, 62, 50, 0.12);
                border: 1px solid rgba(219, 62, 50, 0.25);
              }

              /* SECTION 7: BOTTOM CTA ORB BOX */
              .dlux-bottom-cta {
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
              .dlux-bottom-cta-inner {
                position: relative;
                z-index: 2;
              }
              .dlux-bottom-cta h3 {
                font-size: clamp(26px, 3.4vw, 38px);
                font-weight: 700;
                letter-spacing: -0.025em;
                color: #ffffff;
                margin: 0 0 16px 0;
              }
              .dlux-bottom-cta h3 .serif-italic {
                font-family: var(--font-serif), 'Instrument Serif', serif;
                font-style: italic;
                font-weight: 400;
              }
              .dlux-bottom-cta p {
                font-size: 16px;
                line-height: 1.65;
                color: rgba(255, 255, 255, 0.68);
                max-width: 600px;
                margin: 0 auto 30px;
              }
              .dlux-cta-btn-row {
                display: flex;
                align-items: center;
                justify-content: center;
                gap: 14px;
                flex-wrap: wrap;
              }
              .dlux-primary-cta {
                display: inline-flex;
                align-items: center;
                gap: 8px;
                background: #db3e32;
                color: #ffffff;
                font-size: 15px;
                font-weight: 700;
                padding: 13px 28px;
                border-radius: 10px;
                text-decoration: none;
                transition: all 0.2s ease;
                box-shadow: 0 6px 20px rgba(219, 62, 50, 0.35);
              }
              .dlux-primary-cta:hover {
                background: #e6473c;
                transform: translateY(-2px);
                box-shadow: 0 10px 25px rgba(219, 62, 50, 0.45);
              }
              .dlux-secondary-cta {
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
              .dlux-secondary-cta:hover {
                background: rgba(255, 255, 255, 0.1);
                border-color: rgba(255, 255, 255, 0.25);
              }

              /* Responsive Adjustments */
              @media (max-width: 960px) {
                .dlux-hero-grid {
                  grid-template-columns: 1fr;
                }
                .dlux-split-section {
                  grid-template-columns: 1fr;
                  gap: 36px;
                }
                .dlux-comp-grid {
                  grid-template-columns: 1fr;
                  gap: 28px;
                }
                .dlux-swatch-card {
                  grid-template-columns: 1fr;
                  gap: 20px;
                }
                .dlux-swatch-box {
                  max-width: 140px;
                }
                .dlux-swatch-specs-grid {
                  grid-template-columns: 1fr;
                }
                .dlux-feat-grid {
                  grid-template-columns: 1fr;
                }
              }

              @media (max-width: 640px) {
                .dlux-page {
                  padding-top: 105px;
                  padding-bottom: 60px;
                }
                .dlux-container {
                  padding: 0 16px;
                }
                .dlux-hero-content {
                  padding: 36px 24px;
                }
                .dlux-hero-title {
                  font-size: 32px;
                }
                .dlux-spec-container {
                  padding: 24px 18px;
                }
                .dlux-spec-topbar {
                  flex-direction: column;
                  align-items: flex-start;
                  gap: 8px;
                }
                .dlux-bottom-cta {
                  padding: 40px 20px;
                }
                .dlux-cta-btn-row a {
                  width: 100%;
                  justify-content: center;
                }
              }
            `,
          }}
        />

        <div className="dlux-container">
          {/* Breadcrumb */}
          <Link href="/case-studies" className="dlux-back-nav">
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
          <section className="dlux-hero-frame">
            <div className="dlux-hero-video-box">
              {!videoError ? (
                <video
                  src={videoSrc}
                  autoPlay
                  loop
                  muted
                  playsInline
                  controls
                  controlsList="nodownload"
                  className="dlux-hero-video-player"
                  onError={() => setVideoError(true)}
                />
              ) : (
                <div className="dlux-video-fallback-wrap">
                  <img
                    src="/images/dlux1.png"
                    alt="Dlux Hand Car Wash Detailing Bay in Yarraville"
                    style={{ objectPosition: "top left", filter: "brightness(0.85)" }}
                  />
                  <div className="dlux-video-notice-badge">
                    <div className="dlux-notice-title">
                      <span className="dot" />
                      <span>CUSTOM VIDEO FILE NOT FOUND</span>
                    </div>
                    <p className="dlux-notice-sub">
                      Drop your MP4 file at <code>public/videos/dlux-hero.mp4</code> or choose a video file below to preview immediately:
                    </p>
                    <label className="dlux-upload-mini-btn">
                      <span>Choose Video File</span>
                      <input
                        type="file"
                        accept="video/*"
                        style={{ display: "none" }}
                        onChange={(e) => {
                          const file = e.target.files?.[0];
                          if (file) {
                            const objectUrl = URL.createObjectURL(file);
                            setVideoSrc(objectUrl);
                            setVideoError(false);
                          }
                        }}
                      />
                    </label>
                  </div>
                </div>
              )}
            </div>
          </section>

          {/* ========================================================
              SECTION 2: THE CHALLENGE VS THE SOLUTION (Exact Screenshot 2)
             ======================================================== */}
          <section id="solutions" className="dlux-split-section">
            {/* The Challenge Column */}
            <div className="dlux-split-col">
              <div className="dlux-col-kicker red">THE CHALLENGE</div>
              <h2 className="dlux-col-title">
                IDENTIFYING
                <br />
                THE CORE PROBLEM.
              </h2>
              <p className="dlux-col-body">
                Dlux Hand Car Wash was running on an outdated WordPress site that worked against their brand. Broken grid layouts caused overlapping elements on mobile, and the exact same background image repeated across every page. Services were hard to compare, and without a clear booking path, high-end vehicle owners had a hard time figuring out what was offered or how to book.
              </p>
            </div>

            {/* The Solution Column */}
            <div className="dlux-split-col">
              <div className="dlux-col-kicker blue">THE SOLUTION</div>
              <h2 className="dlux-col-title">
                DESIGNING
                <br />
                THE SOLUTION.
              </h2>
              <p className="dlux-col-body">
                We rebuilt the site from scratch in React to cut out WordPress bloat and deliver fast, smooth page transitions. We built a dark-mode design system around Dlux&apos;s signature red (
                <span className="dlux-inline-badge">
                  <span
                    className="dlux-inline-color-box"
                    style={{ background: "#db3e32" }}
                  />
                  #db3e32
                </span>
                ), warm sand beige (
                <span className="dlux-inline-badge">
                  <span
                    className="dlux-inline-color-box"
                    style={{ background: "#f7f0e4" }}
                  />
                  #f7f0e4
                </span>
                ), and deep black (
                <span className="dlux-inline-badge">
                  <span
                    className="dlux-inline-color-box"
                    style={{ background: "#000000", border: "1px solid #444" }}
                  />
                  #000000
                </span>
                ). A hero video shows the team detailing vehicles the moment visitors land, giving immediate context. We also built individual service pages with clear &quot;Book Now&quot; buttons, a section for their onsite waiting café, an interactive Reels gallery, a summer hours panel, live Google reviews, and direct WhatsApp chat.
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
                  color: "rgba(255, 255, 255, 0.72)",
                }}
              >
                <strong style={{ color: "#ffffff" }}>Live Build Note:</strong> The previous detailing business owner sold the business to a new owner, so the original domain now points to a different site. You can still explore our live React build here:{" "}
                <a
                  href="https://dluxcarwash.vercel.app/"
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    color: "#ff4533",
                    fontWeight: 600,
                    textDecoration: "underline",
                  }}
                >
                  https://dluxcarwash.vercel.app/
                </a>
              </div>
            </div>
          </section>

          {/* ========================================================
              SECTION 3: PLATFORM EVOLUTION (Exact Screenshot 3)
             ======================================================== */}
          <section className="dlux-legacy-section">
            <span className="dlux-sec-kicker">PLATFORM EVOLUTION</span>
            <h2 className="dlux-sec-title">LEGACY VS RE-IMAGINED</h2>
            <p className="dlux-sec-sub">
              A side-by-side look at the original WordPress site&apos;s layout issues compared with our custom React rebuild.
            </p>

            <div className="dlux-comp-grid">
              {/* Left Column: BEFORE */}
              <div className="dlux-comp-card">
                <span className="dlux-comp-label">BEFORE</span>
                <div className="dlux-comp-frame">
                  {!beforeVideoError ? (
                    <video
                      src="/videos/dlux-old-website.mp4"
                      autoPlay
                      loop
                      muted
                      playsInline
                      controls
                      controlsList="nodownload"
                      onError={() => setBeforeVideoError(true)}
                    />
                  ) : (
                    <div className="dlux-before-preview">
                      <div className="dlux-mock-nav">
                        <span style={{ fontWeight: 800 }}>HOME</span>
                        <div style={{ display: "flex", gap: "10px" }}>
                          <span>SERVICES</span>
                          <span>PRICING</span>
                          <span>ABOUT</span>
                          <span>CONTACT</span>
                        </div>
                        <span>🔍</span>
                      </div>
                      <div className="dlux-mock-body-before">
                        <div className="dlux-broken-headline">
                          <span>WASH</span>
                          <span>DETAIL</span>
                        </div>
                        <div className="dlux-broken-badge">
                          LAYOUT OVERLAP ERROR: COL-SPAN UNALIGNED
                        </div>
                      </div>
                    </div>
                  )}
                </div>

                <div className="dlux-bullet-box">
                  <div className="dlux-bullet-header red">
                    PAIN POINTS IDENTIFIED:
                  </div>
                  <ul className="dlux-bullet-list">
                    <li>
                      Broken grid layouts causing overlapping elements across screen sizes.
                    </li>
                    <li>
                      Rigid template repeating the exact same background image on every page.
                    </li>
                    <li>
                      No clear booking path or call-to-action to capture appointments.
                    </li>
                    <li>
                      Cluttered service descriptions that made packages difficult to compare.
                    </li>
                  </ul>
                </div>
              </div>

              {/* Right Column: AFTER */}
              <div className="dlux-comp-card">
                <span className="dlux-comp-label">AFTER</span>
                <div className="dlux-comp-frame">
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
                      src="/images/dlux1.png"
                      alt="Re-imagined Dlux Detailing Experience"
                      style={{ objectPosition: "top left" }}
                    />
                  )}
                </div>

                <div className="dlux-bullet-box">
                  <div className="dlux-bullet-header blue">
                    ENGINEERING SOLUTIONS IMPLEMENTED:
                  </div>
                  <ul className="dlux-bullet-list">
                    <li>
                      Fast React Single Page Application (SPA) with smooth page transitions.
                    </li>
                    <li>
                      Custom dark-mode interface pairing #db3e32 brand red with deep #000000 contrast.
                    </li>
                    <li>
                      Clear &quot;Book Now&quot; flows, onsite café menu showcase, and summer trading hours panel.
                    </li>
                    <li>
                      Floating WhatsApp chat button and live 5-star Google Reviews section.
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </section>

          {/* ========================================================
              SECTION 4: BRAND DESIGN SYSTEM SPEC (Exact Screenshot 4)
             ======================================================== */}
          <section className="dlux-spec-section">
            <div className="dlux-spec-container">
              <div className="dlux-spec-topbar">
                <div className="dlux-spec-heading-box">
                  <span className="dlux-spec-kicker">SYSTEM SPEC // 01</span>
                  <h2 className="dlux-spec-title">BRAND DESIGN SYSTEM</h2>
                </div>
                <div className="dlux-spec-type">RGB / HEX / HSL</div>
              </div>

              <div className="dlux-swatch-list">
                {/* Swatch 1: Crimson */}
                <div className="dlux-swatch-card">
                  <div
                    className="dlux-swatch-box"
                    style={{ background: "#DB3E32" }}
                  />
                  <div className="dlux-swatch-info">
                    <div className="dlux-swatch-title-row">
                      <span className="dlux-swatch-name">
                        DLUX SIGNATURE CRIMSON
                      </span>
                      <span className="dlux-swatch-role">
                        // PRIMARY BRAND ACCENT
                      </span>
                    </div>
                    <p className="dlux-swatch-desc">
                      Dlux&apos;s core brand red, used sparingly to draw the eye straight to booking buttons, active states, and key highlights without overwhelming the layout.
                    </p>
                    <div className="dlux-swatch-specs-grid">
                      <div className="dlux-spec-item">
                        <span className="dlux-spec-label">HEX CODE</span>
                        <span className="dlux-spec-value">#DB3E32</span>
                      </div>
                      <div className="dlux-spec-item">
                        <span className="dlux-spec-label">RGB SPEC</span>
                        <span className="dlux-spec-value">RGB(219, 62, 50)</span>
                      </div>
                      <div className="dlux-spec-item">
                        <span className="dlux-spec-label">HSL VALUE</span>
                        <span className="dlux-spec-value">HSL(4, 71%, 53%)</span>
                      </div>
                    </div>
                    <div className="dlux-swatch-apps">
                      <strong>APPLICATIONS:</strong> Primary CTAs, active highlights, brand accents, and hover states.
                    </div>
                  </div>
                </div>

                {/* Swatch 2: Beige */}
                <div className="dlux-swatch-card">
                  <div
                    className="dlux-swatch-box"
                    style={{ background: "#F7F0E4" }}
                  />
                  <div className="dlux-swatch-info">
                    <div className="dlux-swatch-title-row">
                      <span className="dlux-swatch-name">
                        SAND HERITAGE BEIGE
                      </span>
                      <span className="dlux-swatch-role">
                        // WARM SECONDARY CONTRAST
                      </span>
                    </div>
                    <p className="dlux-swatch-desc">
                      A warm off-white that softens the contrast against the dark background and pairs cleanly with the brand red, avoiding the harsh glare of pure white.
                    </p>
                    <div className="dlux-swatch-specs-grid">
                      <div className="dlux-spec-item">
                        <span className="dlux-spec-label">HEX CODE</span>
                        <span className="dlux-spec-value">#F7F0E4</span>
                      </div>
                      <div className="dlux-spec-item">
                        <span className="dlux-spec-label">RGB SPEC</span>
                        <span className="dlux-spec-value">RGB(247, 240, 228)</span>
                      </div>
                      <div className="dlux-spec-item">
                        <span className="dlux-spec-label">HSL VALUE</span>
                        <span className="dlux-spec-value">HSL(38, 44%, 93%)</span>
                      </div>
                    </div>
                    <div className="dlux-swatch-apps">
                      <strong>APPLICATIONS:</strong> Supporting labels, thin dividers, secondary text, and soft surface accents.
                    </div>
                  </div>
                </div>

                {/* Swatch 3: Deep Black */}
                <div className="dlux-swatch-card">
                  <div
                    className="dlux-swatch-box"
                    style={{
                      background: "#000000",
                      border: "1px solid rgba(255, 255, 255, 0.18)",
                    }}
                  />
                  <div className="dlux-swatch-info">
                    <div className="dlux-swatch-title-row">
                      <span className="dlux-swatch-name">
                        OBSIDIAN DEEP BLACK
                      </span>
                      <span className="dlux-swatch-role">
                        // LAYOUT SCAFFOLD BASE
                      </span>
                    </div>
                    <p className="dlux-swatch-desc">
                      A true black base for our dark-mode layout, keeping the focus on detailing photography, hero video, and red call-to-action buttons.
                    </p>
                    <div className="dlux-swatch-specs-grid">
                      <div className="dlux-spec-item">
                        <span className="dlux-spec-label">HEX CODE</span>
                        <span className="dlux-spec-value">#000000</span>
                      </div>
                      <div className="dlux-spec-item">
                        <span className="dlux-spec-label">RGB SPEC</span>
                        <span className="dlux-spec-value">RGB(0, 0, 0)</span>
                      </div>
                      <div className="dlux-spec-item">
                        <span className="dlux-spec-label">HSL VALUE</span>
                        <span className="dlux-spec-value">HSL(0, 0%, 0%)</span>
                      </div>
                    </div>
                    <div className="dlux-swatch-apps">
                      <strong>APPLICATIONS:</strong> Page backgrounds, header grids, section wrappers, and shadow depth.
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* ========================================================
              SECTION 5: KEY IMPLEMENTATION & FEATURES
             ======================================================== */}
          <section className="dlux-features-section">
            <span className="dlux-sec-kicker">ENGINEERED DELIVERABLES</span>
            <h2 className="dlux-sec-title">KEY IMPLEMENTATION &amp; FEATURES</h2>

            <div className="dlux-feat-grid">
              {/* 01 */}
              <div className="dlux-feat-card">
                <div className="dlux-feat-top">
                  <span className="dlux-feat-num">01</span>
                  <div className="dlux-feat-icon-box">
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <circle cx="13.5" cy="6.5" r=".5" fill="currentColor" />
                      <circle cx="17.5" cy="10.5" r=".5" fill="currentColor" />
                      <circle cx="8.5" cy="7.5" r=".5" fill="currentColor" />
                      <circle cx="6.5" cy="12.5" r=".5" fill="currentColor" />
                      <path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.926 0 1.648-.746 1.648-1.688 0-.437-.18-.835-.437-1.125-.29-.289-.438-.652-.438-1.125a1.64 1.64 0 0 1 1.668-1.668h1.996c3.051 0 5.555-2.503 5.555-5.554C21.965 6.012 17.461 2 12 2z" />
                    </svg>
                  </div>
                </div>
                <div className="dlux-feat-info">
                  <h3 className="dlux-feat-title">BRAND COLOR SYSTEM</h3>
                  <p className="dlux-feat-desc">
                    Unified dark-mode visual language built around Dlux&apos;s signature red (#db3e32), warm beige (#f7f0e4), and deep black (#000000).
                  </p>
                </div>
              </div>

              {/* 02 */}
              <div className="dlux-feat-card">
                <div className="dlux-feat-top">
                  <span className="dlux-feat-num">02</span>
                  <div className="dlux-feat-icon-box">
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
                    </svg>
                  </div>
                </div>
                <div className="dlux-feat-info">
                  <h3 className="dlux-feat-title">FAST PAGE TRANSITIONS</h3>
                  <p className="dlux-feat-desc">
                    Replaced slow WordPress reloads with a React Single Page Application for quick, smooth navigation between pages.
                  </p>
                </div>
              </div>

              {/* 03 */}
              <div className="dlux-feat-card">
                <div className="dlux-feat-top">
                  <span className="dlux-feat-num">03</span>
                  <div className="dlux-feat-icon-box">
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <polygon points="23 7 16 12 23 17 23 7" />
                      <rect x="1" y="5" width="15" height="14" rx="2" ry="2" />
                    </svg>
                  </div>
                </div>
                <div className="dlux-feat-info">
                  <h3 className="dlux-feat-title">HERO VIDEO CONTEXT</h3>
                  <p className="dlux-feat-desc">
                    Full-width video showing the team detailing vehicles right at the top, so visitors immediately see the quality of work.
                  </p>
                </div>
              </div>

              {/* 04 */}
              <div className="dlux-feat-card">
                <div className="dlux-feat-top">
                  <span className="dlux-feat-num">04</span>
                  <div className="dlux-feat-icon-box">
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <polygon points="12 2 2 7 12 12 22 7 12 2" />
                      <polyline points="2 17 12 22 22 17" />
                      <polyline points="2 12 12 17 22 12" />
                    </svg>
                  </div>
                </div>
                <div className="dlux-feat-info">
                  <h3 className="dlux-feat-title">DEDICATED SERVICE PAGES</h3>
                  <p className="dlux-feat-desc">
                    Split complex detailing packages into separate pages with clear breakdowns and direct &quot;Book Now&quot; buttons.
                  </p>
                </div>
              </div>

              {/* 05 */}
              <div className="dlux-feat-card">
                <div className="dlux-feat-top">
                  <span className="dlux-feat-num">05</span>
                  <div className="dlux-feat-icon-box">
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M18 8h1a4 4 0 0 1 0 8h-1" />
                      <path d="M2 8h16v9a4 4 0 0 1-4 4H6a4 4 0 0 1-4-4V8z" />
                      <line x1="6" y1="1" x2="6" y2="4" />
                      <line x1="10" y1="1" x2="10" y2="4" />
                      <line x1="14" y1="1" x2="14" y2="4" />
                    </svg>
                  </div>
                </div>
                <div className="dlux-feat-info">
                  <h3 className="dlux-feat-title">ONSITE WAITING CAFÉ SECTION</h3>
                  <p className="dlux-feat-desc">
                    Dedicated showcase for their onsite café lounge where clients can work or relax while their vehicle is being detailed.
                  </p>
                </div>
              </div>

              {/* 06 */}
              <div className="dlux-feat-card">
                <div className="dlux-feat-top">
                  <span className="dlux-feat-num">06</span>
                  <div className="dlux-feat-icon-box">
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <rect x="5" y="2" width="14" height="20" rx="2" ry="2" />
                      <line x1="12" y1="18" x2="12.01" y2="18" />
                    </svg>
                  </div>
                </div>
                <div className="dlux-feat-info">
                  <h3 className="dlux-feat-title">MOBILE-FIRST VIDEO REELS</h3>
                  <p className="dlux-feat-desc">
                    Embedded Reels gallery highlighting before-and-after detailing transformations on mobile and desktop.
                  </p>
                </div>
              </div>

              {/* 07 */}
              <div className="dlux-feat-card">
                <div className="dlux-feat-top">
                  <span className="dlux-feat-num">07</span>
                  <div className="dlux-feat-icon-box">
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
                    </svg>
                  </div>
                </div>
                <div className="dlux-feat-info">
                  <h3 className="dlux-feat-title">SUMMER HOURS &amp; DIRECT WHATSAPP</h3>
                  <p className="dlux-feat-desc">
                    Live trading hours panel paired with a floating WhatsApp button for quick customer questions and bookings.
                  </p>
                </div>
              </div>

              {/* 08 */}
              <div className="dlux-feat-card">
                <div className="dlux-feat-top">
                  <span className="dlux-feat-num">08</span>
                  <div className="dlux-feat-icon-box">
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
                    </svg>
                  </div>
                </div>
                <div className="dlux-feat-info">
                  <h3 className="dlux-feat-title">GOOGLE REVIEWS SOCIAL PROOF</h3>
                  <p className="dlux-feat-desc">
                    Live 5-star review section showcasing real customer feedback to build trust before visitors book.
                  </p>
                </div>
              </div>
            </div>

            {/* Strategic Outcome */}
            <div className="dlux-outcome-box">
              <span className="dlux-outcome-kicker">RESULTS &amp; IMPACT</span>
              <h3 className="dlux-outcome-title">THE STRATEGIC OUTCOME</h3>
              <p className="dlux-outcome-desc">
                Moving from a broken WordPress template to a custom React build gave Dlux a fast, reliable storefront that matched their in-person service. Fixing the overlapping mobile layouts, organizing packages into clear service pages, and adding direct WhatsApp and booking buttons removed the guesswork for customers ready to book.
              </p>

              <div className="dlux-outcome-pills">
                <span className="dlux-outcome-pill">BRAND COLOR SYSTEM</span>
                <span className="dlux-outcome-pill">REACT ARCHITECTURE</span>
                <span className="dlux-outcome-pill">DEDICATED SERVICE PAGES</span>
                <span className="dlux-outcome-pill">DIRECT BOOKING FLOW</span>
                <span className="dlux-outcome-pill">ONSITE CAFÉ SHOWCASE</span>
                <span className="dlux-outcome-pill">GOOGLE REVIEWS INTEGRATION</span>
              </div>
            </div>
          </section>

          {/* ========================================================
              SECTION 6: VISUAL SHOWCASE / PROJECT GALLERY (Exact Screenshot 6)
             ======================================================== */}
          <section className="dlux-gallery-section">
            <div className="dlux-gallery-topbar">
              <div>
                <span className="dlux-sec-kicker">VISUAL SHOWCASE</span>
                <h2 className="dlux-sec-title" style={{ margin: 0 }}>
                  PROJECT GALLERY
                </h2>
              </div>

              <div className="dlux-gallery-ctrls">
                <button
                  type="button"
                  className="dlux-gallery-btn"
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
                  className="dlux-gallery-btn"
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

            <div className="dlux-gallery-stage">
              <div className="dlux-gallery-img-frame">
                <img
                  src={galleryImages[activeGalleryIdx].src}
                  alt={galleryImages[activeGalleryIdx].title}
                />
              </div>

              <div className="dlux-gallery-caption">
                <div className="dlux-gallery-info">
                  <h4>{galleryImages[activeGalleryIdx].title}</h4>
                  <p>{galleryImages[activeGalleryIdx].caption}</p>
                </div>
                <div className="dlux-gallery-counter">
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