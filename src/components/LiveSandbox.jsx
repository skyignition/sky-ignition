"use client";

import { useState } from "react";
import Link from "next/link";

export default function LiveSandbox() {
  const [selectedSlot, setSelectedSlot] = useState("2:00 PM");

  const demos = [
    {
      number: "01",
      title: "Sky Commerce CRM & Voice AI",
      vertical: "Order Tracking, Refunds & Manager Escalation",
      tag: "Voice + CRM",
      link: "/demos/ecommerce-crm-ai",
      accent: "#ff4433",
      accentSoft: "rgba(255, 68, 51, 0.12)",
      accentBorder: "rgba(255, 68, 51, 0.28)",
      description:
        "Real-time AI voice and chat agent for instant order tracking, automated refunds, and seamless manager escalations.",
      score: "Voice AI + Live CRM",
      btnText: "Launch Voice & CRM Demo",
      preview: (
        <div className="ls-preview">
          <div className="ls-prev-top">
            <span className="ls-prev-pill ls-pill-red">
              <span className="ls-dot-pulse" />
              Voice Agent Active
            </span>
          </div>
          <div className="ls-stage-box ls-wave-row" aria-hidden="true">
            <span style={{ height: "12px" }} />
            <span style={{ height: "22px" }} />
            <span style={{ height: "30px" }} />
            <span style={{ height: "18px" }} />
            <span style={{ height: "26px" }} />
            <span style={{ height: "14px" }} />
            <span style={{ height: "24px" }} />
            <span style={{ height: "16px" }} />
            <span style={{ height: "20px" }} />
            <span style={{ height: "10px" }} />
          </div>
        </div>
      ),
    },
    {
      number: "02",
      title: "Solar & Remodeling",
      vertical: "Dynamic Estimator + Paid Hold",
      tag: "Estimator + Stripe",
      link: "/demos/solar-estimator",
      accent: "#f59e0b",
      accentSoft: "rgba(245, 158, 11, 0.14)",
      accentBorder: "rgba(245, 158, 11, 0.32)",
      description:
        "Interactive quote calculator with instant Stripe deposit holds and live SMS/admin tracking.",
      score: "Custom React App",
      btnText: "Launch Interactive Demo",
      preview: (
        <div className="ls-preview">
          <div className="ls-prev-top">
            <span className="ls-prev-pill ls-pill-gold">Instant Quote</span>
          </div>
          <div className="ls-stage-box ls-apex-meter">
            <div className="ls-apex-row">
              <span>Est. System Output</span>
              <strong>8.4 kW Array • $24,800</strong>
            </div>
            <div className="ls-apex-bar">
              <div className="ls-apex-fill" style={{ width: "74%" }} />
            </div>
          </div>
        </div>
      ),
    },
    {
      number: "03",
      title: "Aesthetics & Clinic",
      vertical: "AI Triage & Booking",
      tag: "Triage + GHL",
      link: "/demos/aesthetics-clinic",
      accent: "#38bdf8",
      accentSoft: "rgba(56, 189, 248, 0.12)",
      accentBorder: "rgba(56, 189, 248, 0.28)",
      description:
        "Conversational triage with in-chat calendar booking and live GoHighLevel CRM sync.",
      score: "Live CRM Sync",
      btnText: "Launch Interactive Demo",
      preview: (
        <div className="ls-preview">
          <div className="ls-prev-top">
            <span className="ls-prev-pill ls-pill-blue">AI Triage Ready</span>
          </div>
          <div className="ls-stage-box ls-aura-slots">
            {["10:30 AM", "2:00 PM", "4:15 PM"].map((slot) => (
              <button
                key={slot}
                type="button"
                onClick={() => setSelectedSlot(slot)}
                className={`ls-slot ${selectedSlot === slot ? "active" : ""}`}
                aria-pressed={selectedSlot === slot}
              >
                {slot}
              </button>
            ))}
          </div>
        </div>
      ),
    },
    {
      number: "04",
      title: "Hardened AI & Scope Architect",
      vertical: "Sandboxed Lead Qualification & Scoping",
      tag: "Security + AI",
      link: "/demos/hardened-ai",
      accent: "#a78bfa",
      accentSoft: "rgba(167, 139, 250, 0.12)",
      accentBorder: "rgba(167, 139, 250, 0.28)",
      description:
        "Prompt-guarded AI for automated project scoping, budget qualification, and instant partner routing.",
      score: "Hardened Guardrails",
      btnText: "Launch Interactive Demo",
      preview: (
        <div className="ls-preview">
          <div className="ls-prev-top">
            <span className="ls-prev-pill ls-pill-violet">Guardrails Armed</span>
          </div>
          <div className="ls-stage-box ls-guard-bar">
            <span>Injection Filter</span>
            <strong style={{ color: "#a78bfa" }}>Sandboxed</strong>
          </div>
        </div>
      ),
    },
  ];

  return (
    <section id="sandbox" className="sandbox-section">
      <style
        dangerouslySetInnerHTML={{
          __html: `
        .sandbox-section {
          padding: 64px 0 72px;
          background: #000000;
          font-family: var(--font-main), 'Satoshi', sans-serif;
          position: relative;
          overflow: hidden;
        }
        .sandbox-section .container {
          max-width: 1240px !important;
        }

        /* Variant Switcher */
        .ls-variant-wrap {
          display: flex;
          justify-content: center;
          margin: -10px auto 34px;
        }
        .ls-variant-bar {
          display: inline-flex;
          flex-wrap: wrap;
          align-items: center;
          justify-content: center;
          gap: 4px;
          padding: 5px;
          background: rgba(255, 255, 255, 0.03);
          border: 1px solid rgba(255, 255, 255, 0.08);
          border-radius: 10px;
          backdrop-filter: blur(12px);
        }
        .ls-variant-btn {
          background: transparent;
          border: 1px solid transparent;
          color: rgba(255, 255, 255, 0.56);
          font-family: var(--font-main), 'Satoshi', sans-serif;
          font-size: 12.5px;
          font-weight: 500;
          letter-spacing: -0.01em;
          padding: 7px 14px;
          border-radius: 7px;
          cursor: pointer;
          transition: all 0.2s ease;
          white-space: nowrap;
        }
        .ls-variant-btn:hover {
          color: rgba(255, 255, 255, 0.92);
          background: rgba(255, 255, 255, 0.04);
        }
        .ls-variant-btn.active {
          background: rgba(255, 68, 51, 0.14);
          border-color: rgba(255, 68, 51, 0.42);
          color: #ffffff;
          font-weight: 600;
        }

        /* =========================================================
           UNIFIED CLEAN PREVIEW MODULE (Equal Height Across All 4)
           ========================================================= */
        .ls-preview {
          background: #06070a;
          border: 1px solid rgba(255, 255, 255, 0.07);
          border-radius: 12px;
          padding: 13px 14px;
          display: flex;
          flex-direction: column;
          gap: 11px;
          position: relative;
          overflow: hidden;
        }
        .ls-prev-top {
          display: flex;
          align-items: center;
          justify-content: flex-start;
        }
        .ls-prev-pill {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          font-size: 10px;
          font-weight: 600;
          letter-spacing: 0.05em;
          text-transform: uppercase;
          padding: 4px 9px;
          border-radius: 999px;
        }
        .ls-pill-red {
          background: rgba(255, 68, 51, 0.12);
          border: 1px solid rgba(255, 68, 51, 0.26);
          color: #ff4433;
        }
        .ls-pill-gold {
          background: rgba(245, 158, 11, 0.12);
          border: 1px solid rgba(245, 158, 11, 0.28);
          color: #fbbf24;
        }
        .ls-pill-blue {
          background: rgba(56, 189, 248, 0.12);
          border: 1px solid rgba(56, 189, 248, 0.26);
          color: #38bdf8;
        }
        .ls-pill-violet {
          background: rgba(167, 139, 250, 0.12);
          border: 1px solid rgba(167, 139, 250, 0.26);
          color: #a78bfa;
        }
        .ls-dot-pulse {
          width: 6px;
          height: 6px;
          border-radius: 50%;
          background: #ff4433;
          box-shadow: 0 0 8px #ff4433;
        }
        .ls-stage-box {
          height: 44px;
          box-sizing: border-box;
        }
        .ls-wave-row {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 6px;
          padding: 6px 12px;
          background: rgba(255, 68, 51, 0.04);
          border-radius: 8px;
          border: 1px solid rgba(255, 68, 51, 0.12);
        }
        .ls-wave-row span {
          width: 3px;
          border-radius: 999px;
          background: linear-gradient(180deg, #ff4433 0%, rgba(255, 68, 51, 0.32) 100%);
        }
        .ls-apex-meter {
          background: rgba(245, 158, 11, 0.05);
          border: 1px solid rgba(245, 158, 11, 0.16);
          border-radius: 8px;
          padding: 8px 11px;
          display: flex;
          flex-direction: column;
          justify-content: center;
          gap: 6px;
        }
        .ls-apex-row {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 6px;
          font-size: 11px;
          color: rgba(255, 255, 255, 0.62);
        }
        .ls-apex-row strong {
          color: #ffffff;
          font-weight: 600;
          white-space: nowrap;
        }
        .ls-apex-bar {
          height: 4px;
          border-radius: 999px;
          background: rgba(255, 255, 255, 0.08);
          overflow: hidden;
        }
        .ls-apex-fill {
          height: 100%;
          border-radius: 999px;
          background: linear-gradient(90deg, #f59e0b, #fde047);
        }
        .ls-aura-slots {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 7px;
          align-items: center;
        }
        .ls-slot {
          height: 100%;
          display: flex;
          align-items: center;
          justify-content: center;
          font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
          font-size: 11px;
          border-radius: 8px;
          background: rgba(255, 255, 255, 0.03);
          border: 1px solid rgba(255, 255, 255, 0.08);
          color: rgba(255, 255, 255, 0.65);
          cursor: pointer;
          transition: all 0.18s ease;
        }
        .ls-slot:hover {
          background: rgba(56, 189, 248, 0.08);
          border-color: rgba(56, 189, 248, 0.28);
          color: #ffffff;
        }
        .ls-slot.active {
          background: rgba(56, 189, 248, 0.14);
          border-color: rgba(56, 189, 248, 0.42);
          color: #ffffff;
          font-weight: 600;
        }
        .ls-guard-bar {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 0 12px;
          border-radius: 8px;
          background: rgba(167, 139, 250, 0.05);
          border: 1px solid rgba(167, 139, 250, 0.15);
          font-size: 11.5px;
          color: rgba(255, 255, 255, 0.68);
        }

        /* =========================================================
           SHARED TYPOGRAPHY & BUTTONS
           ========================================================= */
        .ls-body {
          display: flex;
          flex-direction: column;
          flex: 1;
        }
        .ls-meta-row {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 10px;
          margin-bottom: 10px;
        }
        .ls-tag {
          font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
          font-size: 11px;
          font-weight: 600;
          letter-spacing: 0.05em;
          text-transform: uppercase;
          color: rgba(255, 255, 255, 0.48);
        }
        .ls-score-pill {
          font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
          font-size: 10px;
          font-weight: 600;
          padding: 3px 9px;
          border-radius: 999px;
          white-space: nowrap;
        }
        .ls-title {
          font-size: 19px;
          font-weight: 600;
          letter-spacing: -0.02em;
          color: #ffffff;
          line-height: 1.28;
          margin: 0 0 4px 0;
        }
        .ls-sub {
          font-size: 12.5px;
          color: rgba(255, 255, 255, 0.46);
          margin: 0 0 12px 0;
          font-weight: 500;
        }
        .ls-description {
          font-size: 13.5px;
          color: rgba(255, 255, 255, 0.72);
          line-height: 1.58;
          margin: 0 0 20px 0;
        }
        .ls-cta-btn {
          margin-top: auto;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          width: 100%;
          padding: 11px 16px;
          border-radius: 8px;
          background: rgba(255, 255, 255, 0.04);
          border: 1px solid rgba(255, 255, 255, 0.1);
          color: #ffffff;
          font-size: 13px;
          font-weight: 600;
          text-decoration: none;
          transition: all 0.2s ease;
        }
        .ls-cta-btn:hover {
          background: var(--demo-accent-soft, rgba(255, 255, 255, 0.08));
          border-color: var(--demo-accent-border, rgba(255, 255, 255, 0.2));
          color: #ffffff;
          backdrop-filter: blur(12px);
          -webkit-backdrop-filter: blur(12px);
        }

        /* =========================================================
           VARIATION 01: CLEAN BENTO (2x2 Minimal Matte Studio)
           ========================================================= */
        .ls-grid-bento {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 20px;
          max-width: 1060px;
          margin: 0 auto;
        }
        .ls-card-bento {
          background: #0a0b0e;
          border: 1px solid rgba(255, 255, 255, 0.08);
          border-radius: 16px;
          padding: 22px;
          display: flex;
          flex-direction: column;
          gap: 18px;
          transition: border-color 0.22s ease, transform 0.22s ease, background 0.22s ease;
        }
        .ls-card-bento:hover {
          background: #0d0e12;
          border-color: rgba(255, 255, 255, 0.18);
          transform: translateY(-3px);
        }

        /* =========================================================
           VARIATION 02: 4-COLUMN STRIP (All 4 Side-by-Side)
           ========================================================= */
        .ls-grid-columns {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 16px;
          max-width: 1220px;
          margin: 0 auto;
        }
        .ls-card-columns {
          background: #090a0d;
          border: 1px solid rgba(255, 255, 255, 0.08);
          border-top: 2px solid var(--demo-accent, #ff4433);
          border-radius: 14px;
          padding: 18px 16px;
          display: flex;
          flex-direction: column;
          gap: 16px;
          transition: transform 0.22s ease, border-color 0.22s ease, background 0.22s ease;
        }
        .ls-card-columns:hover {
          background: #0d0f14;
          transform: translateY(-4px);
        }
        .ls-card-columns .ls-title {
          font-size: 16.5px;
        }
        .ls-card-columns .ls-sub {
          font-size: 12px;
          margin-bottom: 10px;
        }
        .ls-card-columns .ls-description {
          font-size: 12.5px;
          line-height: 1.52;
          margin-bottom: 16px;
        }
        .ls-card-columns .ls-meta-row {
          flex-wrap: wrap;
          gap: 6px;
        }
        .ls-card-columns .ls-apex-row strong {
          font-size: 10.5px;
        }

        /* =========================================================
           VARIATION 03: HAIRLINE MATRIX (Seamless Architectural Frame)
           ========================================================= */
        .ls-grid-matrix {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 1px;
          background: rgba(255, 255, 255, 0.09);
          border: 1px solid rgba(255, 255, 255, 0.09);
          border-radius: 18px;
          overflow: hidden;
          max-width: 1060px;
          margin: 0 auto;
        }
        .ls-card-matrix {
          position: relative;
          background: #060709;
          padding: 28px 26px;
          display: flex;
          flex-direction: column;
          gap: 18px;
          transition: background 0.25s ease;
        }
        .ls-card-matrix::before {
          content: "";
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          height: 2px;
          background: linear-gradient(90deg, var(--demo-accent, #ff4433) 0%, transparent 75%);
          opacity: 0;
          transition: opacity 0.25s ease;
        }
        .ls-card-matrix:hover {
          background: #0a0b0f;
        }
        .ls-card-matrix:hover::before {
          opacity: 1;
        }
        .ls-matrix-link {
          margin-top: auto;
          display: inline-flex;
          align-items: center;
          justify-content: space-between;
          padding-top: 14px;
          border-top: 1px solid rgba(255, 255, 255, 0.07);
          color: #ffffff;
          font-size: 13px;
          font-weight: 600;
          text-decoration: none;
          transition: color 0.2s ease;
        }
        .ls-matrix-link:hover {
          color: var(--demo-accent, #ff4433);
        }

        /* =========================================================
           VARIATION 04: GLASS SPOTLIGHT (Frosted + Subtle Aura)
           ========================================================= */
        .ls-grid-glass {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 22px;
          max-width: 1060px;
          margin: 0 auto;
        }
        .ls-card-glass {
          position: relative;
          background: linear-gradient(180deg, rgba(20, 22, 29, 0.72) 0%, rgba(9, 10, 14, 0.94) 100%);
          backdrop-filter: blur(18px);
          -webkit-backdrop-filter: blur(18px);
          border: 1px solid rgba(255, 255, 255, 0.1);
          box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.12), 0 18px 42px rgba(0, 0, 0, 0.55);
          border-radius: 18px;
          padding: 22px;
          display: flex;
          flex-direction: column;
          gap: 18px;
          overflow: hidden;
          transition: transform 0.28s cubic-bezier(0.16, 1, 0.3, 1), border-color 0.28s ease;
        }
        .ls-card-glass::before {
          content: "";
          position: absolute;
          top: -64px;
          left: 50%;
          transform: translateX(-50%);
          width: 240px;
          height: 140px;
          border-radius: 50%;
          background: var(--demo-accent-soft, rgba(255, 68, 51, 0.14));
          filter: blur(44px);
          pointer-events: none;
          opacity: 0.75;
          transition: opacity 0.3s ease;
        }
        .ls-card-glass:hover {
          transform: translateY(-2px);
          border-color: rgba(255, 255, 255, 0.16);
          box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.18), 0 22px 48px rgba(0, 0, 0, 0.62);
        }
        .ls-card-glass:hover::before {
          opacity: 0.92;
        }

        /* Responsive Breakpoints */
        @media (max-width: 1120px) {
          .ls-grid-columns {
            grid-template-columns: repeat(2, 1fr);
          }
        }
        @media (max-width: 760px) {
          .ls-grid-bento,
          .ls-grid-columns,
          .ls-grid-matrix,
          .ls-grid-glass {
            grid-template-columns: 1fr;
          }
        }
        @media (max-width: 640px) {
          .sandbox-section {
            padding: 40px 0 48px;
          }
          .ls-variant-wrap {
            margin: -4px auto 22px;
          }
          .ls-variant-btn {
            font-size: 11.5px;
            padding: 6px 10px;
          }
          .ls-card-bento,
          .ls-card-columns,
          .ls-card-matrix,
          .ls-card-glass {
            padding: 18px;
            gap: 14px;
          }
          .ls-title {
            font-size: 17.5px;
          }
        }
      `,
        }}
      />

      <div className="container">
        <div className="section-header">
          <span className="badge">INTERACTIVE AI DEMOS</span>
          <h2>
            Don&apos;t Just Take Our Word For It -{" "}
            <span className="serif">Test Our Builds.</span>
          </h2>
          <p className="subtext">
            We engineer conversion engines, not static templates. Launch our live interactive demos below to experience the exact UX and AI automation we can build for your clients.
          </p>
        </div>

        {/* 4-Card Glass Spotlight Grid */}
        <div className="ls-grid-glass">
          {demos.map((demo, idx) => (
            <div
              key={idx}
              className="ls-card-glass"
              style={{
                "--demo-accent": demo.accent,
                "--demo-accent-soft": demo.accentSoft,
                "--demo-accent-border": demo.accentBorder,
              }}
            >
              {demo.preview}
              <div className="ls-body">
                <div className="ls-meta-row">
                  <span className="ls-tag">
                    {demo.number} • {demo.tag}
                  </span>
                  <span
                    className="ls-score-pill"
                    style={{
                      color: demo.accent,
                      background: demo.accentSoft,
                      border: `1px solid ${demo.accentBorder}`,
                    }}
                  >
                    {demo.score}
                  </span>
                </div>
                <h3 className="ls-title">{demo.title}</h3>
                <p className="ls-sub">{demo.vertical}</p>
                <p className="ls-description">{demo.description}</p>
                <Link href={demo.link} className="ls-cta-btn">
                  <span>{demo.btnText}</span>
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4">
                    <line x1="5" y1="12" x2="19" y2="12" />
                    <polyline points="12 5 19 12 12 19" />
                  </svg>
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
