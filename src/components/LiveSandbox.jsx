"use client";

import Link from "next/link";

export default function LiveSandbox() {

  const demos = [
    {
      number: "01",
      title: "Veloce E-Commerce CRM & Voice AI",
      vertical: "Order Tracking, Refunds & Manager Escalation",
      tag: "Voice + CRM",
      link: "/demos/ecommerce-crm-ai",
      accent: "#34d399",
      accentSoft: "rgba(52, 211, 153, 0.12)",
      accentBorder: "rgba(52, 211, 153, 0.28)",
      features: [
        "Real-time AI Voice Agent + Chat order dispatch lookup",
        "Automated 30-day RMA refund approval & live CRM mutation",
        "Escalates urgent cases & shares Person-in-Charge phone number",
      ],
      score: "Voice AI + Live CRM",
      btnText: "Launch Voice & CRM Demo",
      preview: (
        <div className="ls-preview ls-preview-veloce">
          <div className="ls-prev-top">
            <span className="ls-prev-pill ls-pill-emerald">
              <span className="ls-dot-pulse" />
              Voice Agent Active
            </span>
            <span className="ls-prev-mono">ORD-8492</span>
          </div>
          <div className="ls-wave-row" aria-hidden="true">
            <span style={{ height: "12px" }} />
            <span style={{ height: "22px" }} />
            <span style={{ height: "30px" }} />
            <span style={{ height: "18px" }} />
            <span style={{ height: "26px" }} />
            <span style={{ height: "14px" }} />
            <span style={{ height: "20px" }} />
            <span style={{ height: "10px" }} />
          </div>
          <div className="ls-prev-cards">
            <div className="ls-mini-stat">
              <span className="ls-mini-lbl">Status</span>
              <span className="ls-mini-val" style={{ color: "#34d399" }}>
                Dispatched
              </span>
            </div>
            <div className="ls-mini-stat">
              <span className="ls-mini-lbl">Escalation</span>
              <span className="ls-mini-val">Direct Manager</span>
            </div>
          </div>
        </div>
      ),
    },
    {
      number: "02",
      title: "Apex Solar & Remodeling",
      vertical: "Dynamic Estimator + Paid Hold",
      tag: "Estimator + Stripe",
      link: "/demos/apex-estimator",
      accent: "#ff4533",
      accentSoft: "rgba(255, 69, 51, 0.12)",
      accentBorder: "rgba(255, 69, 51, 0.28)",
      features: [
        "Interactive multi-step quote calculator",
        "Mock $50 Stripe card-on-file deposit hold",
        "Live React Admin Dashboard & automated SMS logs",
      ],
      score: "Custom React App",
      btnText: "Launch Interactive Demo",
      preview: (
        <div className="ls-preview ls-preview-apex">
          <div className="ls-prev-top">
            <span className="ls-prev-pill ls-pill-red">Instant Quote</span>
            <span className="ls-prev-mono">$50 Deposit Hold</span>
          </div>
          <div className="ls-apex-meter">
            <div className="ls-apex-row">
              <span>Est. System Output</span>
              <strong>8.4 kW Array</strong>
            </div>
            <div className="ls-apex-bar">
              <div className="ls-apex-fill" style={{ width: "74%" }} />
            </div>
          </div>
          <div className="ls-prev-cards">
            <div className="ls-mini-stat">
              <span className="ls-mini-lbl">Est. Total</span>
              <span className="ls-mini-val" style={{ color: "#ff4533" }}>
                $24,800
              </span>
            </div>
            <div className="ls-mini-stat">
              <span className="ls-mini-lbl">CRM Sync</span>
              <span className="ls-mini-val">SMS + Pipeline</span>
            </div>
          </div>
        </div>
      ),
    },
    {
      number: "03",
      title: "Aura Aesthetics & Clinic",
      vertical: "Zero-Click Triage & Booking",
      tag: "Triage + GHL",
      link: "/demos/aura-aesthetics",
      accent: "#38bdf8",
      accentSoft: "rgba(56, 189, 248, 0.12)",
      accentBorder: "rgba(56, 189, 248, 0.28)",
      features: [
        "Conversational triage & qualification flow",
        "Direct calendar time-slot chips in chat",
        "Split-screen live CRM telemetry & GHL sync",
      ],
      score: "Live CRM Telemetry",
      btnText: "Launch Interactive Demo",
      preview: (
        <div className="ls-preview ls-preview-aura">
          <div className="ls-prev-top">
            <span className="ls-prev-pill ls-pill-blue">AI Triage Ready</span>
            <span className="ls-prev-mono">GHL Synced</span>
          </div>
          <div className="ls-aura-slots">
            <span className="ls-slot">10:30 AM</span>
            <span className="ls-slot active">2:00 PM</span>
            <span className="ls-slot">4:15 PM</span>
          </div>
          <div className="ls-prev-cards">
            <div className="ls-mini-stat">
              <span className="ls-mini-lbl">Treatment</span>
              <span className="ls-mini-val" style={{ color: "#38bdf8" }}>
                HydraFacial
              </span>
            </div>
            <div className="ls-mini-stat">
              <span className="ls-mini-lbl">Qualification</span>
              <span className="ls-mini-val">98% Match</span>
            </div>
          </div>
        </div>
      ),
    },
    {
      number: "04",
      title: "Hardened B2B Agency Concierge",
      vertical: "Sandboxed Lead Qualification & Scoping",
      tag: "Security + AI",
      link: "/demos/agency-concierge",
      accent: "#a78bfa",
      accentSoft: "rgba(167, 139, 250, 0.12)",
      accentBorder: "rgba(167, 139, 250, 0.28)",
      features: [
        "Strict prompt-injection & jailbreak guardrails",
        "Automated project scoping & budget qualification",
        "Zero-leakage B2B intake with instant partner routing",
      ],
      score: "Hardened Guardrails",
      btnText: "Launch Concierge Demo",
      preview: (
        <div className="ls-preview ls-preview-concierge">
          <div className="ls-prev-top">
            <span className="ls-prev-pill ls-pill-violet">Guardrails Armed</span>
            <span className="ls-prev-mono">0% Leakage</span>
          </div>
          <div className="ls-concierge-bar">
            <span>Injection Filter</span>
            <strong style={{ color: "#a78bfa" }}>Sandboxed</strong>
          </div>
          <div className="ls-prev-cards">
            <div className="ls-mini-stat">
              <span className="ls-mini-lbl">Lead Intent</span>
              <span className="ls-mini-val" style={{ color: "#a78bfa" }}>
                Qualified B2B
              </span>
            </div>
            <div className="ls-mini-stat">
              <span className="ls-mini-lbl">Routing</span>
              <span className="ls-mini-val">Partner Brief</span>
            </div>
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
          padding: 64px 0 64px;
          background: #000000;
          font-family: var(--font-main), 'Satoshi', sans-serif;
          position: relative;
          overflow: hidden;
        }
        .sandbox-section .container {
          max-width: 1220px !important;
        }

        /* Variant Switcher */
        .ls-variant-wrap {
          display: flex;
          justify-content: center;
          margin: -14px auto 30px;
        }
        .ls-variant-bar {
          display: inline-flex;
          flex-wrap: wrap;
          align-items: center;
          justify-content: center;
          gap: 4px;
          padding: 5px;
          background: rgba(255, 255, 255, 0.03);
          border: 1px solid rgba(255, 255, 255, 0.09);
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
          background: rgba(255, 69, 51, 0.14);
          border-color: rgba(255, 69, 51, 0.45);
          color: #ffffff;
          font-weight: 600;
          box-shadow: 0 2px 12px rgba(255, 69, 51, 0.16);
        }

        /* =========================================================
           BESPOKE PRODUCT UI PREVIEW WIDGETS
           ========================================================= */
        .ls-preview {
          background: #07080b;
          border: 1px solid rgba(255, 255, 255, 0.08);
          border-radius: 12px;
          padding: 14px 16px;
          display: flex;
          flex-direction: column;
          gap: 12px;
          position: relative;
          overflow: hidden;
        }
        .ls-prev-top {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 8px;
        }
        .ls-prev-pill {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          font-size: 10.5px;
          font-weight: 600;
          letter-spacing: 0.04em;
          text-transform: uppercase;
          padding: 4px 9px;
          border-radius: 999px;
        }
        .ls-pill-emerald {
          background: rgba(52, 211, 153, 0.12);
          border: 1px solid rgba(52, 211, 153, 0.28);
          color: #34d399;
        }
        .ls-pill-red {
          background: rgba(255, 69, 51, 0.12);
          border: 1px solid rgba(255, 69, 51, 0.28);
          color: #ff4533;
        }
        .ls-pill-blue {
          background: rgba(56, 189, 248, 0.12);
          border: 1px solid rgba(56, 189, 248, 0.28);
          color: #38bdf8;
        }
        .ls-pill-violet {
          background: rgba(167, 139, 250, 0.12);
          border: 1px solid rgba(167, 139, 250, 0.28);
          color: #a78bfa;
        }
        .ls-concierge-bar {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 9px 11px;
          border-radius: 8px;
          background: rgba(167, 139, 250, 0.05);
          border: 1px solid rgba(167, 139, 250, 0.14);
          font-size: 11.5px;
          color: rgba(255, 255, 255, 0.68);
        }
        .ls-dot-pulse {
          width: 6px;
          height: 6px;
          border-radius: 50%;
          background: #34d399;
          box-shadow: 0 0 8px #34d399;
        }
        .ls-prev-mono {
          font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
          font-size: 11px;
          color: rgba(255, 255, 255, 0.45);
        }
        .ls-wave-row {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 6px;
          height: 34px;
          padding: 4px 0;
          background: rgba(52, 211, 153, 0.04);
          border-radius: 8px;
          border: 1px solid rgba(52, 211, 153, 0.1);
        }
        .ls-wave-row span {
          width: 3px;
          border-radius: 999px;
          background: linear-gradient(180deg, #34d399 0%, rgba(52, 211, 153, 0.35) 100%);
        }
        .ls-apex-meter {
          background: rgba(255, 69, 51, 0.04);
          border: 1px solid rgba(255, 69, 51, 0.12);
          border-radius: 8px;
          padding: 9px 11px;
          display: flex;
          flex-direction: column;
          gap: 6px;
        }
        .ls-apex-row {
          display: flex;
          align-items: center;
          justify-content: space-between;
          font-size: 11.5px;
          color: rgba(255, 255, 255, 0.65);
        }
        .ls-apex-row strong {
          color: #ffffff;
          font-weight: 600;
        }
        .ls-apex-bar {
          height: 5px;
          border-radius: 999px;
          background: rgba(255, 255, 255, 0.08);
          overflow: hidden;
        }
        .ls-apex-fill {
          height: 100%;
          border-radius: 999px;
          background: linear-gradient(90deg, #ff4533, #ff8000);
        }
        .ls-aura-slots {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 7px;
        }
        .ls-slot {
          text-align: center;
          font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
          font-size: 11px;
          padding: 7px 4px;
          border-radius: 7px;
          background: rgba(255, 255, 255, 0.03);
          border: 1px solid rgba(255, 255, 255, 0.09);
          color: rgba(255, 255, 255, 0.65);
        }
        .ls-slot.active {
          background: rgba(56, 189, 248, 0.14);
          border-color: rgba(56, 189, 248, 0.45);
          color: #ffffff;
          font-weight: 600;
        }
        .ls-prev-cards {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 8px;
        }
        .ls-mini-stat {
          background: rgba(255, 255, 255, 0.025);
          border: 1px solid rgba(255, 255, 255, 0.06);
          border-radius: 8px;
          padding: 7px 10px;
          display: flex;
          flex-direction: column;
          gap: 2px;
        }
        .ls-mini-lbl {
          font-size: 10px;
          text-transform: uppercase;
          letter-spacing: 0.05em;
          color: rgba(255, 255, 255, 0.42);
        }
        .ls-mini-val {
          font-size: 12px;
          font-weight: 600;
          color: rgba(255, 255, 255, 0.9);
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
        }

        /* =========================================================
           VARIATION 01: PRODUCT SHOWCASE (3-Column Visual Grid)
           ========================================================= */
        .ls-grid-showcase {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 22px;
          max-width: 1080px;
          margin: 0 auto;
        }
        .ls-card-showcase {
          background: #0b0c10;
          border: 1px solid rgba(255, 255, 255, 0.09);
          border-radius: 16px;
          padding: 20px;
          display: flex;
          flex-direction: column;
          gap: 18px;
          transition: transform 0.25s ease, border-color 0.25s ease, box-shadow 0.25s ease;
        }
        .ls-card-showcase:hover {
          transform: translateY(-4px);
          border-color: rgba(255, 255, 255, 0.18);
          box-shadow: 0 22px 48px rgba(0, 0, 0, 0.65);
        }

        /* =========================================================
           VARIATION 02: GLASSMORPHIC STUDIO (Frosted + Accent Aura)
           ========================================================= */
        .ls-card-glass {
          position: relative;
          background: linear-gradient(180deg, rgba(20, 22, 29, 0.72) 0%, rgba(10, 11, 15, 0.92) 100%);
          backdrop-filter: blur(18px);
          -webkit-backdrop-filter: blur(18px);
          border: 1px solid rgba(255, 255, 255, 0.11);
          box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.14), 0 18px 42px rgba(0, 0, 0, 0.55);
          border-radius: 18px;
          padding: 20px;
          display: flex;
          flex-direction: column;
          gap: 18px;
          overflow: hidden;
          transition: transform 0.28s cubic-bezier(0.16, 1, 0.3, 1), border-color 0.28s ease, box-shadow 0.28s ease;
        }
        .ls-card-glass::before {
          content: "";
          position: absolute;
          top: -60px;
          left: 50%;
          transform: translateX(-50%);
          width: 240px;
          height: 140px;
          border-radius: 50%;
          background: var(--demo-accent-soft, rgba(255, 69, 51, 0.16));
          filter: blur(44px);
          pointer-events: none;
          opacity: 0.75;
          transition: opacity 0.3s ease;
        }
        .ls-card-glass:hover {
          transform: translateY(-4px);
          border-color: rgba(255, 255, 255, 0.22);
          box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.2), 0 26px 56px rgba(0, 0, 0, 0.7);
        }
        .ls-card-glass:hover::before {
          opacity: 1;
        }

        /* =========================================================
           VARIATION 03: ARCHITECTURAL MATRIX (Hairline 3-Col Grid)
           ========================================================= */
        .ls-grid-matrix {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 1px;
          background: rgba(255, 255, 255, 0.08);
          border: 1px solid rgba(255, 255, 255, 0.08);
          border-radius: 16px;
          overflow: hidden;
          max-width: 1180px;
          margin: 0 auto;
        }
        .ls-card-matrix {
          position: relative;
          background: #07080b;
          padding: 22px;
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
          background: linear-gradient(90deg, var(--demo-accent, #ff4533) 0%, transparent 75%);
          opacity: 0;
          transition: opacity 0.25s ease;
        }
        .ls-card-matrix:hover {
          background: #0b0c10;
        }
        .ls-card-matrix:hover::before {
          opacity: 1;
        }

        /* =========================================================
           VARIATION 04: FRAMED SHOWCASE (Corner Brackets + Stage)
           ========================================================= */
        .ls-card-framed {
          position: relative;
          background: #090a0e;
          border: 1px solid rgba(255, 255, 255, 0.08);
          border-radius: 14px;
          padding: 18px;
          display: flex;
          flex-direction: column;
          gap: 16px;
          transition: transform 0.25s ease, border-color 0.25s ease, background 0.25s ease;
        }
        .ls-card-framed:hover {
          transform: translateY(-3px);
          background: #0d0e13;
          border-color: rgba(255, 255, 255, 0.16);
        }
        .ls-frame-corner {
          position: absolute;
          width: 9px;
          height: 9px;
          pointer-events: none;
          opacity: 0;
          transition: opacity 0.25s ease;
        }
        .ls-frame-corner.tl {
          top: -1px;
          left: -1px;
          border-top: 1.5px solid var(--demo-accent, #ff4533);
          border-left: 1.5px solid var(--demo-accent, #ff4533);
          border-top-left-radius: 14px;
        }
        .ls-frame-corner.br {
          bottom: -1px;
          right: -1px;
          border-bottom: 1.5px solid var(--demo-accent, #ff4533);
          border-right: 1.5px solid var(--demo-accent, #ff4533);
          border-bottom-right-radius: 14px;
        }
        .ls-card-framed:hover .ls-frame-corner {
          opacity: 1;
        }

        /* Shared Card Copy & CTA */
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
          color: rgba(255, 255, 255, 0.52);
        }
        .ls-score-pill {
          font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
          font-size: 10.5px;
          font-weight: 700;
          padding: 4px 10px;
          border-radius: 999px;
        }
        .ls-title {
          font-size: 19px;
          font-weight: 600;
          letter-spacing: -0.02em;
          color: #ffffff;
          line-height: 1.28;
          margin: 0 0 5px 0;
        }
        .ls-sub {
          font-size: 13px;
          color: rgba(255, 255, 255, 0.5);
          margin: 0 0 14px 0;
          font-weight: 500;
        }
        .ls-features {
          list-style: none;
          padding: 0;
          margin: 0 0 18px 0;
          display: flex;
          flex-direction: column;
          gap: 9px;
        }
        .ls-feature-item {
          display: flex;
          align-items: flex-start;
          gap: 9px;
          font-size: 13px;
          color: rgba(255, 255, 255, 0.72);
          line-height: 1.45;
        }
        .ls-check {
          width: 15px;
          height: 15px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
          margin-top: 2px;
        }
        .ls-cta-btn {
          margin-top: auto;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          width: 100%;
          padding: 11px 16px;
          border-radius: 7px;
          background: rgba(255, 255, 255, 0.05);
          border: 1px solid rgba(255, 255, 255, 0.12);
          color: #ffffff;
          font-size: 13.5px;
          font-weight: 600;
          text-decoration: none;
          transition: all 0.2s ease;
        }
        .ls-cta-btn:hover {
          background: #ff4533;
          border-color: #ff4533;
          color: #ffffff;
        }

        /* Responsive Breakpoints */
        @media (max-width: 1040px) {
          .ls-grid-showcase,
          .ls-grid-matrix {
            grid-template-columns: repeat(2, 1fr);
          }
        }
        @media (max-width: 760px) {
          .ls-grid-showcase,
          .ls-grid-matrix {
            grid-template-columns: 1fr;
          }
        }
        @media (max-width: 640px) {
          .sandbox-section {
            padding: 40px 0 44px;
          }
          .ls-variant-wrap {
            margin: -6px auto 22px;
          }
          .ls-variant-btn {
            font-size: 11.5px;
            padding: 6px 10px;
          }
          .ls-card-showcase,
          .ls-card-glass,
          .ls-card-matrix,
          .ls-card-framed {
            padding: 16px;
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

        {/* Glassmorphic Studio Grid */}
        <div className="ls-grid-showcase">
          {demos.map((demo, idx) => (
            <div
              key={idx}
              className="ls-card-glass"
              style={{ "--demo-accent-soft": demo.accentSoft }}
            >
              {demo.preview}
              <div style={{ display: "flex", flexDirection: "column", flex: 1 }}>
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
                <ul className="ls-features">
                  {demo.features.map((f, i) => (
                    <li key={i} className="ls-feature-item">
                      <span
                        className="ls-check"
                        style={{ background: demo.accentSoft, color: demo.accent }}
                      >
                        <svg width="9" height="9" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
                          <polyline points="20 6 9 17 4 12" />
                        </svg>
                      </span>
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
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
