"use client";

export default function LiveSandbox() {
  const demos = [
    {
      title: "Apex Roofing & Exteriors",
      vertical: "Home Services Build",
      tag: "Live Demo 01",
      link: "https://roofing-demo.skyignitionlabs.com",
      accent: "#ff4533",
      gradient:
        "radial-gradient(380px 240px at 0% 0%, rgba(255, 69, 51, 0.16) 0%, rgba(20, 20, 24, 0.4) 60%, transparent 100%), #0c0c0e",
      features: [
        "Instant interactive quote calculator",
        "Automated missed-call text-back trigger",
        "98/100 verified mobile speed score",
      ],
      score: "98/100 Speed",
      btnText: "Launch Live Demo",
    },
    {
      title: "Aura Medspa & Aesthetics",
      vertical: "Clinic Booking Build",
      tag: "Live Demo 02",
      link: "https://medspa-demo.skyignitionlabs.com",
      accent: "#38bdf8",
      gradient:
        "radial-gradient(380px 240px at 0% 0%, rgba(56, 189, 248, 0.15) 0%, rgba(20, 20, 24, 0.4) 60%, transparent 100%), #0c0c0e",
      features: [
        "AI treatment recommender chat agent",
        "Direct 2-way calendar booking sync",
        "Automated SMS & email reminder workflows",
      ],
      score: "Live 2-Way Sync",
      btnText: "Launch Live Demo",
    },
  ];

  return (
    <section id="sandbox" className="sandbox-section">
      <style
        dangerouslySetInnerHTML={{
          __html: `
        .sandbox-section {
          padding: 72px 0 64px;
          background: #000000;
          font-family: var(--font-main), 'Satoshi', sans-serif;
          position: relative;
        }
        .sandbox-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 22px;
          max-width: 1240px;
          margin: 0 auto;
        }
        @media (max-width: 1060px) {
          .sandbox-grid {
            grid-template-columns: 1fr;
            max-width: 680px;
          }
        }
        .sandbox-card {
          position: relative;
          background: #0c0c0e;
          border: 1px solid rgba(255, 255, 255, 0.08);
          border-radius: 22px;
          padding: 32px 28px;
          display: flex;
          flex-direction: column;
          box-shadow: 0 14px 32px rgba(0, 0, 0, 0.45);
          overflow: hidden;
          transition: transform 0.25s ease, border-color 0.25s ease, box-shadow 0.25s ease;
        }
        .sandbox-card:hover {
          transform: translateY(-4px);
          border-color: rgba(255, 255, 255, 0.18);
          box-shadow: 0 20px 45px rgba(0, 0, 0, 0.65);
        }
        .sandbox-top-row {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-bottom: 20px;
        }
        .sandbox-tag {
          font-family: monospace;
          font-size: 11px;
          font-weight: 700;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          color: rgba(255, 255, 255, 0.5);
          background: rgba(255, 255, 255, 0.04);
          border: 1px solid rgba(255, 255, 255, 0.08);
          padding: 4px 10px;
          border-radius: 999px;
        }
        .sandbox-badge-stat {
          font-family: monospace;
          font-size: 11px;
          font-weight: 700;
          color: #ff4533;
          background: rgba(255, 69, 51, 0.1);
          border: 1px solid rgba(255, 69, 51, 0.25);
          padding: 4px 10px;
          border-radius: 999px;
        }
        .sandbox-card-title {
          font-size: 20px;
          font-weight: 600;
          letter-spacing: -0.02em;
          color: #ffffff;
          line-height: 1.25;
          margin: 0 0 4px 0;
        }
        .sandbox-card-sub {
          font-size: 13px;
          color: rgba(255, 255, 255, 0.5);
          margin-bottom: 22px;
          font-weight: 500;
        }
        .sandbox-features-list {
          list-style: none;
          padding: 0;
          margin: 0 0 26px 0;
          display: flex;
          flex-direction: column;
          gap: 12px;
        }
        .sandbox-feature-item {
          display: flex;
          align-items: flex-start;
          gap: 10px;
          font-size: 14px;
          line-height: 1.5;
          color: rgba(255, 255, 255, 0.72);
        }
        .sandbox-dot {
          width: 6px;
          height: 6px;
          border-radius: 50%;
          margin-top: 7px;
          flex-shrink: 0;
        }
        .sandbox-btn-action {
          margin-top: auto;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          padding: 12px 20px;
          border-radius: 12px;
          background: rgba(255, 255, 255, 0.05);
          border: 1px solid rgba(255, 255, 255, 0.12);
          color: #ffffff;
          font-size: 13.5px;
          font-weight: 600;
          text-decoration: none;
          transition: all 0.2s ease;
        }
        .sandbox-btn-action:hover {
          background: #ff4533;
          border-color: #ff4533;
          box-shadow: 0 6px 20px rgba(255, 69, 51, 0.35);
          color: #ffffff;
        }

        /* Demo 3: Live AI Agent Callout Card */
        .sandbox-callout-card {
          background:
            radial-gradient(380px 240px at 100% 0%, rgba(255, 69, 51, 0.2) 0%, rgba(20, 20, 24, 0.4) 60%, transparent 100%),
            #0c0c0e;
          border: 1px solid rgba(255, 69, 51, 0.32);
          box-shadow: 0 16px 40px rgba(255, 69, 51, 0.12), 0 14px 32px rgba(0, 0, 0, 0.5);
        }
        .sandbox-pulse-indicator {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          font-family: monospace;
          font-size: 11px;
          font-weight: 700;
          color: #22c55e;
          background: rgba(34, 197, 94, 0.1);
          border: 1px solid rgba(34, 197, 94, 0.3);
          padding: 4px 10px;
          border-radius: 999px;
        }
        .pulse-circle {
          width: 7px;
          height: 7px;
          border-radius: 50%;
          background: #22c55e;
          animation: statusPing 2s cubic-bezier(0, 0, 0.2, 1) infinite;
        }
        @keyframes statusPing {
          0%, 100% { opacity: 1; transform: scale(1); }
          50% { opacity: 0.4; transform: scale(1.3); }
        }
        .sandbox-ai-box {
          background: rgba(255, 255, 255, 0.03);
          border: 1px solid rgba(255, 255, 255, 0.08);
          border-radius: 14px;
          padding: 16px;
          margin-bottom: 22px;
          display: flex;
          align-items: flex-start;
          gap: 12px;
        }
        .ai-bubble-icon {
          width: 32px;
          height: 32px;
          border-radius: 50%;
          background: #ff4533;
          color: #ffffff;
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
          margin-top: 2px;
        }
        .ai-bubble-copy {
          font-size: 13.5px;
          line-height: 1.55;
          color: rgba(255, 255, 255, 0.85);
        }
        .bottom-right-pointer {
          display: flex;
          align-items: center;
          gap: 8px;
          font-size: 12.5px;
          color: rgba(255, 255, 255, 0.6);
          margin-top: auto;
          padding: 10px 14px;
          background: rgba(255, 255, 255, 0.03);
          border-radius: 10px;
          border: 1px dashed rgba(255, 255, 255, 0.15);
        }
        @media (max-width: 640px) {
          .sandbox-section {
            padding: 44px 0 36px;
          }
          .sandbox-card {
            padding: 24px 20px;
            border-radius: 18px;
          }
          .sandbox-card-title {
            font-size: 18px;
          }
          .sandbox-feature-item {
            font-size: 13px;
          }
        }
      `,
        }}
      />

      <div className="container">
        {/* Section 4 Header */}
        <div className="section-header">
          <span className="badge">PROOF OF WORK &amp; SANDBOX</span>
          <h2>
            Don’t Look at Screenshots.{" "}
            <span className="serif">Test Our Live Builds.</span>
          </h2>
          <p className="subtext">
            Click into our live sandbox environments below to experience the page speed, booking flows, and AI agents firsthand.
          </p>
        </div>

        {/* 3 Clickable Live Preview Cards */}
        <div className="sandbox-grid">
          {demos.map((d, idx) => (
            <div
              key={idx}
              className="sandbox-card"
              style={{ background: d.gradient }}
            >
              <div className="sandbox-top-row">
                <span className="sandbox-tag">{d.tag}</span>
                <span className="sandbox-badge-stat">{d.score}</span>
              </div>

              <h3 className="sandbox-card-title">{d.title}</h3>
              <div className="sandbox-card-sub">({d.vertical})</div>

              <ul className="sandbox-features-list">
                {d.features.map((feat, fIdx) => (
                  <li key={fIdx} className="sandbox-feature-item">
                    <div
                      className="sandbox-dot"
                      style={{ backgroundColor: d.accent }}
                    />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>

              <a
                href={d.link}
                target="_blank"
                rel="noopener noreferrer"
                className="sandbox-btn-action"
              >
                <span>{d.btnText}</span>
                <svg
                  width="14"
                  height="14"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <line x1="7" y1="17" x2="17" y2="7" />
                  <polyline points="7 7 17 7 17 17" />
                </svg>
              </a>
            </div>
          ))}

          {/* Demo 3: Live AI Agent Callout Card */}
          <div className="sandbox-card sandbox-callout-card">
            <div className="sandbox-top-row">
              <span className="sandbox-tag">Demo 03</span>
              <span className="sandbox-pulse-indicator">
                <span className="pulse-circle" /> Live Agent Active
              </span>
            </div>

            <h3 className="sandbox-card-title">Test Our AI Agent Right Now</h3>
            <div className="sandbox-card-sub">(Interactive Conversational Bot)</div>

            <div className="sandbox-ai-box">
              <div className="ai-bubble-icon">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
                </svg>
              </div>
              <div className="ai-bubble-copy">
                Click the chat bubble in the bottom right corner of this page. Ask it about our white-label turnaround times or try booking a test call to see how smooth the experience is for your clients.
              </div>
            </div>

            <div className="bottom-right-pointer">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#ff4533" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="7 7 17 7 17 17" />
                <line x1="7" y1="7" x2="17" y2="17" />
              </svg>
              <span>Look at the bottom right corner of this screen ↘️</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
