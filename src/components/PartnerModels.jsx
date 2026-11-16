"use client";

export default function PartnerModels() {
  return (
    <section id="partner-models" className="partner-models-section">
      <style
        dangerouslySetInnerHTML={{
          __html: `
            .partner-models-section {
              padding: 72px 0 64px;
              background: #000000;
              font-family: var(--font-main), 'Satoshi', sans-serif;
              position: relative;
            }
            .pm-grid {
              display: grid;
              grid-template-columns: repeat(2, 1fr);
              gap: 24px;
              max-width: 1120px;
              margin: 0 auto 28px;
              align-items: stretch;
            }
            .pm-card {
              position: relative;
              background: #0c0c0e;
              border: 1px solid rgba(255, 255, 255, 0.08);
              border-radius: 24px;
              padding: 36px 32px;
              display: flex;
              flex-direction: column;
              box-shadow: 0 16px 40px rgba(0, 0, 0, 0.5);
              overflow: hidden;
              transition: transform 0.25s ease, border-color 0.25s ease, box-shadow 0.25s ease;
            }
            .pm-card:hover {
              transform: translateY(-4px);
              border-color: rgba(255, 255, 255, 0.16);
            }
            .pm-card.model-a {
              background: radial-gradient(380px 240px at 0% 0%, rgba(255, 255, 255, 0.045) 0%, rgba(16, 16, 20, 0.5) 60%, transparent 100%), #0c0c0e;
            }
            .pm-card.model-b {
              background: radial-gradient(420px 260px at 100% 0%, rgba(255, 69, 51, 0.18) 0%, rgba(20, 16, 18, 0.5) 60%, transparent 100%), #0c0c0e;
              border-color: rgba(255, 69, 51, 0.28);
              box-shadow: 0 18px 48px rgba(255, 69, 51, 0.08), 0 16px 40px rgba(0, 0, 0, 0.55);
            }
            .pm-card.model-b:hover {
              border-color: rgba(255, 69, 51, 0.45);
            }
            .pm-top-row {
              display: flex;
              align-items: center;
              justify-content: space-between;
              gap: 12px;
              margin-bottom: 18px;
            }
            .pm-pill {
              font-family: monospace;
              font-size: 11px;
              font-weight: 700;
              letter-spacing: 0.08em;
              text-transform: uppercase;
              color: rgba(255, 255, 255, 0.65);
              background: rgba(255, 255, 255, 0.05);
              border: 1px solid rgba(255, 255, 255, 0.1);
              padding: 5px 12px;
              border-radius: 999px;
            }
            .pm-card.model-b .pm-pill {
              color: #ff4533;
              background: rgba(255, 69, 51, 0.12);
              border-color: rgba(255, 69, 51, 0.3);
            }
            .pm-tag-muted {
              font-size: 12px;
              font-weight: 500;
              color: rgba(255, 255, 255, 0.48);
            }
            .pm-title {
              font-size: 24px;
              font-weight: 600;
              letter-spacing: -0.025em;
              color: #ffffff;
              line-height: 1.25;
              margin: 0 0 8px 0;
            }
            .pm-ideal {
              font-size: 14.5px;
              line-height: 1.5;
              color: rgba(255, 255, 255, 0.62);
              margin: 0 0 24px 0;
              padding-bottom: 20px;
              border-bottom: 1px solid rgba(255, 255, 255, 0.08);
            }
            .pm-list {
              list-style: none;
              padding: 0;
              margin: 0 0 28px 0;
              display: flex;
              flex-direction: column;
              gap: 14px;
              flex: 1;
            }
            .pm-list-item {
              display: flex;
              align-items: flex-start;
              gap: 12px;
              font-size: 14.5px;
              line-height: 1.55;
              color: rgba(255, 255, 255, 0.78);
            }
            .pm-list-item strong {
              color: #ffffff;
              font-weight: 600;
            }
            .pm-check-icon {
              width: 18px;
              height: 18px;
              flex-shrink: 0;
              margin-top: 3px;
              color: #ff4533;
            }
            .pm-btn {
              display: inline-flex;
              align-items: center;
              justify-content: center;
              gap: 8px;
              width: 100%;
              padding: 14px 22px;
              border-radius: 12px;
              font-size: 14.5px;
              font-weight: 600;
              text-decoration: none;
              transition: all 0.22s ease;
              cursor: pointer;
            }
            .pm-btn-outline {
              background: rgba(255, 255, 255, 0.05);
              border: 1px solid rgba(255, 255, 255, 0.14);
              color: #ffffff;
            }
            .pm-btn-outline:hover {
              background: rgba(255, 255, 255, 0.1);
              border-color: rgba(255, 255, 255, 0.25);
            }
            .pm-btn-primary {
              background: #ff4533;
              border: 1px solid #ff4533;
              color: #ffffff;
              box-shadow: 0 8px 24px rgba(255, 69, 51, 0.35);
            }
            .pm-btn-primary:hover {
              background: #ff5b4a;
              box-shadow: 0 12px 28px rgba(255, 69, 51, 0.48);
            }

            /* Guarantee Banner */
            .guarantee-banner {
              max-width: 1120px;
              margin: 0 auto;
              background: radial-gradient(500px 220px at 0% 50%, rgba(255, 69, 51, 0.15) 0%, rgba(16, 16, 20, 0.7) 65%, transparent 100%), #0d0d10;
              border: 1px solid rgba(255, 69, 51, 0.3);
              border-radius: 22px;
              padding: 32px 36px;
              display: flex;
              align-items: center;
              gap: 24px;
              box-shadow: 0 16px 40px rgba(0, 0, 0, 0.5), inset 0 1px 0 rgba(255, 255, 255, 0.08);
            }
            .guarantee-shield-box {
              width: 64px;
              height: 64px;
              border-radius: 18px;
              background: rgba(255, 69, 51, 0.12);
              border: 1px solid rgba(255, 69, 51, 0.35);
              display: flex;
              align-items: center;
              justify-content: center;
              flex-shrink: 0;
              color: #ff4533;
            }
            .guarantee-content {
              flex: 1;
            }
            .guarantee-kicker {
              font-family: monospace;
              font-size: 11px;
              font-weight: 700;
              letter-spacing: 0.08em;
              text-transform: uppercase;
              color: #ff4533;
              margin-bottom: 6px;
            }
            .guarantee-title {
              font-size: 21px;
              font-weight: 600;
              letter-spacing: -0.02em;
              color: #ffffff;
              margin: 0 0 8px 0;
              line-height: 1.3;
            }
            .guarantee-copy {
              font-size: 14.5px;
              line-height: 1.62;
              color: rgba(255, 255, 255, 0.72);
              margin: 0;
            }
            .guarantee-copy em {
              color: #ffffff;
              font-style: italic;
            }
            .guarantee-copy strong {
              color: #ff4533;
              font-weight: 700;
            }

            @media (max-width: 900px) {
              .pm-grid {
                grid-template-columns: 1fr;
                max-width: 680px;
              }
              .guarantee-banner {
                max-width: 680px;
                flex-direction: column;
                align-items: flex-start;
                padding: 26px 22px;
                gap: 16px;
              }
            }
            @media (max-width: 640px) {
              .partner-models-section {
                padding: 44px 0 36px;
              }
              .pm-card {
                padding: 26px 20px;
                border-radius: 18px;
              }
              .pm-title {
                font-size: 20px;
              }
              .pm-list-item {
                font-size: 13.5px;
              }
              .guarantee-banner {
                border-radius: 18px;
                padding: 22px 18px;
              }
              .guarantee-shield-box {
                width: 52px;
                height: 52px;
                border-radius: 14px;
              }
              .guarantee-title {
                font-size: 18px;
              }
              .guarantee-copy {
                font-size: 13.5px;
              }
            }
          `,
        }}
      />

      <div className="container">
        <div className="section-header">
          <span className="badge">WHOLESALE PARTNER MODELS</span>
          <h2>
            Transparent Wholesale Models Built for{" "}
            <span className="serif">60%+ Agency Margins.</span>
          </h2>
        </div>

        <div className="pm-grid">
          {/* Model A */}
          <div className="pm-card model-a">
            <div className="pm-top-row">
              <span className="pm-pill">Model A</span>
              <span className="pm-tag-muted">Pay As You Go</span>
            </div>

            <h3 className="pm-title">Per-Project Wholesale</h3>
            <p className="pm-ideal">
              Ideal for agencies with 1 to 3 builds per month.
            </p>

            <ul className="pm-list">
              <li className="pm-list-item">
                <svg className="pm-check-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                  <polyline points="20 6 9 17 4 12" />
                </svg>
                <span>
                  <strong>High-Converting Landing Page:</strong> Flat wholesale rate
                </span>
              </li>
              <li className="pm-list-item">
                <svg className="pm-check-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                  <polyline points="20 6 9 17 4 12" />
                </svg>
                <span>
                  <strong>Full 5-Page Local Business Website:</strong> Flat wholesale rate
                </span>
              </li>
              <li className="pm-list-item">
                <svg className="pm-check-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                  <polyline points="20 6 9 17 4 12" />
                </svg>
                <span>
                  <strong>AI Chat Agent + Booking Setup:</strong> Flat wholesale rate
                </span>
              </li>
              <li className="pm-list-item">
                <svg className="pm-check-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                  <polyline points="20 6 9 17 4 12" />
                </svg>
                <span>
                  <strong>No monthly commitment</strong>—only pay when you close a client.
                </span>
              </li>
            </ul>

            <a href="#contact" className="pm-btn pm-btn-outline">
              <span>Request Full Wholesale Price Sheet</span>
              <span>→</span>
            </a>
          </div>

          {/* Model B */}
          <div className="pm-card model-b">
            <div className="pm-top-row">
              <span className="pm-pill">Model B</span>
              <span className="pm-tag-muted">Monthly Overflow</span>
            </div>

            <h3 className="pm-title">Dedicated Agency Pod</h3>
            <p className="pm-ideal">
              Ideal for scaling agencies with 4+ builds &amp; automations per month.
            </p>

            <ul className="pm-list">
              <li className="pm-list-item">
                <svg className="pm-check-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                  <polyline points="20 6 9 17 4 12" />
                </svg>
                <span>Priority 48-hour staging turnarounds</span>
              </li>
              <li className="pm-list-item">
                <svg className="pm-check-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                  <polyline points="20 6 9 17 4 12" />
                </svg>
                <span>Dedicated Slack channel with Faizan &amp; Talha</span>
              </li>
              <li className="pm-list-item">
                <svg className="pm-check-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                  <polyline points="20 6 9 17 4 12" />
                </svg>
                <span>
                  Ongoing maintenance, edits, and AI bot tuning for your existing client roster
                </span>
              </li>
            </ul>

            <a href="#contact" className="pm-btn pm-btn-primary">
              <span>Book a Pod Discovery Call</span>
              <span>→</span>
            </a>
          </div>
        </div>

        {/* Zero-Risk Guarantee Banner */}
        <div className="guarantee-banner">
          <div className="guarantee-shield-box" aria-hidden="true">
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
              <polyline points="9 12 11 14 15 10" />
            </svg>
          </div>
          <div className="guarantee-content">
            <div className="guarantee-kicker">Zero-Risk Protection</div>
            <h3 className="guarantee-title">
              The Sky Ignition &ldquo;Approve-It-First&rdquo; Guarantee
            </h3>
            <p className="guarantee-copy">
              <em>Tired of getting burned by developers?</em> On our very first project together, we build the first version on a private staging server before you pay a single cent. If you aren&apos;t blown away by our speed, code quality, and communication, you walk away and owe us <strong>$0</strong>.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
