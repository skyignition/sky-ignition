import Link from "next/link";

export default function CTA() {
  return (
    <section className="cta-sec" id="scope" style={{ padding: "56px 24px 80px" }}>
      <style
        dangerouslySetInnerHTML={{
          __html: `
            .home-cta-card {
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
            .home-cta-inner {
              position: relative;
              z-index: 2;
              display: flex;
              flex-direction: column;
              align-items: center;
            }
            .home-cta-inner .badge {
              margin-bottom: 18px;
            }
            .home-cta-inner h2 {
              margin: 0 0 16px 0;
            }
            .home-cta-inner .subtext {
              max-width: 620px;
              margin: 0 auto 28px;
            }
            @media (max-width: 640px) {
              .cta-sec {
                padding: 36px 14px 56px !important;
              }
              .home-cta-card {
                padding: 34px 18px;
                border-radius: 16px;
              }
              .home-cta-inner h2 {
                font-size: clamp(24px, 6.8vw, 32px);
                line-height: 1.18;
                margin-bottom: 12px;
              }
              .home-cta-inner .subtext {
                font-size: 14px;
                line-height: 1.55;
                margin-bottom: 22px;
              }
              .home-cta-inner .btn {
                width: 100%;
                justify-content: center;
              }
            }
          `,
        }}
      />

      <div className="home-cta-card">
        <div className="home-cta-inner">
          <h2>
            Have a client project in mind that goes <span className="serif">beyond these demos?</span>
          </h2>
          <p className="subtext">
            Send your brief and we&apos;ll reply within 24 hours with a clear technical plan, timeline, and flat quote.
          </p>
          <Link href="/book" className="btn btn-primary">
            Scope a project with us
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
