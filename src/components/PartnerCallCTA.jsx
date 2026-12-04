import Link from "next/link";

export default function PartnerCallCTA() {
  return (
    <section className="cta-sec" id="contact" style={{ padding: "56px 24px 80px" }}>
      <style
        dangerouslySetInnerHTML={{
          __html: `
            .bp-cta-card {
              max-width: 860px;
              margin: 0 auto;
              padding: 56px 36px;
              background: rgba(9, 9, 11, 0.72);
              border: 1px solid rgba(255, 255, 255, 0.1);
              border-radius: 22px;
              text-align: center;
              position: relative;
              overflow: hidden;
            }
            .bp-cta-inner {
              position: relative;
              z-index: 2;
              display: flex;
              flex-direction: column;
              align-items: center;
            }
            .bp-cta-hosts {
              display: inline-flex;
              align-items: center;
              gap: 10px;
              padding: 5px 14px 5px 6px;
              border-radius: 999px;
              background: rgba(255, 255, 255, 0.05);
              border: 1px solid rgba(255, 255, 255, 0.1);
              margin-bottom: 18px;
            }
            .bp-cta-avatars {
              display: flex;
              align-items: center;
            }
            .bp-cta-avatar {
              width: 28px;
              height: 28px;
              border-radius: 50%;
              background: linear-gradient(135deg, #27272f 0%, #141418 100%);
              border: 1px solid rgba(255, 255, 255, 0.2);
              color: #ffffff;
              font-size: 10px;
              font-weight: 600;
              display: inline-flex;
              align-items: center;
              justify-content: center;
            }
            .bp-cta-avatar.alt {
              margin-left: -8px;
              background: linear-gradient(135deg, #2a2433 0%, #14141a 100%);
            }
            .bp-cta-host-txt {
              font-size: 12.5px;
              font-weight: 500;
              color: rgba(255, 255, 255, 0.85);
            }
            .bp-cta-dot {
              width: 6px;
              height: 6px;
              border-radius: 50%;
              background: #34d399;
              box-shadow: 0 0 8px rgba(52, 211, 153, 0.7);
            }
            .bp-cta-inner h2 {
              margin: 0 0 16px 0;
            }
            .bp-cta-inner .subtext {
              max-width: 620px;
              margin: 0 auto 28px;
            }
            @media (max-width: 640px) {
              #contact.cta-sec {
                padding: 36px 14px 56px !important;
              }
              .bp-cta-card {
                padding: 34px 18px;
                border-radius: 16px;
              }
              .bp-cta-hosts {
                margin-bottom: 14px;
              }
              .bp-cta-inner h2 {
                font-size: clamp(24px, 6.8vw, 32px);
                line-height: 1.18;
                margin-bottom: 12px;
              }
              .bp-cta-inner .subtext {
                font-size: 14px;
                line-height: 1.55;
                margin-bottom: 22px;
              }
              .bp-cta-inner .btn {
                width: 100%;
                justify-content: center;
              }
            }
          `,
        }}
      />

      <div className="bp-cta-card">
        <div className="bp-cta-inner">
          <div className="bp-cta-hosts">
            <div className="bp-cta-avatars" aria-hidden="true">
              <span className="bp-cta-avatar">FK</span>
              <span className="bp-cta-avatar alt">TS</span>
            </div>
            <span className="bp-cta-host-txt">Faizan &amp; Talha</span>
            <span className="bp-cta-dot" aria-hidden="true" />
          </div>
          <h2>
            Let&apos;s Scope Your{" "}
            <span className="serif">Next Project.</span>
          </h2>
          <p className="subtext">
            Hop on for 30 minutes to talk through what your clients need, map out timelines, and get a flat partner quote.
          </p>
          <Link href="/book" className="btn btn-primary">
            Schedule a call
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
              <line x1="5" y1="12" x2="19" y2="12" />
              <polyline points="12 5 19 12 12 19" />
            </svg>
          </Link>
        </div>
        <div className="glow-box" aria-hidden="true">
          <div className="glow-layer glow-1"></div>
        </div>
      </div>
    </section>
  );
}
