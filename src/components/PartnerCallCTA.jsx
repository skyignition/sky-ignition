import Link from "next/link";

export default function PartnerCallCTA() {
  return (
    <section className="bp-section" id="contact">
      <style
        dangerouslySetInnerHTML={{
          __html: `
            .bp-section {
              padding: 56px 0 88px;
              background: #000000;
              font-family: var(--font-main), 'Satoshi', sans-serif;
              position: relative;
              overflow: hidden;
            }
            .bp-wrap {
              max-width: 1120px;
              margin: 0 auto;
              padding: 0 24px;
              position: relative;
              z-index: 2;
            }
            .bp-sheet {
              position: relative;
              border-radius: 26px;
              border: 1px solid rgba(255, 255, 255, 0.11);
              background: rgba(13, 14, 18, 0.68);
              backdrop-filter: blur(26px) saturate(150%);
              -webkit-backdrop-filter: blur(26px) saturate(150%);
              box-shadow:
                0 32px 80px rgba(0, 0, 0, 0.75),
                inset 0 1px 0 rgba(255, 255, 255, 0.14);
              overflow: hidden;
            }
            .bp-card-glow {
              position: absolute;
              bottom: -130px;
              left: 50%;
              transform: translateX(-50%);
              width: 760px;
              max-width: 92%;
              height: 240px;
              background: radial-gradient(
                ellipse at center,
                rgba(59, 130, 246, 0.36) 0%,
                rgba(255, 69, 51, 0.28) 48%,
                rgba(0, 0, 0, 0) 76%
              );
              filter: blur(58px);
              pointer-events: none;
              z-index: 0;
            }

            /* Main Asymmetric Grid */
            .bp-grid {
              position: relative;
              z-index: 1;
              display: grid;
              grid-template-columns: 1.25fr 0.85fr;
            }
            .bp-left {
              display: flex;
              flex-direction: column;
              justify-content: space-between;
              padding: 46px 44px 42px;
              border-right: 1px solid rgba(255, 255, 255, 0.09);
              gap: 34px;
            }
            .bp-badge {
              display: inline-flex;
              align-items: center;
              gap: 8px;
              padding: 7px 16px;
              background: rgba(255, 255, 255, 0.045);
              border: 1px solid rgba(255, 255, 255, 0.11);
              border-radius: 999px;
              font-size: 13px;
              font-weight: 500;
              color: rgba(255, 255, 255, 0.86);
              letter-spacing: -0.01em;
              margin-bottom: 20px;
              backdrop-filter: blur(10px);
            }
            .bp-badge-dot {
              width: 7px;
              height: 7px;
              border-radius: 50%;
              background: #ff4533;
              box-shadow: 0 0 10px rgba(255, 69, 51, 0.8);
            }
            .bp-h2 {
              font-family: var(--font-main), 'Satoshi', sans-serif;
              font-size: clamp(32px, 4vw, 50px);
              font-weight: 500;
              letter-spacing: -0.035em;
              line-height: 1.12;
              color: #ffffff;
              margin: 0;
            }
            .bp-h2 .serif {
              font-family: var(--font-serif), 'Instrument Serif', serif;
              font-style: italic;
              font-weight: 400;
              font-size: 1.1em;
            }
            .bp-copy {
              margin: 18px 0 0;
              font-size: 15.5px;
              line-height: 1.68;
              color: rgba(255, 255, 255, 0.64);
              max-width: 580px;
            }

            /* Host Directory Cards */
            .bp-hosts {
              display: grid;
              grid-template-columns: repeat(2, 1fr);
              gap: 14px;
            }
            .bp-host-cell {
              padding: 15px 18px;
              display: flex;
              align-items: center;
              gap: 13px;
              border-radius: 16px;
              background: rgba(255, 255, 255, 0.035);
              border: 1px solid rgba(255, 255, 255, 0.09);
              backdrop-filter: blur(14px);
              -webkit-backdrop-filter: blur(14px);
              box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.08);
              transition: border-color 0.2s ease, background 0.2s ease;
            }
            .bp-host-cell:hover {
              background: rgba(255, 255, 255, 0.055);
              border-color: rgba(255, 255, 255, 0.18);
            }
            .bp-avatar-wrap {
              position: relative;
              width: 42px;
              height: 42px;
              flex-shrink: 0;
            }
            .bp-avatar {
              width: 42px;
              height: 42px;
              border-radius: 50%;
              display: flex;
              align-items: center;
              justify-content: center;
              font-family: var(--font-main), 'Satoshi', sans-serif;
              font-size: 13px;
              font-weight: 700;
              letter-spacing: 0.03em;
              color: #ffffff;
              background: linear-gradient(
                140deg,
                rgba(255, 69, 51, 0.38) 0%,
                rgba(255, 255, 255, 0.08) 55%,
                rgba(14, 16, 22, 0.9) 100%
              );
              border: 1px solid rgba(255, 255, 255, 0.22);
              box-shadow:
                0 6px 16px rgba(0, 0, 0, 0.45),
                inset 0 1px 0 rgba(255, 255, 255, 0.25);
            }
            .bp-avatar.alt {
              background: linear-gradient(
                140deg,
                rgba(56, 189, 248, 0.34) 0%,
                rgba(255, 255, 255, 0.08) 55%,
                rgba(14, 16, 22, 0.9) 100%
              );
            }
            .bp-avatar-status {
              position: absolute;
              bottom: 0;
              right: 0;
              width: 10px;
              height: 10px;
              border-radius: 50%;
              background: #34d399;
              border: 2px solid #0d0e12;
              box-shadow: 0 0 8px rgba(52, 211, 153, 0.75);
            }
            .bp-host-name {
              font-size: 14px;
              font-weight: 600;
              color: #ffffff;
              line-height: 1.3;
            }
            .bp-host-role {
              font-size: 12px;
              color: rgba(255, 255, 255, 0.54);
              margin-top: 2px;
            }

            /* Right Glassmorphic Action Column */
            .bp-right {
              background: linear-gradient(
                160deg,
                rgba(255, 255, 255, 0.04) 0%,
                rgba(255, 69, 51, 0.06) 100%
              );
              backdrop-filter: blur(22px);
              -webkit-backdrop-filter: blur(22px);
              padding: 46px 38px 42px;
              display: flex;
              flex-direction: column;
              justify-content: space-between;
              gap: 28px;
            }
            .bp-right-head {
              border-bottom: 1px solid rgba(255, 255, 255, 0.09);
              padding-bottom: 20px;
            }
            .bp-right-kicker {
              display: inline-flex;
              align-items: center;
              gap: 7px;
              font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
              font-size: 11px;
              font-weight: 600;
              letter-spacing: 0.12em;
              text-transform: uppercase;
              color: #ff4533;
            }
            .bp-right-title {
              margin: 10px 0 0;
              font-size: 24px;
              font-weight: 600;
              letter-spacing: -0.025em;
              line-height: 1.25;
              color: #ffffff;
            }
            .bp-perks {
              display: flex;
              flex-direction: column;
              gap: 10px;
              margin: 0;
              padding: 0;
              list-style: none;
            }
            .bp-perk-item {
              display: flex;
              align-items: center;
              gap: 10px;
              font-size: 13.5px;
              color: rgba(255, 255, 255, 0.72);
            }
            .bp-perk-item svg {
              stroke: #38bdf8;
              flex-shrink: 0;
            }
            .bp-book-btn {
              display: flex;
              align-items: center;
              justify-content: space-between;
              width: 100%;
              padding: 16px 24px;
              background: #ff4533;
              color: #ffffff;
              border: 1px solid rgba(255, 255, 255, 0.16);
              border-radius: 14px;
              box-shadow:
                0 12px 28px rgba(255, 69, 51, 0.28),
                inset 0 1px 0 rgba(255, 255, 255, 0.22);
              font-size: 16.5px;
              font-weight: 600;
              letter-spacing: -0.01em;
              text-decoration: none;
              transition: transform 0.2s ease, background 0.2s ease, box-shadow 0.2s ease;
            }
            .bp-book-btn:hover {
              background: #e03a29;
              transform: translateY(-2px);
              box-shadow:
                0 16px 34px rgba(255, 69, 51, 0.38),
                inset 0 1px 0 rgba(255, 255, 255, 0.28);
            }
            .bp-book-arrow {
              font-size: 20px;
              line-height: 1;
              transition: transform 0.2s ease;
            }
            .bp-book-btn:hover .bp-book-arrow {
              transform: translateX(4px);
            }
            .bp-right-foot {
              padding-top: 16px;
              border-top: 1px solid rgba(255, 255, 255, 0.09);
              font-size: 12.5px;
              font-weight: 500;
              color: rgba(255, 255, 255, 0.48);
              text-align: center;
            }

            @media (max-width: 960px) {
              .bp-grid {
                grid-template-columns: 1fr;
              }
              .bp-left {
                border-right: none;
                border-bottom: 1px solid rgba(255, 255, 255, 0.09);
              }
            }
            @media (max-width: 640px) {
              .bp-section {
                padding: 36px 0 56px;
              }
              .bp-wrap {
                padding: 0 16px;
              }
              .bp-sheet {
                border-radius: 20px;
              }
              .bp-left {
                padding: 28px 20px;
                gap: 24px;
              }
              .bp-hosts {
                grid-template-columns: 1fr;
              }
              .bp-right {
                padding: 28px 20px;
                gap: 22px;
              }
            }
          `,
        }}
      />

      <div className="bp-wrap">
        <div className="bp-sheet">
          <div className="bp-grid">
            <div className="bp-left">
              <div>
                <span className="bp-badge">
                  <span className="bp-badge-dot" />
                  Partner Intro Call
                </span>
                <h2 className="bp-h2">
                  Ready to Clear Your{" "}
                  <span className="serif">Fulfillment Backlog?</span>
                </h2>
                <p className="bp-copy">
                  Whether you have a client project sitting on your desk right now or want a reliable tech partner in your back pocket before your next sales call, let&apos;s chat for 30 minutes. No hard pitches: we&apos;ll walk through our live builds, share our partner rate sheet, and set up your first risk-free test project.
                </p>
              </div>

              <div className="bp-hosts">
                <div className="bp-host-cell">
                  <div className="bp-avatar-wrap">
                    <div className="bp-avatar" aria-label="Faizan Khan">
                      FK
                    </div>
                    <span className="bp-avatar-status" aria-hidden="true" />
                  </div>
                  <div>
                    <div className="bp-host-name">Faizan Khan</div>
                    <div className="bp-host-role">Client Operations &amp; Partnerships</div>
                  </div>
                </div>
                <div className="bp-host-cell">
                  <div className="bp-avatar-wrap">
                    <div className="bp-avatar alt" aria-label="Talha">
                      TA
                    </div>
                    <span className="bp-avatar-status" aria-hidden="true" />
                  </div>
                  <div>
                    <div className="bp-host-name">Talha</div>
                    <div className="bp-host-role">Head of Engineering &amp; Systems</div>
                  </div>
                </div>
              </div>
            </div>

            <div className="bp-right">
              <div className="bp-right-head">
                <span className="bp-right-kicker">DIRECT BOOKING</span>
                <h3 className="bp-right-title">30-Min Agency Partner Intro</h3>
              </div>

              <ul className="bp-perks">
                <li className="bp-perk-item">
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                  <span>Live walkthrough of production builds</span>
                </li>
                <li className="bp-perk-item">
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                  <span>Agency partner rate sheet</span>
                </li>
                <li className="bp-perk-item">
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                  <span>Risk-free test project scoping</span>
                </li>
              </ul>

              <Link href="/book" className="bp-book-btn">
                <span>Book Now</span>
                <span className="bp-book-arrow">→</span>
              </Link>

              <div className="bp-right-foot">
                Google Meet / Zoom · Zero Hard Pitches
              </div>
            </div>
          </div>

          <div className="bp-card-glow" aria-hidden="true" />
        </div>
      </div>
    </section>
  );
}
