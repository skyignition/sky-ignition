export default function Footer() {
  return (
    <footer>
      <div className="container">
        <div className="footer-top">
          <div className="footer-brand">
            <div style={{ display: "flex", alignItems: "center", gap: "10px", fontSize: "20px", fontWeight: 700 }}>
              <svg width="22" height="22" viewBox="0 0 24 24" className="text-[#ff4533]">
                <use href="#logo-icon" />
              </svg>
              Conversion
            </div>
            <p style={{ color: "var(--muted)", fontSize: "14px", lineHeight: 1.6 }}>
              The performance marketing agency built for modern brands ready to scale profitably with paid advertising.
            </p>
          </div>
          <div className="footer-cols">
            <div className="footer-col">
              <h4>Navigation</h4>
              <a href="#hero">Home</a>
              <a href="#clients">Clients</a>
              <a href="#results">Results</a>
              <a href="#process">Process</a>
            </div>
            <div className="footer-col">
              <h4>Company</h4>
              <a href="#about-us">About Us</a>
              <a href="#comparison">Why Us</a>
              <a href="#faq">FAQ</a>
              <a href="#contact">Contact</a>
            </div>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© 2026 Conversion Agency. All rights reserved.</span>
          <span>Designed for high conversion.</span>
        </div>
      </div>
    </footer>
  );
}
