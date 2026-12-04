"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";

const AUDIT_DATA = {
  targetUrl: "https://apex-medspa-booking-ai.com",
  clientName: "Apex MedSpa",
  auditDate: "November 30, 2026",
  referenceId: "AUD-2026-114",
  findings: [
    {
      checkpoint: "01",
      severity: "Critical",
      title: "Frontend Secret & API Key Exposure",
      impact:
        "A Supabase service-role token and private webhook URL are visible in browser network traffic, allowing external visitors to read or alter patient lead rows.",
      fix: "Rotate exposed keys, move privileged database calls to server-side endpoints, and enforce strict Row-Level Security (RLS).",
      estHours: "2.5 hrs",
    },
    {
      checkpoint: "05",
      severity: "Moderate",
      title: "Above-the-Fold Render & LCP Bottlenecks (4.8s)",
      impact:
        "An uncompressed 14MB hero background video delays main-thread hydration on mobile, causing paid ad visitors to bounce before the booking modal opens.",
      fix: "Compress hero media to adaptive WebM/MP4 (<1.2MB), preload above-the-fold assets, and defer non-critical third-party scripts.",
      estHours: "1.5 hrs",
    },
    {
      checkpoint: "09",
      severity: "High",
      title: "Prompt Injection & System Instruction Extraction",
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

const VERIFIED_CHECKS = AUDIT_DATA.pillars
  .flatMap((p) => p.checks)
  .filter((c) => c.status === "Verified");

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

export default function SampleAuditModal({ onClose }) {
  const closeBtnRef = useRef(null);

  useEffect(() => {
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeBtnRef.current?.focus();
    const handleKeyDown = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = prevOverflow;
    };
  }, [onClose]);

  return (
    <div
      className="v3-modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="sample-audit-modal-title"
      onClick={onClose}
    >
      <div className="v3-modal-card" onClick={(e) => e.stopPropagation()}>
        <div className="v3-modal-topbar">
          <button
            ref={closeBtnRef}
            type="button"
            onClick={onClose}
            className="v3-modal-close"
            aria-label="Close modal"
          >
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
              focusable="false"
            >
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>
        </div>

        <div className="v3-modal-desk" tabIndex={0}>
          <div className="v3-pdf-sheet">
            <div className="v3-pdf-topbar">
              <span>Client Systems &amp; AI Readiness Brief</span>
              <span>
                {AUDIT_DATA.auditDate} • Ref {AUDIT_DATA.referenceId}
              </span>
            </div>

            <h2 id="sample-audit-modal-title" className="v3-pdf-title">
              Infrastructure, Speed &amp; AI Guardrail Audit
            </h2>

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
                  {VERIFIED_CHECKS.length} Passed • {AUDIT_DATA.findings.length} Recommended Fixes
                </div>
              </div>
            </div>

            <div style={{ marginBottom: "28px" }}>
              <h3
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
                I. What Is Already Working Well ({VERIFIED_CHECKS.length} Passed Checks)
              </h3>
              <p style={{ fontSize: "13px", color: "#57534E", margin: "0 0 12px 0" }}>
                Your foundational deployment passed {VERIFIED_CHECKS.length} of 15 manual engineering checks without issue:
              </p>

              <div className="v3-pdf-passed-grid">
                {VERIFIED_CHECKS.map((chk) => (
                  <div key={chk.code} style={{ display: "flex", alignItems: "baseline", gap: "8px" }}>
                    <span style={{ color: "#4D7C0F", fontWeight: 700 }}>✓</span>
                    <span style={{ color: "#292524" }}>
                      <span style={{ color: "#78716C" }}>{chk.code}.</span> {chk.name}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h3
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
              </h3>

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

        <div className="v3-modal-footer">
          <div className="v3-modal-footer-note">
            Unbranded client deliverable · Delivered in 48 hours
          </div>
          <Link href="/book" onClick={onClose} className="v3-modal-cta">
            <span>Request This Audit on a Live Client Project</span>
            <svg
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.4"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <line x1="5" y1="12" x2="19" y2="12" />
              <polyline points="12 5 19 12 12 19" />
            </svg>
          </Link>
        </div>
      </div>
    </div>
  );
}
