"use client";

import { useState, useEffect } from "react";
import Link from "next/link";

const AUDIT_DATA = {
  targetUrl: "https://apex-medspa-booking-ai.com",
  clientName: "Apex MedSpa",
  auditDate: "November 30, 2026",
  referenceId: "AUD-2026-114",
  healthScore: "62 / 100",
  passedCount: 12,
  flaggedCount: 3,
  totalChecks: 15,
  findings: [
    {
      checkpoint: "01",
      pillar: "Pillar 01 • Infrastructure Security",
      severity: "Critical",
      title: "Frontend Secret & API Key Exposure",
      location: "main.8f29a.js (Production Bundle)",
      impact:
        "A Supabase service-role token and private webhook URL are visible in browser network traffic, allowing external visitors to read or alter patient lead rows.",
      fix: "Rotate exposed keys, move privileged database calls to server-side endpoints, and enforce strict Row-Level Security (RLS).",
      estHours: "2.5 hrs",
    },
    {
      checkpoint: "05",
      pillar: "Pillar 02 • Core Web Vitals",
      severity: "Moderate",
      title: "Above-the-Fold Render & LCP Bottlenecks (4.8s)",
      location: "iOS Safari / Mobile 4G",
      impact:
        "An uncompressed 14MB hero background video delays main-thread hydration on mobile, causing paid ad visitors to bounce before the booking modal opens.",
      fix: "Compress hero media to adaptive WebM/MP4 (<1.2MB), preload above-the-fold assets, and defer non-critical third-party scripts.",
      estHours: "1.5 hrs",
    },
    {
      checkpoint: "09",
      pillar: "Pillar 03 • AI Agent Guardrails",
      severity: "High",
      title: "Prompt Injection & System Instruction Extraction",
      location: "/api/concierge-chat",
      impact:
        "User messages are concatenated directly into the system prompt, enabling visitors to override pricing rules and generate unauthorized VIP consultation links.",
      fix: "Isolate system instructions from user turns, add input boundary filtering, and validate discount eligibility server-side.",
      estHours: "3.0 hrs",
    },
  ],
  pillars: [
    {
      id: "Pillar 01",
      checks: [
        { code: "01", name: "Frontend Secret & API Key Exposure", status: "Flagged" },
        { code: "02", name: "Source Code & Environment File Leaks", status: "Verified" },
        { code: "03", name: "Database Access & Row-Level Security (RLS)", status: "Verified" },
        { code: "04", name: "HTTP Security Headers & Clickjacking Defense", status: "Verified" },
      ],
    },
    {
      id: "Pillar 02",
      checks: [
        { code: "05", name: "Above-the-Fold Render & LCP Bottlenecks", status: "Flagged" },
        { code: "06", name: "Render-Blocking Third-Party Scripts", status: "Verified" },
        { code: "07", name: "Visual Stability & Layout Shift (CLS) Prevention", status: "Verified" },
        { code: "08", name: "Mobile Main-Thread & Interaction Responsiveness (INP)", status: "Verified" },
      ],
    },
    {
      id: "Pillar 03",
      checks: [
        { code: "09", name: "Prompt Injection & System Instruction Extraction", status: "Flagged" },
        { code: "10", name: "Brand Safety, Competitor & Discount Hallucinations", status: "Verified" },
        { code: "11", name: "API Token-Drain & Rate-Limit Protection", status: "Verified" },
        { code: "12", name: "Dead-End Recovery & Human Handoff Routing", status: "Verified" },
      ],
    },
    {
      id: "Pillar 04",
      checks: [
        { code: "13", name: "Webhook Resiliency & Edge-Case Form Validation", status: "Verified" },
        { code: "14", name: "True Mobile Viewport & iOS Safari QA", status: "Verified" },
        { code: "15", name: "Runtime Console Errors & Pixel Fire Verification", status: "Verified" },
      ],
    },
  ],
};

function getSeverityStyle(severity) {
  if (severity === "Critical") {
    return {
      text: "#881337",
      bg: "#FFF1F2",
      border: "#FECDD3",
      accent: "#9F1239",
    };
  }
  if (severity === "High") {
    return {
      text: "#78350F",
      bg: "#FEFCE8",
      border: "#FDE68A",
      accent: "#92400E",
    };
  }
  return {
    text: "#334155",
    bg: "#F8FAFC",
    border: "#CBD5E1",
    accent: "#475569",
  };
}

export default function FreeAuditBanner() {
  const [showModal, setShowModal] = useState(false);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        setShowModal(false);
      }
    };
    if (showModal) {
      window.addEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [showModal]);

  const verifiedChecks = AUDIT_DATA.pillars
    .flatMap((p) => p.checks)
    .filter((c) => c.status === "Verified");

  return (
    <section className="audit-cta-section" id="audit">
      <style
        dangerouslySetInnerHTML={{
          __html: `
            .audit-cta-section {
              padding: 40px 24px 80px;
              background: #000000;
              font-family: var(--font-main), 'Satoshi', sans-serif;
              position: relative;
            }
            .audit-cta-container {
              max-width: 1120px;
              margin: 0 auto;
              position: relative;
            }
            .audit-cta-card {
              position: relative;
              background: #0d0d0d;
              border: 1px solid rgba(255, 255, 255, 0.08);
              border-radius: 28px;
              padding: 68px 36px 64px;
              display: flex;
              flex-direction: column;
              align-items: center;
              text-align: center;
              overflow: hidden;
              box-shadow: 0 30px 80px rgba(0, 0, 0, 0.7);
            }
            .audit-cta-glow {
              position: absolute;
              bottom: -110px;
              left: 50%;
              transform: translateX(-50%);
              width: 720px;
              max-width: 90%;
              height: 220px;
              background: radial-gradient(
                ellipse at center,
                rgba(59, 130, 246, 0.45) 0%,
                rgba(255, 69, 51, 0.32) 45%,
                rgba(0, 0, 0, 0) 75%
              );
              filter: blur(54px);
              pointer-events: none;
              z-index: 0;
            }
            .audit-cta-content {
              position: relative;
              z-index: 1;
              max-width: 820px;
              display: flex;
              flex-direction: column;
              align-items: center;
            }
            .audit-badge {
              display: inline-flex;
              align-items: center;
              justify-content: center;
              padding: 8px 20px;
              background: rgba(255, 255, 255, 0.04);
              border: 1px solid rgba(255, 255, 255, 0.1);
              border-radius: 999px;
              font-size: 13.5px;
              font-weight: 500;
              color: rgba(255, 255, 255, 0.88);
              letter-spacing: -0.01em;
              margin-bottom: 26px;
            }
            .audit-h2 {
              font-family: var(--font-main), 'Satoshi', sans-serif;
              font-size: clamp(34px, 4.4vw, 56px);
              font-weight: 500;
              letter-spacing: -0.035em;
              line-height: 1.15;
              color: #ffffff;
              margin: 0 0 20px 0;
            }
            .audit-h2 .serif-italic {
              font-family: var(--font-serif), 'Instrument Serif', serif;
              font-style: italic;
              font-weight: 400;
              font-size: 1.12em;
            }
            .audit-sub {
              font-size: clamp(15.5px, 1.8vw, 17.5px);
              font-weight: 400;
              color: rgba(255, 255, 255, 0.62);
              line-height: 1.62;
              letter-spacing: -0.01em;
              max-width: 680px;
              margin: 0 0 34px 0;
            }
            .audit-actions {
              display: flex;
              align-items: center;
              justify-content: center;
              gap: 14px;
              flex-wrap: wrap;
            }
            .audit-btn {
              display: inline-flex;
              align-items: center;
              justify-content: center;
              gap: 10px;
              background: #ff4533;
              color: #ffffff;
              font-size: 16px;
              font-weight: 600;
              letter-spacing: -0.01em;
              padding: 14px 28px;
              border-radius: 12px;
              text-decoration: none;
              transition: all 0.22s ease;
              box-shadow: none;
            }
            .audit-btn:hover {
              background: #e03a29;
              transform: translateY(-2px);
              box-shadow: none;
            }
            .audit-btn svg {
              transition: transform 0.2s ease;
            }
            .audit-btn:hover svg {
              transform: translateX(3px);
            }
            .audit-btn-secondary {
              display: inline-flex;
              align-items: center;
              justify-content: center;
              gap: 9px;
              background: rgba(255, 255, 255, 0.05);
              color: #ffffff;
              border: 1px solid rgba(255, 255, 255, 0.12);
              font-size: 15.5px;
              font-weight: 500;
              letter-spacing: -0.01em;
              padding: 14px 24px;
              border-radius: 12px;
              cursor: pointer;
              transition: all 0.2s ease;
              backdrop-filter: blur(10px);
            }
            .audit-btn-secondary:hover {
              background: rgba(255, 255, 255, 0.1);
              border-color: rgba(255, 255, 255, 0.24);
              transform: translateY(-2px);
              color: #ffffff;
            }
            .audit-trust-notes {
              display: flex;
              align-items: center;
              justify-content: center;
              gap: 22px;
              margin-top: 26px;
              flex-wrap: wrap;
            }
            .audit-trust-item {
              display: inline-flex;
              align-items: center;
              gap: 7px;
              font-size: 13px;
              color: rgba(255, 255, 255, 0.42);
              font-weight: 500;
            }
            .audit-trust-item svg {
              stroke: #38bdf8;
            }

            /* VARIATION 3: EXECUTIVE BRIEF PDF MODAL CHROME */
            .v3-modal-backdrop {
              position: fixed;
              inset: 0;
              z-index: 9999;
              display: flex;
              align-items: center;
              justify-content: center;
              padding: 24px;
              background: rgba(0, 0, 0, 0.85);
              backdrop-filter: blur(12px);
              -webkit-backdrop-filter: blur(12px);
            }
            .v3-modal-card {
              width: 100%;
              max-width: 880px;
              max-height: 92vh;
              display: flex;
              flex-direction: column;
              border-radius: 18px;
              overflow: hidden;
              border: 1px solid rgba(255, 255, 255, 0.14);
              background: #121215;
              box-shadow: 0 32px 90px rgba(0, 0, 0, 0.9);
            }
            .v3-modal-topbar {
              padding: 12px 20px;
              background: #16161a;
              border-bottom: 1px solid rgba(255, 255, 255, 0.1);
              display: flex;
              align-items: center;
              justify-content: flex-end;
              flex-shrink: 0;
            }
            .v3-modal-close {
              padding: 6px;
              border-radius: 8px;
              background: transparent;
              border: none;
              color: rgba(255, 255, 255, 0.55);
              cursor: pointer;
              display: inline-flex;
              align-items: center;
              justify-content: center;
              transition: all 0.15s ease;
            }
            .v3-modal-close:hover {
              color: #ffffff;
              background: rgba(255, 255, 255, 0.1);
            }
            .v3-modal-desk {
              flex: 1;
              overflow-y: auto;
              background: #E7E5E4;
              padding: 28px;
            }
            .v3-modal-footer {
              padding: 16px 24px;
              background: #16161a;
              border-top: 1px solid rgba(255, 255, 255, 0.1);
              display: flex;
              align-items: center;
              justify-content: space-between;
              gap: 16px;
              flex-shrink: 0;
            }
            .v3-modal-footer-note {
              font-size: 12.5px;
              color: rgba(255, 255, 255, 0.55);
              line-height: 1.45;
            }
            .v3-modal-cta {
              display: inline-flex;
              align-items: center;
              justify-content: center;
              gap: 8px;
              padding: 11px 20px;
              border-radius: 10px;
              background: #ff4533;
              color: #ffffff;
              font-size: 13.5px;
              font-weight: 600;
              text-decoration: none;
              white-space: nowrap;
              flex-shrink: 0;
              box-shadow: 0 4px 16px rgba(255, 69, 51, 0.32);
              transition: background 0.2s ease, transform 0.2s ease;
            }
            .v3-modal-cta:hover {
              background: #e03a29;
              transform: translateY(-1px);
            }

            /* VARIATION 3: EXECUTIVE BRIEF PDF DOCUMENT */
            @page {
              size: A4 portrait;
              margin: 0;
            }
            .v3-pdf-sheet {
              background-color: #FAF9F6;
              color: #1C1917;
              font-family: 'SF Pro Text', -apple-system, BlinkMacSystemFont, 'Inter', sans-serif;
              padding: 48px 54px;
              line-height: 1.6;
              width: 210mm;
              max-width: 100%;
              min-height: 297mm;
              margin: 0 auto;
              box-shadow: 0 4px 24px rgba(28, 25, 23, 0.08);
              border: 1px solid #E7E5E4;
              box-sizing: border-box;
            }
            .v3-pdf-topbar {
              border-top: 2px solid #292524;
              padding-top: 14px;
              display: flex;
              justify-content: space-between;
              align-items: center;
              flex-wrap: wrap;
              gap: 8px;
              margin-bottom: 24px;
              font-size: 11px;
              letter-spacing: 0.08em;
              text-transform: uppercase;
              color: #57534E;
            }
            .v3-pdf-title {
              font-family: 'SF Pro Display', -apple-system, BlinkMacSystemFont, 'Inter', sans-serif;
              font-size: 36px;
              font-weight: 400;
              line-height: 1.15;
              color: #1C1917;
              margin: 0 0 18px 0;
              text-align: left;
              max-width: 100%;
            }
            .v3-pdf-meta {
              display: grid;
              grid-template-columns: 1fr auto 1fr;
              align-items: start;
              gap: 16px;
              padding: 14px 16px;
              background-color: #FFFFFF;
              border: 1px solid #E7E5E4;
              border-radius: 6px;
              margin-bottom: 26px;
              font-size: 12.5px;
            }
            .v3-pdf-meta-left {
              justify-self: start;
            }
            .v3-pdf-meta-center {
              justify-self: center;
              text-align: left;
            }
            .v3-pdf-meta-right {
              justify-self: end;
            }
            .v3-pdf-passed-grid {
              display: grid;
              grid-template-columns: repeat(2, 1fr);
              gap: 8px 24px;
              background-color: #FFFFFF;
              border: 1px solid #E7E5E4;
              border-radius: 6px;
              padding: 14px 18px;
              font-size: 12.5px;
            }

            @media (max-width: 640px) {
              .audit-cta-section {
                padding: 28px 16px 52px;
              }
              .audit-cta-card {
                padding: 36px 18px 34px;
                border-radius: 18px;
              }
              .audit-badge {
                padding: 6px 14px;
                font-size: 11.5px;
                margin-bottom: 18px;
              }
              .audit-h2 {
                font-size: clamp(26px, 7.2vw, 34px);
                line-height: 1.18;
                margin-bottom: 14px;
              }
              .audit-sub {
                font-size: 14px;
                line-height: 1.58;
                margin-bottom: 24px;
              }
              .audit-actions {
                width: 100%;
                flex-direction: column;
                gap: 10px;
              }
              .audit-btn, .audit-btn-secondary {
                width: 100%;
                padding: 13px 18px;
                font-size: 14.5px;
                border-radius: 10px;
              }
              .audit-trust-notes {
                display: grid;
                grid-template-columns: repeat(2, auto);
                justify-content: center;
                gap: 10px 18px;
                margin-top: 22px;
                width: 100%;
              }
              .audit-trust-item {
                font-size: 12px;
                justify-content: flex-start;
              }
              .v3-modal-backdrop {
                padding: 12px;
              }
              .v3-modal-topbar {
                padding: 10px 14px;
              }
              .v3-modal-desk {
                padding: 14px;
              }
              .v3-modal-footer {
                padding: 14px 16px;
                flex-direction: column;
                align-items: stretch;
                text-align: center;
                gap: 12px;
              }
              .v3-modal-cta {
                width: 100%;
                padding: 12px 16px;
              }
              .v3-pdf-sheet {
                width: 100%;
                min-height: auto;
                padding: 26px 18px;
              }
              .v3-pdf-title {
                font-size: 27px;
              }
              .v3-pdf-meta,
              .v3-pdf-passed-grid {
                grid-template-columns: 1fr;
              }
              .v3-pdf-meta-left,
              .v3-pdf-meta-center,
              .v3-pdf-meta-right {
                justify-self: start;
              }
            }

            @media (max-width: 640px) {
              .audit-cta-section {
                padding: 28px 14px 56px;
              }
              .audit-cta-card {
                padding: 36px 18px 32px;
                border-radius: 18px;
              }
              .audit-badge {
                padding: 6px 14px;
                font-size: 12px;
                margin-bottom: 16px;
              }
              .audit-h2 {
                font-size: clamp(25px, 7vw, 34px);
                line-height: 1.18;
                margin-bottom: 14px;
              }
              .audit-sub {
                font-size: 14px;
                line-height: 1.55;
                margin-bottom: 24px;
              }
              .audit-actions {
                flex-direction: column;
                width: 100%;
                gap: 10px;
              }
              .audit-btn,
              .audit-btn-secondary {
                width: 100%;
                padding: 13px 18px;
                font-size: 14.5px;
              }
              .audit-trust-notes {
                display: grid;
                grid-template-columns: repeat(2, auto);
                justify-content: center;
                gap: 10px 18px;
                margin-top: 20px;
              }
              .audit-trust-item {
                font-size: 12px;
              }
              .v3-modal-backdrop {
                padding: 10px;
              }
            }

            @media print {
              body * {
                visibility: hidden !important;
              }
              .v3-pdf-sheet,
              .v3-pdf-sheet * {
                visibility: visible !important;
              }
              .v3-pdf-sheet {
                position: fixed !important;
                left: 0 !important;
                top: 0 !important;
                width: 210mm !important;
                max-width: 210mm !important;
                min-height: 297mm !important;
                margin: 0 !important;
                box-shadow: none !important;
                border: none !important;
                padding: 28px 36px !important;
                background: #FFFFFF !important;
              }
            }
          `,
        }}
      />

      <div className="audit-cta-container">
        <div className="audit-cta-card">
          <div className="audit-cta-content">
            <span className="audit-badge">Free Technical &amp; Security Audit</span>
            <h2 className="audit-h2">
              Not sure if your current builds are <span className="serif-italic">holding up?</span>
            </h2>
            <p className="audit-sub">
              Send us any client site, web app, or AI agent. We run a 15-point check for slow loads, broken flows, and security gaps and send back a plain-English fix list.
            </p>
            <div className="audit-actions">
              <Link href="/book" className="audit-btn">
                <span>Request a free audit</span>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                  <line x1="5" y1="12" x2="19" y2="12" />
                  <polyline points="12 5 19 12 12 19" />
                </svg>
              </Link>
              <button
                type="button"
                onClick={() => setShowModal(true)}
                className="audit-btn-secondary"
              >
                <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="#ff4533" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                  <polyline points="14 2 14 8 20 8" />
                  <line x1="16" y1="13" x2="8" y2="13" />
                  <line x1="16" y1="17" x2="8" y2="17" />
                  <polyline points="10 9 9 9 8 9" />
                </svg>
                <span>Preview sample audit</span>
              </button>
            </div>
            <div className="audit-trust-notes">
              <span className="audit-trust-item">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <polyline points="20 6 9 17 4 12" />
                </svg>
                No strings attached
              </span>
              <span className="audit-trust-item">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <polyline points="20 6 9 17 4 12" />
                </svg>
                48-hour delivery
              </span>
              <span className="audit-trust-item">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <polyline points="20 6 9 17 4 12" />
                </svg>
                White-label ready
              </span>
            </div>
          </div>
          <div className="audit-cta-glow" />
        </div>
      </div>

      {/* VARIATION 3: EXECUTIVE TWO-PAGE BRIEF PDF MODAL */}
      {showModal && (
        <div
          className="v3-modal-backdrop"
          onClick={() => setShowModal(false)}
        >
          <div
            className="v3-modal-card"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Viewer Top Bar */}
            <div className="v3-modal-topbar">
              <button
                type="button"
                onClick={() => setShowModal(false)}
                className="v3-modal-close"
                aria-label="Close modal"
              >
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                  <line x1="18" y1="6" x2="6" y2="18" />
                  <line x1="6" y1="6" x2="18" y2="18" />
                </svg>
              </button>
            </div>

            {/* Scrollable PDF Viewer Desk */}
            <div className="v3-modal-desk">
              <div className="v3-pdf-sheet">
                {/* Top Formal Rule */}
                <div className="v3-pdf-topbar">
                  <span>Client Systems &amp; AI Readiness Brief</span>
                  <span>
                    {AUDIT_DATA.auditDate} • Ref {AUDIT_DATA.referenceId}
                  </span>
                </div>

                {/* Title */}
                <h1 className="v3-pdf-title">
                  Infrastructure, Speed &amp; AI Guardrail Audit
                </h1>

                {/* Client & Inspection Metadata */}
                <div className="v3-pdf-meta">
                  <div className="v3-pdf-meta-left">
                    <div style={{ color: "#78716C", fontSize: "11px" }}>PREPARED FOR</div>
                    <div style={{ fontWeight: 600, whiteSpace: "nowrap" }}>{AUDIT_DATA.clientName}</div>
                  </div>
                  <div className="v3-pdf-meta-center">
                    <div style={{ color: "#78716C", fontSize: "11px" }}>INSPECTED URL</div>
                    <div style={{ fontWeight: 500, whiteSpace: "nowrap" }}>{AUDIT_DATA.targetUrl}</div>
                  </div>
                  <div className="v3-pdf-meta-right">
                    <div style={{ color: "#78716C", fontSize: "11px" }}>AUDIT OUTCOME</div>
                    <div style={{ fontWeight: 600, whiteSpace: "nowrap" }}>
                      {verifiedChecks.length} Passed • {AUDIT_DATA.findings.length} Recommended Fixes
                    </div>
                  </div>
                </div>

                {/* Section I: What Is Already Working Well */}
                <div style={{ marginBottom: "28px" }}>
                  <h2
                    style={{
                      fontFamily: "'SF Pro Display', -apple-system, BlinkMacSystemFont, 'Inter', sans-serif",
                      fontSize: "13px",
                      fontWeight: 700,
                      textTransform: "uppercase",
                      letterSpacing: "0.06em",
                      color: "#3F6212",
                      margin: "0 0 10px 0",
                    }}
                  >
                    I. What Is Already Working Well ({verifiedChecks.length} Passed Checks)
                  </h2>
                  <p style={{ fontSize: "13px", color: "#57534E", margin: "0 0 12px 0" }}>
                    Your foundational deployment passed {verifiedChecks.length} of 15 manual engineering checks without issue:
                  </p>

                  <div className="v3-pdf-passed-grid">
                    {verifiedChecks.map((chk) => (
                      <div key={chk.code} style={{ display: "flex", alignItems: "baseline", gap: "8px" }}>
                        <span style={{ color: "#4D7C0F", fontWeight: 700 }}>✓</span>
                        <span style={{ color: "#292524" }}>
                          <span style={{ color: "#78716C" }}>{chk.code}.</span> {chk.name}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Section II: Priority Fixes */}
                <div>
                  <h2
                    style={{
                      fontFamily: "'SF Pro Display', -apple-system, BlinkMacSystemFont, 'Inter', sans-serif",
                      fontSize: "13px",
                      fontWeight: 700,
                      textTransform: "uppercase",
                      letterSpacing: "0.06em",
                      color: "#881337",
                      margin: "0 0 12px 0",
                    }}
                  >
                    II. Priority Fixes We Can Implement For You ({AUDIT_DATA.findings.length})
                  </h2>

                  <div style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
                    {AUDIT_DATA.findings.map((item) => {
                      const sev = getSeverityStyle(item.severity);
                      return (
                        <div
                          key={item.checkpoint}
                          style={{
                            backgroundColor: "#FFFFFF",
                            border: "1px solid #E7E5E4",
                            borderLeft: `3px solid ${sev.accent}`,
                            borderRadius: "6px",
                            padding: "16px 18px",
                          }}
                        >
                          <div
                            style={{
                              display: "flex",
                              justifyContent: "space-between",
                              alignItems: "center",
                              flexWrap: "wrap",
                              gap: "8px",
                              marginBottom: "6px",
                            }}
                          >
                            <div style={{ fontSize: "14.5px", fontWeight: 600, color: "#1C1917" }}>
                              Check #{item.checkpoint}: {item.title}
                            </div>
                            <span
                              style={{
                                fontSize: "11px",
                                fontWeight: 600,
                                color: sev.text,
                                backgroundColor: sev.bg,
                                border: `1px solid ${sev.border}`,
                                padding: "1px 8px",
                                borderRadius: "4px",
                              }}
                            >
                              {item.severity} • {item.estHours}
                            </span>
                          </div>

                          <p style={{ fontSize: "13px", color: "#44403C", margin: "0 0 8px 0" }}>
                            {item.impact}
                          </p>

                          <div style={{ fontSize: "12.5px", color: "#1C1917" }}>
                            <strong>Proposed Resolution:</strong>{" "}
                            <span style={{ color: "#57534E" }}>{item.fix}</span>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>

            {/* Modal Footer */}
            <div className="v3-modal-footer">
              <div className="v3-modal-footer-note">
                Unbranded client deliverable · Delivered in 48 hours
              </div>
              <Link
                href="/book"
                onClick={() => setShowModal(false)}
                className="v3-modal-cta"
              >
                <span>Request This Audit on a Live Client Project</span>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                  <line x1="5" y1="12" x2="19" y2="12" />
                  <polyline points="12 5 19 12 12 19" />
                </svg>
              </Link>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
