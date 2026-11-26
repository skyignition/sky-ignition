// Replace "#" with your Calendly URL when ready (e.g. "https://calendly.com/your-link/15min")
const CALENDLY_URL = "#";

export default function PartnerCallCTA() {
  return (
    <section className="partner-horiz-section" id="contact">
      <style
        dangerouslySetInnerHTML={{
          __html: `
            .partner-horiz-section {
              padding: 56px 0 64px;
              background: #000000;
              font-family: var(--font-main), 'Satoshi', sans-serif;
              position: relative;
              overflow: hidden;
            }
            .partner-horiz-wrap {
              max-width: 1120px;
              margin: 0 auto;
              padding: 0 24px;
              position: relative;
              z-index: 2;
            }
            .partner-horiz-card {
              position: relative;
              background: linear-gradient(180deg, rgba(18, 19, 25, 0.85) 0%, rgba(9, 10, 14, 0.96) 100%);
              backdrop-filter: blur(16px);
              -webkit-backdrop-filter: blur(16px);
              border: 1px solid rgba(255, 255, 255, 0.1);
              border-radius: 16px;
              padding: 42px 42px;
              display: grid;
              grid-template-columns: 1.25fr 0.75fr;
              align-items: center;
              gap: 36px;
              box-shadow: 0 24px 64px rgba(0, 0, 0, 0.7), inset 0 1px 0 rgba(255, 255, 255, 0.1);
              overflow: hidden;
            }
            .partner-horiz-card::before {
              content: "";
              position: absolute;
              top: 0;
              left: 0;
              right: 0;
              height: 2px;
              background: linear-gradient(90deg, transparent 0%, #ff4533 50%, transparent 100%);
              opacity: 0.75;
            }
            .partner-corner {
              position: absolute;
              width: 11px;
              height: 11px;
              pointer-events: none;
            }
            .partner-corner.tl {
              top: -1px;
              left: -1px;
              border-top: 1.5px solid #ff4533;
              border-left: 1.5px solid #ff4533;
              border-top-left-radius: 16px;
            }
            .partner-corner.br {
              bottom: -1px;
              right: -1px;
              border-bottom: 1.5px solid #38bdf8;
              border-right: 1.5px solid #38bdf8;
              border-bottom-right-radius: 16px;
            }
            .partner-horiz-left {
              display: flex;
              flex-direction: column;
              align-items: flex-start;
              text-align: left;
            }
            .partner-horiz-left .badge {
              margin-bottom: 14px;
            }
            .partner-horiz-h2 {
              font-family: var(--font-main), 'Satoshi', sans-serif;
              font-size: clamp(28px, 3.4vw, 42px);
              font-weight: 500;
              letter-spacing: -0.03em;
              line-height: 1.15;
              color: #ffffff;
              margin: 0 0 14px 0;
            }
            .partner-horiz-h2 .serif {
              font-family: var(--font-serif), 'Instrument Serif', serif;
              font-style: italic;
              font-weight: 400;
            }
            .partner-horiz-copy {
              font-size: 15px;
              line-height: 1.65;
              color: rgba(255, 255, 255, 0.65);
              margin: 0 0 22px 0;
            }
            .partner-founders-inline {
              display: flex;
              align-items: center;
              flex-wrap: wrap;
              gap: 10px 20px;
              padding-top: 16px;
              border-top: 1px solid rgba(255, 255, 255, 0.08);
              width: 100%;
            }
            .partner-founder-chip {
              display: inline-flex;
              align-items: center;
              gap: 8px;
              font-size: 13px;
              color: rgba(255, 255, 255, 0.65);
            }
            .partner-founder-chip strong {
              color: #ffffff;
              font-weight: 600;
            }
            .partner-founder-dot {
              width: 6px;
              height: 6px;
              border-radius: 50%;
              background: #ff4533;
              flex-shrink: 0;
            }

            /* Right Action Panel */
            .partner-action-box {
              background: rgba(255, 255, 255, 0.025);
              border: 1px solid rgba(255, 255, 255, 0.09);
              border-radius: 12px;
              padding: 24px 22px;
              display: flex;
              flex-direction: column;
              align-items: center;
              text-align: center;
              gap: 14px;
            }
            .partner-avail-pill {
              display: inline-flex;
              align-items: center;
              gap: 7px;
              font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
              font-size: 11px;
              font-weight: 600;
              text-transform: uppercase;
              letter-spacing: 0.05em;
              color: #34d399;
              background: rgba(52, 211, 153, 0.1);
              border: 1px solid rgba(52, 211, 153, 0.25);
              padding: 4px 11px;
              border-radius: 999px;
            }
            .partner-avail-dot {
              width: 6px;
              height: 6px;
              border-radius: 50%;
              background: #34d399;
              box-shadow: 0 0 8px #34d399;
            }
            .partner-action-title {
              font-size: 17px;
              font-weight: 600;
              color: #ffffff;
              margin: 0;
              letter-spacing: -0.015em;
            }
            .partner-book-btn {
              display: inline-flex;
              align-items: center;
              justify-content: center;
              gap: 10px;
              width: 100%;
              padding: 14px 24px;
              border-radius: 7px;
              background: #ff4533;
              color: #ffffff;
              font-size: 15px;
              font-weight: 600;
              letter-spacing: -0.01em;
              text-decoration: none;
              white-space: nowrap;
              transition: background 0.2s ease, transform 0.2s ease;
            }
            .partner-book-btn:hover {
              background: #ff5b4a;
              transform: translateY(-2px);
            }
            .partner-book-meta {
              font-size: 12px;
              color: rgba(255, 255, 255, 0.45);
              font-weight: 500;
            }

            @media (max-width: 900px) {
              .partner-horiz-card {
                grid-template-columns: 1fr;
                padding: 32px 24px;
                gap: 26px;
              }
            }
            @media (max-width: 640px) {
              .partner-horiz-section {
                padding: 36px 0 40px;
              }
              .partner-horiz-wrap {
                padding: 0 16px;
              }
              .partner-horiz-card {
                padding: 26px 18px;
                border-radius: 16px;
                gap: 22px;
              }
              .partner-horiz-h2 {
                font-size: 27px;
              }
              .partner-horiz-copy {
                font-size: 14px;
              }
              .partner-founders-inline {
                flex-direction: column;
                align-items: flex-start;
                gap: 8px;
              }
            }
          `,
        }}
      />

      <div className="partner-horiz-wrap">
        <div className="partner-horiz-card">
          <span className="partner-corner tl" aria-hidden="true" />
          <span className="partner-corner br" aria-hidden="true" />

          <div className="partner-horiz-left">
            <h2 className="partner-horiz-h2">
              Ready to Clear Your{" "}
              <span className="serif">Fulfillment Backlog?</span>
            </h2>
            <p className="partner-horiz-copy">
              Whether you have a client project sitting on your desk right now or want a reliable tech partner in your back pocket before your next sales call, let&apos;s chat for 15 minutes. No hard pitches: we&apos;ll walk through our live builds, share our partner rate sheet, and set up your first risk-free test project.
            </p>

            <div className="partner-founders-inline">
              <span className="partner-founder-chip">
                <span className="partner-founder-dot" />
                <span>
                  <strong>Faizan Khan</strong> · Client Operations &amp; Partnerships
                </span>
              </span>
              <span className="partner-founder-chip">
                <span className="partner-founder-dot" />
                <span>
                  <strong>Talha</strong> · Head of Engineering &amp; Systems
                </span>
              </span>
            </div>
          </div>

          <div className="partner-action-box">
            <span className="partner-avail-pill">
              <span className="partner-avail-dot" />
              Available This Week
            </span>
            <h3 className="partner-action-title">15-Min Agency Partner Intro</h3>
            <a href={CALENDLY_URL} className="partner-book-btn">
              <span>Book Now</span>
              <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                <line x1="5" y1="12" x2="19" y2="12" />
                <polyline points="12 5 19 12 12 19" />
              </svg>
            </a>
            <span className="partner-book-meta">
              Google Meet / Zoom · Zero Hard Pitches
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
