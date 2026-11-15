export default function Comparison() {
  return (
    <section id="comparison">
      <div className="container">
        <div className="section-header">
          <span className="badge">Comparison</span>
          <h2>
            What makes us <span className="serif">unique?</span>
          </h2>
          <p className="subtext">
            See how Conversion stacks up against traditional, slow-moving marketing agencies.
          </p>
        </div>

        <div className="comp-grid">
          <div className="comp-card">
            <div className="comp-header" style={{ color: "var(--muted)" }}>
              Other Agencies
            </div>
            <div className="comp-item">✕ Generic, cookie-cutter strategies</div>
            <div className="comp-item">✕ Junior account managers learning on your dime</div>
            <div className="comp-item">✕ Long 6-12 month lock-in contracts</div>
            <div className="comp-item">✕ Slow monthly reporting & vanity metrics</div>
          </div>
          <div className="comp-card highlight">
            <div className="comp-header">
              <svg width="24" height="24">
                <use href="#logo-icon" />
              </svg>
              Conversion
            </div>
            <div className="comp-item">✓ Custom profit-focused scaling systems</div>
            <div className="comp-item">✓ Direct access to senior media buyers</div>
            <div className="comp-item">✓ Flexible, performance-driven partnerships</div>
            <div className="comp-item">✓ Real-time dashboards & net-profit tracking</div>
          </div>
        </div>
      </div>
    </section>
  );
}
