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
              .home-cta-card {
                padding: 38px 20px;
                border-radius: 16px;
              }
            }
          `,
        }}
      />

      <div className="home-cta-card">
        <div className="home-cta-inner">
          <span className="badge">SCOPE-FLEX BRIDGE</span>
          <h2>
            Have a custom client request that <span className="serif">doesn&apos;t fit a neat box?</span>
          </h2>
          <p className="subtext">
            Whether you need a rapid 48-hour landing page build, a legacy codebase rescue, or a dedicated white-label engineering pod for ongoing retainers, <strong>send us the brief.</strong> If it lives in the modern web or AI ecosystem, we’ll scope it within 24 hours.
          </p>
          <a href="mailto:hello@skyignitionlabs.com" className="btn btn-primary">
            Scope a project with us
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
              <line x1="5" y1="12" x2="19" y2="12" />
              <polyline points="12 5 19 12 12 19" />
            </svg>
          </a>
        </div>
        <div className="glow-box">
          <div className="glow-layer glow-1"></div>
        </div>
      </div>
    </section>
  );
}
