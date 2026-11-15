export default function CTA() {
  return (
    <section className="cta-sec" id="contact">
      <div className="cta-box">
        <span className="badge">Get Started</span>
        <h2>
          Ready to <span className="serif">dominate</span> your niche?
        </h2>
        <p className="subtext">
          Book a free 15-minute discovery call to see how we can scale your brand&apos;s revenue predictably.
        </p>
        <a href="mailto:hello@conversion.media" className="btn btn-primary">
          Book your free call
          <svg width="18" height="18">
            <use href="#arrow-right" />
          </svg>
        </a>
      </div>
      <div className="glow-box">
        <div className="glow-layer glow-1"></div>
      </div>
    </section>
  );
}
