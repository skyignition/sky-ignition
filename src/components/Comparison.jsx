export default function Comparison() {
  const rows = [
    {
      problem: (
        <>
          Unpredictable <span className="hl-problem">hourly billing that eats your margin</span>
        </>
      ),
      highlight: "Flat wholesale pricing",
      rest: " so you know your exact profit before you sell",
    },
    {
      problem: (
        <>
          Developers who can&apos;t <span className="hl-problem">communicate or miss deadlines</span>
        </>
      ),
      highlight: "Dedicated Account Lead + Lead Engineer",
      rest: " on every build",
    },
    {
      problem: (
        <>
          <span className="hl-problem">Late turnarounds on basic builds</span>
        </>
      ),
      highlight: "5-to-7 day turnarounds",
      rest: " using battle-tested conversion frameworks",
    },
    {
      problem: (
        <>
          Fragile, &ldquo;<span className="hl-problem">vibe-coded</span>&rdquo; builds that crash when traffic scales
        </>
      ),
      highlight: "Clean, scalable architecture",
      rest: " engineered to hold up under real load",
    },
    {
      problem: (
        <>
          <span className="hl-problem">Exposed</span> API keys, weak auth, and security blind spots
        </>
      ),
      highlight: "Security-first hardening",
      rest: " to protect client data and your reputation",
    },
    {
      problem: (
        <>
          You have to QA every <span className="hl-problem">broken link and mobile bug</span>
        </>
      ),
      highlight: "Rigorous internal QA",
      rest: " before you ever show a staging link to the client",
    },
  ];

  return (
    <section id="comparison" className="comp-section-v2">
      <style
        dangerouslySetInnerHTML={{
          __html: `
            .comp-section-v2 {
              padding: 48px 0 96px;
              background: #000000;
              font-family: var(--font-main), 'Satoshi', sans-serif;
            }
            @media (max-width: 860px) {
              .comp-section-v2 {
                padding: 24px 0 64px;
              }
            }
            .comp-v2-container {
              max-width: 1180px;
              margin: 0 auto;
              padding: 0 24px;
            }
            .comp-v2-header {
              display: flex;
              flex-direction: column;
              align-items: center;
              text-align: center;
              margin-bottom: 56px;
            }
            .comp-v2-badge {
              display: inline-flex;
              align-items: center;
              justify-content: center;
              padding: 8px 18px;
              background: #0d0d0d;
              border: 1px solid rgba(255, 255, 255, 0.1);
              border-radius: 10px;
              font-size: 13px;
              font-weight: 500;
              color: rgba(255, 255, 255, 0.9);
              letter-spacing: -0.01em;
              margin-bottom: 22px;
            }
            .comp-v2-h2 {
              font-family: var(--font-main), 'Satoshi', sans-serif;
              font-size: clamp(34px, 4.4vw, 54px);
              font-weight: 500;
              letter-spacing: -0.035em;
              line-height: 1.15;
              color: #ffffff;
              max-width: 720px;
              margin: 0 0 16px 0;
            }
            .comp-v2-h2 .serif-italic {
              font-family: var(--font-serif), 'Instrument Serif', serif;
              font-style: italic;
              font-weight: 400;
              letter-spacing: 0;
            }
            .comp-v2-sub {
              font-size: 16.5px;
              font-weight: 400;
              color: rgba(255, 255, 255, 0.6);
              line-height: 1.6;
              letter-spacing: -0.01em;
              max-width: 620px;
              margin: 0;
            }

            /* Variation Divider Tag */
            .var-divider-label {
              display: flex;
              align-items: center;
              gap: 14px;
              margin: 72px 0 32px;
            }
            .var-divider-label:first-of-type {
              margin-top: 0;
            }
            .var-pill {
              font-family: monospace;
              font-size: 11px;
              font-weight: 700;
              letter-spacing: 0.1em;
              text-transform: uppercase;
              color: #ff4533;
              background: rgba(255, 69, 51, 0.1);
              border: 1px solid rgba(255, 69, 51, 0.25);
              padding: 5px 12px;
              border-radius: 999px;
              white-space: nowrap;
            }
            .var-line {
              height: 1px;
              flex: 1;
              background: rgba(255, 255, 255, 0.08);
            }

            /* =========================================================
               VARIATION 1: Translucent Glass Border Card Table
               ========================================================= */
            .comp-v2-container {
              max-width: 1400px !important;
            }
            .comp-open-table {
              width: 100%;
              max-width: 1360px;
              margin: 0 auto;
              background: linear-gradient(
                180deg,
                rgba(255, 255, 255, 0.035) 0%,
                rgba(255, 255, 255, 0.012) 100%
              );
              border: 1px solid rgba(255, 255, 255, 0.1);
              border-radius: 24px;
              padding: 14px 40px 18px;
              backdrop-filter: blur(16px);
              -webkit-backdrop-filter: blur(16px);
              box-shadow:
                0 24px 60px rgba(0, 0, 0, 0.55),
                inset 0 1px 0 rgba(255, 255, 255, 0.12);
            }
            .comp-table-head {
              display: grid;
              grid-template-columns: 1fr 1fr;
              gap: 48px;
              padding: 24px 16px 24px;
              border-bottom: 1px solid rgba(255, 255, 255, 0.12);
            }
            .comp-table-head-old {
              font-size: 22px;
              font-weight: 500;
              letter-spacing: -0.02em;
              color: rgba(255, 255, 255, 0.42);
            }
            .comp-table-head-new {
              font-size: 24px;
              font-weight: 500;
              letter-spacing: -0.02em;
              color: #ffffff;
              display: flex;
              align-items: center;
              gap: 10px;
            }
            .comp-table-head-new .serif-italic {
              font-family: var(--font-serif), 'Instrument Serif', serif;
              font-style: italic;
              font-weight: 400;
              font-size: 27px;
            }
            .comp-table-row {
              display: grid;
              grid-template-columns: 1fr 1fr;
              gap: 48px;
              padding: 24px 16px;
              border-bottom: 1px solid rgba(255, 255, 255, 0.07);
              align-items: center;
              border-radius: 12px;
              transition: background 0.2s ease;
            }
            .comp-table-row:last-child {
              border-bottom: none;
            }
            .comp-table-row:hover {
              background: rgba(255, 255, 255, 0.03);
            }
            .comp-cell-old {
              display: flex;
              align-items: center;
              gap: 14px;
              font-size: 17.5px;
              color: rgba(255, 255, 255, 0.48);
              line-height: 1.5;
            }
            .comp-cell-new {
              display: flex;
              align-items: center;
              gap: 14px;
              font-size: 17.5px;
              color: rgba(255, 255, 255, 0.82);
              line-height: 1.5;
            }
            .comp-mobile-stack {
              display: none;
            }
            @media (max-width: 1080px) {
              .comp-open-table {
                display: none;
              }
              .comp-mobile-stack {
                display: flex;
                flex-direction: column;
                gap: 20px;
                width: 100%;
              }
              .comp-mobile-card {
                background: linear-gradient(
                  180deg,
                  rgba(255, 255, 255, 0.04) 0%,
                  rgba(255, 255, 255, 0.015) 100%
                );
                border: 1px solid rgba(255, 255, 255, 0.1);
                border-radius: 18px;
                padding: 20px 18px;
                backdrop-filter: blur(16px);
                -webkit-backdrop-filter: blur(16px);
                box-shadow:
                  0 20px 50px rgba(0, 0, 0, 0.5),
                  inset 0 1px 0 rgba(255, 255, 255, 0.12);
                display: flex;
                flex-direction: column;
                gap: 14px;
              }
              .comp-mobile-card.new-card-mobile {
                border-color: rgba(56, 189, 248, 0.22);
                background: linear-gradient(
                  180deg,
                  rgba(56, 189, 248, 0.06) 0%,
                  rgba(255, 255, 255, 0.015) 100%
                );
              }
              .comp-mobile-card-title {
                font-size: 18px;
                font-weight: 500;
                letter-spacing: -0.02em;
                padding-bottom: 12px;
                border-bottom: 1px solid rgba(255, 255, 255, 0.1);
                display: flex;
                align-items: center;
                gap: 10px;
              }
              .comp-mobile-card-title.old-title {
                color: rgba(255, 255, 255, 0.5);
              }
              .comp-mobile-card-title.new-title {
                color: #ffffff;
              }
              .comp-mobile-card-title .serif-italic {
                font-family: var(--font-serif), 'Instrument Serif', serif;
                font-style: italic;
                font-weight: 400;
                font-size: 21px;
              }
              .comp-mobile-item {
                display: flex;
                align-items: flex-start;
                gap: 12px;
                font-size: 14px;
                line-height: 1.5;
                word-break: break-word;
              }
              .comp-mobile-item.old-item {
                color: rgba(255, 255, 255, 0.5);
              }
              .comp-mobile-item.new-item {
                color: rgba(255, 255, 255, 0.82);
              }
              .comp-mobile-item .comp-v2-icon {
                margin-top: 3px;
                flex-shrink: 0;
              }
            }
            @media (max-width: 640px) {
              .comp-v2-container {
                padding: 0 16px;
              }
              .comp-v2-header {
                margin-bottom: 32px;
              }
              .comp-v2-h2 {
                font-size: 28px !important;
                line-height: 1.2 !important;
                margin-bottom: 12px !important;
              }
              .comp-v2-sub {
                font-size: 14px !important;
                line-height: 1.55 !important;
              }
              .comp-mobile-card {
                padding: 18px 16px !important;
                border-radius: 16px !important;
              }
              .comp-mobile-card-title {
                font-size: 16.5px !important;
              }
              .comp-mobile-item {
                font-size: 13.5px !important;
                gap: 10px !important;
              }
              .hl-word {
                display: inline-block;
                padding: 1px 6px;
                font-size: 13px;
                line-height: 1.35;
              }
            }
            .hl-word {
              color: #38bdf8;
              font-weight: 600;
              background: rgba(56, 189, 248, 0.14);
              padding: 2px 7px;
              border-radius: 5px;
            }
            .hl-problem {
              color: #ff4533;
              font-weight: 600;
            }

            /* =========================================================
               VARIATION 2: Editorial Paragraph with Highlighted Words
               ========================================================= */
            .comp-editorial-wrap {
              max-width: 960px;
              margin: 0 auto;
              padding: 16px 0;
              display: flex;
              flex-direction: column;
              gap: 32px;
            }
            .comp-editorial-p {
              font-size: clamp(22px, 2.7vw, 34px);
              font-weight: 400;
              line-height: 1.48;
              letter-spacing: -0.025em;
              color: rgba(255, 255, 255, 0.38);
            }
            .comp-editorial-p .hl-white {
              color: #ffffff;
              font-weight: 500;
            }
            .comp-editorial-p .hl-accent {
              color: #ff4533;
              font-family: var(--font-serif), 'Instrument Serif', serif;
              font-style: italic;
              font-weight: 400;
              font-size: 1.12em;
              letter-spacing: 0;
              padding: 0 4px;
            }
            .comp-editorial-p .hl-pill {
              display: inline-block;
              color: #ffffff;
              font-weight: 500;
              background: rgba(255, 255, 255, 0.07);
              border: 1px solid rgba(255, 255, 255, 0.14);
              border-radius: 10px;
              padding: 0px 12px;
              margin: 0 2px;
            }

            /* =========================================================
               VARIATION 3: High-Readability 2-Column Cards with Highlights
               ========================================================= */
            .comp-v2-grid {
              display: grid;
              grid-template-columns: repeat(2, 1fr);
              gap: 32px;
              align-items: stretch;
            }
            @media (max-width: 820px) {
              .comp-v2-grid {
                grid-template-columns: 1fr;
                gap: 36px;
              }
            }
            .comp-v2-col {
              display: flex;
              flex-direction: column;
            }
            .comp-v2-col-title {
              font-size: 24px;
              font-weight: 500;
              letter-spacing: -0.025em;
              line-height: 1.2;
              text-align: center;
              display: flex;
              align-items: center;
              justify-content: center;
              gap: 12px;
              min-height: 38px;
              margin-bottom: 26px;
            }
            .comp-v2-col-title.old-way {
              color: #525252;
            }
            .comp-v2-col-title.new-way {
              color: #ffffff;
            }
            .comp-v2-col-title .serif-italic {
              font-family: var(--font-serif), 'Instrument Serif', serif;
              font-style: italic;
              font-weight: 400;
              font-size: 27px;
              letter-spacing: 0;
            }
            .comp-v2-brand-badge {
              width: 28px;
              height: 28px;
              border-radius: 50%;
              background: #ffffff;
              color: #000000;
              display: inline-flex;
              align-items: center;
              justify-content: center;
              flex-shrink: 0;
            }
            .comp-v2-card {
              border-radius: 22px;
              padding: 38px 32px;
              display: flex;
              flex-direction: column;
              gap: 22px;
              flex: 1;
              position: relative;
              overflow: hidden;
            }
            .comp-v2-card.old-card {
              background: #0d0d0d;
              border: 1px solid rgba(255, 255, 255, 0.07);
            }
            .comp-v2-card.new-card {
              background:
                radial-gradient(280px 200px at 96% 4%, rgba(224, 92, 46, 0.58) 0%, rgba(165, 52, 22, 0.24) 48%, rgba(0, 0, 0, 0) 100%),
                #040404;
              border: 1px solid rgba(255, 255, 255, 0.09);
              box-shadow: inset -1px 1px 0 rgba(255, 120, 70, 0.22);
            }
            .comp-v2-row {
              display: flex;
              align-items: center;
              gap: 12px;
              font-size: 15px;
              line-height: 1.5;
              letter-spacing: -0.01em;
              position: relative;
              z-index: 1;
            }
            .comp-v2-row.old-row {
              color: #8a8a8a;
              font-weight: 400;
            }
            .comp-v2-row.new-row {
              color: rgba(255, 255, 255, 0.72);
              font-weight: 400;
            }
            .comp-v2-row.new-row strong {
              color: #ffffff;
              font-weight: 600;
            }
            .comp-v2-icon {
              width: 16px;
              height: 16px;
              flex-shrink: 0;
            }
          `,
        }}
      />

      <div className="comp-v2-container">
        <div className="comp-v2-header">
          <span className="comp-v2-badge">Comparison</span>
          <h2 className="comp-v2-h2">
            Scale Your Fulfillment Without{" "}
            <span className="serif-italic">Scaling Your Payroll.</span>
          </h2>
          <p className="comp-v2-sub">
            Hiring in-house developers kills your cash flow, and cheap marketplace freelancers disappear mid-project. We built the middle ground.
          </p>
        </div>

        <div className="comp-open-table">
          <div className="comp-table-head">
            <div className="comp-table-head-old">The Old Way (Freelancers &amp; In-House)</div>
            <div className="comp-table-head-new">
              <span className="comp-v2-brand-badge">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#000000" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z" />
                  <path d="m12 15-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z" />
                  <path d="M9 12H4s.55-3.03 2-4.5c1.62-1.63 5-2.5 5-2.5" />
                  <path d="M15 15v5s3.03-.55 4.5-2c1.63-1.62 2.5-5 2.5-5" />
                </svg>
              </span>
              <span>
                Sky Ignition <span className="serif-italic">Labs</span>
              </span>
            </div>
          </div>

          {rows.map((r, idx) => (
            <div key={idx} className="comp-table-row">
              <div className="comp-cell-old">
                <svg
                  className="comp-v2-icon"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#7a7a7a"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <line x1="18" y1="6" x2="6" y2="18" />
                  <line x1="6" y1="6" x2="18" y2="18" />
                </svg>
                <span>{r.problem}</span>
              </div>
              <div className="comp-cell-new">
                <svg
                  className="comp-v2-icon"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#38bdf8"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <polyline points="20 6 9 17 4 12" />
                </svg>
                <span>
                  <span className="hl-word">{r.highlight}</span>
                  {r.rest}
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Mobile Stacked Cards (Top: The Old Way, Bottom: Sky Ignition Labs) */}
        <div className="comp-mobile-stack">
          <div className="comp-mobile-card old-card-mobile">
            <div className="comp-mobile-card-title old-title">
              The Old Way (Freelancers &amp; In-House)
            </div>
            {rows.map((r, idx) => (
              <div key={`mob-old-${idx}`} className="comp-mobile-item old-item">
                <svg
                  className="comp-v2-icon"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#7a7a7a"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <line x1="18" y1="6" x2="6" y2="18" />
                  <line x1="6" y1="6" x2="18" y2="18" />
                </svg>
                <span>{r.problem}</span>
              </div>
            ))}
          </div>

          <div className="comp-mobile-card new-card-mobile">
            <div className="comp-mobile-card-title new-title">
              <span className="comp-v2-brand-badge">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#000000" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z" />
                  <path d="m12 15-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z" />
                  <path d="M9 12H4s.55-3.03 2-4.5c1.62-1.63 5-2.5 5-2.5" />
                  <path d="M15 15v5s3.03-.55 4.5-2c1.63-1.62 2.5-5 2.5-5" />
                </svg>
              </span>
              <span>
                Sky Ignition <span className="serif-italic">Labs</span>
              </span>
            </div>
            {rows.map((r, idx) => (
              <div key={`mob-new-${idx}`} className="comp-mobile-item new-item">
                <svg
                  className="comp-v2-icon"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#38bdf8"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <polyline points="20 6 9 17 4 12" />
                </svg>
                <span>
                  <span className="hl-word">{r.highlight}</span>
                  {r.rest}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
