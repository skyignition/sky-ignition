import Link from "next/link";
import SampleAuditTrigger from "@/components/ui/SampleAuditTrigger";

export default function FreeAuditBanner() {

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
                margin-top: 20px;
                width: 100%;
              }
              .audit-trust-item {
                font-size: 12px;
                justify-content: flex-start;
              }
              .v3-modal-backdrop {
                padding: 10px;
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
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
                  <line x1="5" y1="12" x2="19" y2="12" />
                  <polyline points="12 5 19 12 12 19" />
                </svg>
              </Link>
              <SampleAuditTrigger />
            </div>
            <div className="audit-trust-notes">
              <span className="audit-trust-item">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
                  <polyline points="20 6 9 17 4 12" />
                </svg>
                No strings attached
              </span>
              <span className="audit-trust-item">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
                  <polyline points="20 6 9 17 4 12" />
                </svg>
                48-hour delivery
              </span>
              <span className="audit-trust-item">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
                  <polyline points="20 6 9 17 4 12" />
                </svg>
                White-label ready
              </span>
            </div>
          </div>
          <div className="audit-cta-glow" aria-hidden="true" />
        </div>
      </div>
    </section>
  );
}
