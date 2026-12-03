"use client";

import { useState } from "react";
import Link from "next/link";

export default function LiveSandbox() {
  const [voiceActive, setVoiceActive] = useState(true);
  const [solarKw, setSolarKw] = useState(8.4);
  const [selectedSlot, setSelectedSlot] = useState("2:00 PM");
  const [guardrailPhase, setGuardrailPhase] = useState("sandboxed"); // "sandboxed" | "inspecting" | "blocked"

  const solarPrice = Math.round((solarKw * 2952.38) / 100) * 100;
  const solarPct = ((solarKw - 4.0) / (16.0 - 4.0)) * 100;

  const runGuardrailTest = () => {
    if (guardrailPhase !== "sandboxed") return;
    setGuardrailPhase("inspecting");
    setTimeout(() => {
      setGuardrailPhase("blocked");
      setTimeout(() => {
        setGuardrailPhase("sandboxed");
      }, 1800);
    }, 650);
  };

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
          max-width: 1180px !important;
        }

        /* 12-Column Asymmetric Dark Bento Grid */
        .ls-bento-grid {
          display: grid;
          grid-template-columns: repeat(12, minmax(0, 1fr));
          gap: 20px;
          max-width: 1140px;
          margin: 0 auto;
        }
        .ls-bento-card {
          grid-column: span 12;
          position: relative;
          background: linear-gradient(180deg, rgba(18, 20, 27, 0.78) 0%, rgba(9, 10, 14, 0.95) 100%);
          backdrop-filter: blur(18px);
          -webkit-backdrop-filter: blur(18px);
          border: 1px solid rgba(255, 255, 255, 0.09);
          box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.1), 0 18px 42px rgba(0, 0, 0, 0.55);
          border-radius: 20px;
          padding: 20px;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          gap: 20px;
          overflow: hidden;
          transition: transform 0.25s cubic-bezier(0.22, 1, 0.36, 1),
                      border-color 0.25s ease,
                      box-shadow 0.25s ease;
        }
        .ls-bento-card::before {
          content: "";
          position: absolute;
          top: -64px;
          left: 50%;
          transform: translateX(-50%);
          width: 260px;
          height: 140px;
          border-radius: 50%;
          background: var(--accent-soft);
          filter: blur(48px);
          pointer-events: none;
          opacity: 0.7;
          transition: opacity 0.28s ease;
        }
        .ls-bento-card:hover {
          transform: translateY(-2px);
          border-color: rgba(255, 255, 255, 0.16);
          box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.16), 0 22px 48px rgba(0, 0, 0, 0.65);
        }
        .ls-bento-card:hover::before {
          opacity: 0.95;
        }
        @media (min-width: 880px) {
          .ls-span-7 {
            grid-column: span 7;
          }
          .ls-span-5 {
            grid-column: span 5;
          }
        }

        /* Domain Semantic Tokens */
        .ls-theme-voice {
          --accent: #ff4433;
          --accent-soft: rgba(255, 68, 51, 0.14);
          --accent-wash: rgba(255, 68, 51, 0.05);
          --accent-border: rgba(255, 68, 51, 0.24);
        }
        .ls-theme-solar {
          --accent: #f59e0b;
          --accent-soft: rgba(245, 158, 11, 0.14);
          --accent-wash: rgba(245, 158, 11, 0.05);
          --accent-border: rgba(245, 158, 11, 0.24);
        }
        .ls-theme-clinic {
          --accent: #38bdf8;
          --accent-soft: rgba(56, 189, 248, 0.14);
          --accent-wash: rgba(56, 189, 248, 0.05);
          --accent-border: rgba(56, 189, 248, 0.24);
        }
        .ls-theme-security {
          --accent: #a78bfa;
          --accent-soft: rgba(167, 139, 250, 0.14);
          --accent-wash: rgba(167, 139, 250, 0.05);
          --accent-border: rgba(167, 139, 250, 0.24);
        }

        /* Preview Tray */
        .ls-tray {
          position: relative;
          z-index: 1;
          background: var(--accent-wash);
          border: 1px solid var(--accent-border);
          border-radius: 14px;
          padding: 14px 16px;
          display: flex;
          flex-direction: column;
          justify-content: center;
        }
        .ls-tray-top {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 10px;
        }
        .ls-status-badge {
          display: inline-flex;
          align-items: center;
          gap: 7px;
          font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
          font-size: 10.5px;
          font-weight: 600;
          letter-spacing: 0.05em;
          text-transform: uppercase;
          color: var(--accent);
          background: rgba(8, 9, 13, 0.85);
          border: 1px solid var(--accent-border);
          padding: 4px 10px;
          border-radius: 999px;
        }
        .ls-status-dot {
          width: 6px;
          height: 6px;
          border-radius: 50%;
          background: var(--accent);
          box-shadow: 0 0 8px var(--accent);
        }
        .ls-status-dot.pulsing {
          animation: lsPulseDot 1.8s ease-in-out infinite;
        }
        @keyframes lsPulseDot {
          0%, 100% { opacity: 1; transform: scale(1); }
          50% { opacity: 0.35; transform: scale(0.8); }
        }
        .ls-tray-hint {
          font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
          font-size: 10.5px;
          color: rgba(255, 255, 255, 0.45);
        }

        /* Widget 01: Interactive Voice Waveform */
        .ls-voice-stage {
          background: #07080b;
          border: 1px solid rgba(255, 255, 255, 0.07);
          border-radius: 10px;
          height: 52px;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 5px;
          cursor: pointer;
          transition: border-color 0.2s ease;
          user-select: none;
        }
        .ls-voice-stage:hover {
          border-color: var(--accent-border);
        }
        .ls-wave-bar {
          width: 3px;
          height: var(--h, 14px);
          border-radius: 99px;
          background: var(--accent);
          opacity: 0.35;
          transition: opacity 0.2s ease;
        }
        .ls-voice-stage.is-active .ls-wave-bar {
          opacity: 0.95;
          animation: lsWaveBounce 1.1s ease-in-out infinite;
          animation-delay: var(--d, 0s);
        }
        @keyframes lsWaveBounce {
          0%, 100% { transform: scaleY(0.55); }
          50% { transform: scaleY(1.25); }
        }

        /* Widget 02: Interactive Solar Slider */
        .ls-solar-panel {
          background: #07080b;
          border: 1px solid rgba(255, 255, 255, 0.07);
          border-radius: 10px;
          padding: 11px 13px;
          display: flex;
          flex-direction: column;
          gap: 9px;
        }
        .ls-solar-readout {
          display: flex;
          align-items: baseline;
          justify-content: space-between;
          gap: 8px;
          font-size: 11.5px;
        }
        .ls-solar-lbl {
          color: rgba(255, 255, 255, 0.55);
        }
        .ls-solar-val {
          font-family: var(--font-main), 'Satoshi', sans-serif;
          font-weight: 600;
          color: #ffffff;
          font-size: 11.5px;
        }
        .ls-solar-slider {
          -webkit-appearance: none;
          appearance: none;
          width: 100%;
          height: 5px;
          border-radius: 999px;
          outline: none;
          cursor: pointer;
        }
        .ls-solar-slider::-webkit-slider-thumb {
          -webkit-appearance: none;
          appearance: none;
          width: 14px;
          height: 14px;
          border-radius: 50%;
          background: #0b0c10;
          border: 2px solid var(--accent);
          box-shadow: 0 0 8px rgba(245, 158, 11, 0.45);
          transition: transform 0.15s ease;
        }
        .ls-solar-slider::-webkit-slider-thumb:hover {
          transform: scale(1.14);
        }

        /* Widget 03: Selectable Clinic Slots */
        .ls-slot-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 8px;
        }
        .ls-slot-btn {
          font-family: var(--font-main), 'Satoshi', sans-serif;
          font-size: 11px;
          font-weight: 500;
          padding: 12px 4px;
          border-radius: 10px;
          border: 1px solid rgba(255, 255, 255, 0.08);
          background: #07080b;
          color: rgba(255, 255, 255, 0.65);
          cursor: pointer;
          transition: all 0.18s ease;
        }
        .ls-slot-btn:hover {
          border-color: var(--accent-border);
          color: #ffffff;
        }
        .ls-slot-btn.is-selected {
          background: rgba(56, 189, 248, 0.16);
          border-color: rgba(56, 189, 248, 0.5);
          color: #ffffff;
          font-weight: 600;
        }

        /* Widget 04: Interactive Guardrail Bar */
        .ls-guard-bar {
          background: #07080b;
          border: 1px solid rgba(255, 255, 255, 0.07);
          border-radius: 10px;
          padding: 13px 15px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 12px;
          cursor: pointer;
          transition: border-color 0.2s ease;
          user-select: none;
        }
        .ls-guard-bar:hover {
          border-color: var(--accent-border);
        }
        .ls-guard-left {
          display: flex;
          align-items: center;
          gap: 9px;
          font-size: 12.5px;
          font-weight: 500;
          color: rgba(255, 255, 255, 0.85);
        }
        .ls-guard-state {
          font-family: var(--font-main), 'Satoshi', sans-serif;
          font-size: 11px;
          font-weight: 600;
          color: var(--accent);
          background: var(--accent-soft);
          border: 1px solid var(--accent-border);
          padding: 3px 10px;
          border-radius: 6px;
        }

        /* Card Body & Footer */
        .ls-card-body {
          position: relative;
          z-index: 1;
          display: flex;
          flex-direction: column;
          gap: 8px;
          padding: 0 4px;
          flex: 1;
        }
        .ls-title {
          font-size: 20px;
          font-weight: 600;
          letter-spacing: -0.02em;
          color: #ffffff;
          line-height: 1.25;
          margin: 0;
        }
        .ls-sub {
          font-size: 13px;
          font-weight: 500;
          color: rgba(255, 255, 255, 0.48);
          margin: 0 0 4px 0;
        }
        .ls-description {
          font-size: 14px;
          line-height: 1.56;
          color: rgba(255, 255, 255, 0.72);
          margin: 0;
          max-width: 54ch;
        }
        .ls-card-footer {
          position: relative;
          z-index: 1;
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 14px 4px 2px;
          border-top: 1px solid rgba(255, 255, 255, 0.08);
          text-decoration: none;
          color: #ffffff;
          transition: color 0.2s ease;
        }
        .ls-cta-text {
          font-size: 14px;
          font-weight: 600;
          letter-spacing: -0.01em;
          color: #ffffff;
        }
        .ls-cta-circle {
          width: 38px;
          height: 38px;
          border-radius: 50%;
          border: 1px solid rgba(255, 255, 255, 0.14);
          background: rgba(255, 255, 255, 0.04);
          color: #ffffff;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          transition: background-color 0.22s ease,
                      border-color 0.22s ease,
                      transform 0.22s cubic-bezier(0.22, 1, 0.36, 1);
        }
        .ls-bento-card:hover .ls-cta-circle,
        .ls-card-footer:hover .ls-cta-circle {
          background: var(--accent-soft);
          border-color: var(--accent-border);
          transform: translateX(2px);
        }

        @media (max-width: 640px) {
          .sandbox-section {
            padding: 40px 0 48px;
          }
          .ls-bento-card {
            padding: 16px;
            gap: 16px;
          }
          .ls-title {
            font-size: 18px;
          }
        }
      `,
        }}
      />

      <div className="container">
        <div className="section-header">
          <span className="badge">INTERACTIVE AI DEMOS</span>
          <h2>
            <span className="serif">Test Our Builds.</span>
          </h2>
          <p className="subtext">
            Click through our live demos to see the web apps and AI workflows we build for your clients.
          </p>
        </div>

        {/* 12-Column Asymmetric Dark Bento Grid */}
        <div className="ls-bento-grid">
          {/* Card 01: Sky Commerce CRM & Voice AI (7 cols) */}
          <article className="ls-bento-card ls-span-7 ls-theme-voice">
            <div className="ls-tray">
              <div
                className={`ls-voice-stage ${voiceActive ? "is-active" : ""}`}
                role="button"
                tabIndex={0}
                aria-label="Toggle live voice waveform"
                onClick={() => setVoiceActive((v) => !v)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    setVoiceActive((v) => !v);
                  }
                }}
              >
                <span className="ls-wave-bar" style={{ "--h": "10px", "--d": "0.00s" }} />
                <span className="ls-wave-bar" style={{ "--h": "18px", "--d": "0.12s" }} />
                <span className="ls-wave-bar" style={{ "--h": "28px", "--d": "0.24s" }} />
                <span className="ls-wave-bar" style={{ "--h": "16px", "--d": "0.08s" }} />
                <span className="ls-wave-bar" style={{ "--h": "32px", "--d": "0.30s" }} />
                <span className="ls-wave-bar" style={{ "--h": "22px", "--d": "0.18s" }} />
                <span className="ls-wave-bar" style={{ "--h": "34px", "--d": "0.05s" }} />
                <span className="ls-wave-bar" style={{ "--h": "20px", "--d": "0.28s" }} />
                <span className="ls-wave-bar" style={{ "--h": "26px", "--d": "0.14s" }} />
                <span className="ls-wave-bar" style={{ "--h": "14px", "--d": "0.22s" }} />
                <span className="ls-wave-bar" style={{ "--h": "10px", "--d": "0.10s" }} />
              </div>
            </div>

            <div className="ls-card-body">
              <h3 className="ls-title">Sky Commerce CRM &amp; Voice AI</h3>
              <p className="ls-sub">E-Commerce Support Agent</p>
              <p className="ls-description">
                Live voice and chat agent that tracks orders, processes refunds, and hands off complex issues to a manager.
              </p>
            </div>

            <Link href="/demos/ecommerce-crm-ai" className="ls-card-footer">
              <span className="ls-cta-text">Try Voice Demo</span>
              <span className="ls-cta-circle" aria-hidden="true">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M5 12h14" />
                  <path d="m12 5 7 7-7 7" />
                </svg>
              </span>
            </Link>
          </article>

          {/* Card 02: Solar & Remodeling (5 cols) */}
          <article className="ls-bento-card ls-span-5 ls-theme-solar">
            <div className="ls-tray">
              <div className="ls-solar-panel">
                <div className="ls-solar-readout">
                  <span className="ls-solar-lbl">Est. System Output</span>
                  <span className="ls-solar-val">
                    {solarKw.toFixed(1)} kW Array · ${solarPrice.toLocaleString()}
                  </span>
                </div>
                <input
                  type="range"
                  className="ls-solar-slider"
                  min="4.0"
                  max="16.0"
                  step="0.2"
                  value={solarKw}
                  onChange={(e) => setSolarKw(parseFloat(e.target.value))}
                  aria-label="Estimated solar array output in kilowatts"
                  style={{
                    background: `linear-gradient(to right, var(--accent) 0%, var(--accent) ${solarPct}%, rgba(255,255,255,0.12) ${solarPct}%, rgba(255,255,255,0.12) 100%)`,
                  }}
                />
              </div>
            </div>

            <div className="ls-card-body">
              <h3 className="ls-title">Solar &amp; Remodeling</h3>
              <p className="ls-sub">Dynamic Estimator + Paid Hold</p>
              <p className="ls-description">
                Multi-step quote calculator with Stripe deposit holds, automated SMS updates, and an admin dashboard.
              </p>
            </div>

            <Link href="/demos/solar-estimator" className="ls-card-footer">
              <span className="ls-cta-text">Try Quote Demo</span>
              <span className="ls-cta-circle" aria-hidden="true">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M5 12h14" />
                  <path d="m12 5 7 7-7 7" />
                </svg>
              </span>
            </Link>
          </article>

          {/* Card 03: Aesthetics & Clinic (5 cols) */}
          <article className="ls-bento-card ls-span-5 ls-theme-clinic">
            <div className="ls-tray">
              <div className="ls-slot-grid" role="group" aria-label="Available appointment slots">
                {["10:30 AM", "2:00 PM", "4:15 PM"].map((slot) => (
                  <button
                    key={slot}
                    type="button"
                    onClick={() => setSelectedSlot(slot)}
                    className={`ls-slot-btn ${selectedSlot === slot ? "is-selected" : ""}`}
                    aria-pressed={selectedSlot === slot}
                  >
                    {slot}
                  </button>
                ))}
              </div>
            </div>

            <div className="ls-card-body">
              <h3 className="ls-title">Aesthetics &amp; Clinic</h3>
              <p className="ls-sub">Patient Intake &amp; Booking</p>
              <p className="ls-description">
                In-chat patient screening, direct calendar booking, and live GoHighLevel CRM sync.
              </p>
            </div>

            <Link href="/demos/aesthetics-clinic" className="ls-card-footer">
              <span className="ls-cta-text">Try Booking Demo</span>
              <span className="ls-cta-circle" aria-hidden="true">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M5 12h14" />
                  <path d="m12 5 7 7-7 7" />
                </svg>
              </span>
            </Link>
          </article>

          {/* Card 04: Secure AI Scope Assistant (7 cols) */}
          <article className="ls-bento-card ls-span-7 ls-theme-security">
            <div className="ls-tray">
              <div
                className="ls-guard-bar"
                role="button"
                tabIndex={0}
                aria-label="Run prompt injection test"
                onClick={runGuardrailTest}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    runGuardrailTest();
                  }
                }}
              >
                <div className="ls-guard-left">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--accent)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                    <path d="m9 12 2 2 4-4" />
                  </svg>
                  <span>
                    {guardrailPhase === "inspecting"
                      ? "Testing prompt payload..."
                      : "Injection Filter"}
                  </span>
                </div>
                <span className="ls-guard-state">
                  {guardrailPhase === "inspecting"
                    ? "Inspecting"
                    : guardrailPhase === "blocked"
                    ? "Blocked · 0 Leaks"
                    : "Sandboxed"}
                </span>
              </div>
            </div>

            <div className="ls-card-body">
              <h3 className="ls-title">Secure AI Scope Assistant</h3>
              <p className="ls-sub">Sandboxed Intake &amp; Security</p>
              <p className="ls-description">
                Blocks prompt injections while scoping projects, qualifying budgets, and routing leads to your team.
              </p>
            </div>

            <Link href="/demos/hardened-ai" className="ls-card-footer">
              <span className="ls-cta-text">Try Security Demo</span>
              <span className="ls-cta-circle" aria-hidden="true">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M5 12h14" />
                  <path d="m12 5 7 7-7 7" />
                </svg>
              </span>
            </Link>
          </article>
        </div>
      </div>
    </section>
  );
}
