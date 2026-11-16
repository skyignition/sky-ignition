export default function CTA() {
  return (
    <section className="cta-sec" id="contact">
      <div className="cta-box">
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
    </section>
  );
}
