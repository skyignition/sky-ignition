import Link from "next/link";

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
              Sky Ignition Labs
            </div>
            <p style={{ color: "var(--muted)", fontSize: "14px", lineHeight: 1.6 }}>
              Your invisible white-label engineering pod. High-converting websites, automated booking systems, and AI agents built for agencies worldwide.
            </p>
            <div style={{ marginTop: "14px", display: "flex", flexDirection: "column", gap: "6px", fontSize: "13px", color: "rgba(255,255,255,0.68)" }}>
              <div>
                <strong style={{ color: "#fff", fontWeight: 600 }}>Founders:</strong> Faizan &amp; Talha
              </div>
              <div>
                <strong style={{ color: "#fff", fontWeight: 600 }}>Location:</strong> Karachi, Pakistan
              </div>
            </div>
          </div>

          <div className="footer-cols">
            <div className="footer-col">
              <h4>Navigation</h4>
              <Link href="/">Home</Link>
              <Link href="/security">Security &amp; QA</Link>
              <Link href="/#projects">Case Studies</Link>
              <Link href="/#audit">Free Audit</Link>
            </div>
            <div className="footer-col">
              <h4>Partnerships</h4>
              <Link href="/#solutions">Solutions</Link>
              <Link href="/#comparison">Why Us</Link>
              <Link href="/#faq">FAQ</Link>
              <Link href="/#contact">Book a Call</Link>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <span>© 2026 Sky Ignition Labs. All rights reserved.</span>
          <span>Built in Karachi by Faizan &amp; Talha.</span>
        </div>
      </div>
    </footer>
  );
}
