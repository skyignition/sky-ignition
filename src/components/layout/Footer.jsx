import Link from "next/link";

const SOCIALS = [
  {
    name: "GitHub",
    href: "https://github.com/skyignition",
    icon: (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
        <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
        <path d="M9 18c-4.51 2-5-2-7-2" />
      </svg>
    ),
  },
  {
    name: "LinkedIn",
    href: "https://www.linkedin.com/in/sky-ignition-labs",
    icon: (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
        <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
        <rect width="4" height="12" x="2" y="9" />
        <circle cx="4" cy="4" r="2" />
      </svg>
    ),
  },
  {
    name: "X",
    href: "https://x.com/skyignitionlabs",
    icon: (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
        <path d="M4 4l11.733 16h4.267l-11.733 -16z" />
        <path d="M4 20l6.768 -6.768m2.46 -2.46l6.772 -6.772" />
      </svg>
    ),
  },
  {
    name: "Instagram",
    href: "https://www.instagram.com/skyignitionlabs/",
    icon: (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
        <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
        <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
        <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
      </svg>
    ),
  },
  {
    name: "Facebook",
    href: "https://www.facebook.com/skyignitionlabs",
    icon: (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
        <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
      </svg>
    ),
  },
];

export default function Footer() {
  return (
    <footer>
      <style
        dangerouslySetInnerHTML={{
          __html: `
            .footer-socials {
              display: flex;
              align-items: center;
              gap: 10px;
              margin-top: 16px;
              flex-wrap: wrap;
            }
            .footer-social-btn,
            .footer-social-btn:visited {
              width: 38px;
              height: 38px;
              border-radius: 10px;
              background: #121216;
              border: 1px solid #2a2a32;
              color: #e4e4e7;
              opacity: 1;
              filter: none;
              display: inline-flex;
              align-items: center;
              justify-content: center;
              text-decoration: none;
              flex-shrink: 0;
              transition: background-color 0.2s ease, border-color 0.2s ease, color 0.2s ease, transform 0.2s ease, box-shadow 0.2s ease;
            }
            .footer-social-btn svg {
              width: 16px;
              height: 16px;
              display: block;
            }
            .footer-social-btn:hover {
              background: #ff4533;
              border-color: #ff4533;
              color: #ffffff;
              transform: translateY(-2px);
              box-shadow: 0 6px 18px rgba(255, 69, 51, 0.35);
            }
            .footer-legal-link {
              color: rgba(255, 255, 255, 0.6);
              text-decoration: none;
              transition: color 0.18s ease;
            }
            .footer-legal-link:hover {
              color: #ffffff;
            }
            .footer-bottom-links {
              display: inline-flex;
              align-items: center;
              gap: 16px;
              flex-wrap: wrap;
            }
            @media (max-width: 640px) {
              .footer-bottom {
                flex-direction: column;
                align-items: center;
                justify-content: center;
                text-align: center;
                gap: 10px;
              }
              .footer-bottom-links {
                justify-content: center;
                text-align: center;
                gap: 10px 16px;
              }
            }
          `,
        }}
      />

      <div className="container">
        <div className="footer-top">
          <div className="footer-brand">
            <div style={{ display: "flex", alignItems: "center", gap: "10px", fontSize: "20px", fontWeight: 700 }}>
              <svg width="22" height="22" viewBox="0 0 24 24" className="text-[#ff4533]" aria-hidden="true" focusable="false">
                <use href="#logo-icon" />
              </svg>
              Sky Ignition Labs
            </div>
            <p style={{ color: "var(--muted)", fontSize: "14px", lineHeight: 1.6 }}>
              Your behind-the-scenes white-label engineering partner. Fast websites, booking systems, and AI agents built for agencies worldwide.
            </p>
            <div style={{ marginTop: "14px", display: "flex", flexDirection: "column", gap: "6px", fontSize: "13px", color: "rgba(255,255,255,0.68)" }}>
              <div>
                <strong style={{ color: "#fff", fontWeight: 600 }}>Founders:</strong> Faizan &amp; Talha
              </div>
              <div>
                <strong style={{ color: "#fff", fontWeight: 600 }}>Location:</strong> Karachi, Pakistan
              </div>
            </div>

            <div className="footer-socials">
              {SOCIALS.map((s) => (
                <a
                  key={s.name}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.name}
                  title={s.name}
                  className="footer-social-btn"
                >
                  <span aria-hidden="true" style={{ display: "inline-flex" }}>{s.icon}</span>
                </a>
              ))}
            </div>
          </div>

          <div className="footer-cols">
            <nav className="footer-col" aria-labelledby="footer-nav-heading">
              <p id="footer-nav-heading" className="footer-col-title">Navigation</p>
              <Link href="/">Home</Link>
              <Link href="/about">About Us</Link>
              <Link href="/services">Services</Link>
              <Link href="/security">Security &amp; QA</Link>
              <Link href="/#projects">Case Studies</Link>
              <Link href="/#audit">Free Audit</Link>
            </nav>
            <nav className="footer-col" aria-labelledby="footer-partnerships-heading">
              <p id="footer-partnerships-heading" className="footer-col-title">Partnerships</p>
              <Link href="/#solutions">Solutions</Link>
              <Link href="/#comparison">Why Us</Link>
              <Link href="/faq">FAQs</Link>
              <Link href="/book">Book a Call</Link>
            </nav>
          </div>
        </div>

        <div className="footer-bottom">
          <span>© 2026 Sky Ignition Labs. All rights reserved.</span>
          <span className="footer-bottom-links">
            <Link href="/privacy-policy" className="footer-legal-link">
              Privacy Policy
            </Link>
            <Link href="/terms" className="footer-legal-link">
              Terms &amp; Conditions
            </Link>
            <span>Built in Karachi by Faizan &amp; Talha.</span>
          </span>
        </div>
      </div>
    </footer>
  );
}
