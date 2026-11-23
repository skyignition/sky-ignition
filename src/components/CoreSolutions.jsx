"use client";

import Link from "next/link";

export default function CoreSolutions() {

  const sharedGradient =
    "radial-gradient(440px 260px at 0% 0%, rgba(255, 69, 51, 0.14) 0%, rgba(20, 20, 24, 0.4) 60%, transparent 100%), #0c0c0e";

  const pillars = [
    {
      number: "01",
      title: "High-Converting Web Experiences & UI/UX",
      pitch:
        "Precision-engineered interfaces with tactile micro-interactions that guide visitors straight to action.",
      icon: (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
          {/* Outer Browser Frame in Crisp White */}
          <rect x="2.5" y="3.5" width="19" height="15" rx="3" stroke="#ffffff" strokeOpacity="0.9" strokeWidth="1.5" fill="rgba(255,255,255,0.03)" />
          <line x1="2.5" y1="8" x2="21.5" y2="8" stroke="rgba(255,255,255,0.22)" strokeWidth="1.2" />
          <circle cx="5.5" cy="5.75" r="0.85" fill="#ff4533" />
          <circle cx="8" cy="5.75" r="0.85" fill="rgba(255,255,255,0.55)" />
          {/* Inner UI Bento Layout */}
          <rect x="5.5" y="10.5" width="6.5" height="5" rx="1.2" fill="rgba(255,69,51,0.16)" stroke="#ff4533" strokeWidth="1.3" />
          <line x1="14.5" y1="11.5" x2="18.5" y2="11.5" stroke="#ffffff" strokeOpacity="0.85" strokeWidth="1.4" strokeLinecap="round" />
          <line x1="14.5" y1="14.5" x2="17" y2="14.5" stroke="rgba(255,255,255,0.45)" strokeWidth="1.4" strokeLinecap="round" />
          {/* Precision Conversion Cursor Overlapping Corner */}
          <path d="M16.5 15.5L21 17.3L18.8 18.4L17.9 20.8L16.5 15.5Z" fill="#ff4533" stroke="#ffffff" strokeWidth="1.1" strokeLinejoin="round" />
        </svg>
      ),
      items: [
        {
          bold: "Custom Next.js & React Builds:",
          text: "Lightning-fast, scalable web applications built from scratch or Figma designs.",
        },
        {
          bold: "Interactive Motion & UI:",
          text: "Smooth micro-interactions and animations using Framer Motion and Tailwind CSS.",
        },
        {
          bold: "Technical SEO & Core Web Vitals:",
          text: "Built-in speed optimization, clean semantic structure, and high-performance scores out of the box.",
        },
      ],
      accentColor: "#ff4533",
      tag: "Click & Convert",
    },
    {
      number: "02",
      title: "AI Agents, Voice Systems & CRM Automation",
      pitch:
        "Help your clients capture, qualify, and close leads 24/7 without lifting a finger, your highest-margin upsell.",
      icon: (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
          {/* Outer Neural Routing Nodes in White */}
          <path d="M12 2.5V5.5M12 18.5V21.5M2.5 12H5.5M18.5 12H21.5" stroke="rgba(255,255,255,0.45)" strokeWidth="1.4" strokeLinecap="round" />
          <circle cx="12" cy="2.5" r="1.2" fill="#ffffff" />
          <circle cx="12" cy="21.5" r="1.2" fill="#ffffff" />
          <circle cx="2.5" cy="12" r="1.2" fill="#ff4533" />
          <circle cx="21.5" cy="12" r="1.2" fill="#ff4533" />
          {/* Central Intelligence Core */}
          <rect x="5.5" y="5.5" width="13" height="13" rx="3.5" fill="rgba(255,255,255,0.04)" stroke="#ffffff" strokeOpacity="0.92" strokeWidth="1.5" />
          {/* Inner Voice & Signal Waveform in Red + White */}
          <line x1="9" y1="10.5" x2="9" y2="13.5" stroke="#ffffff" strokeWidth="1.6" strokeLinecap="round" />
          <line x1="12" y1="8.5" x2="12" y2="15.5" stroke="#ff4533" strokeWidth="1.8" strokeLinecap="round" />
          <line x1="15" y1="10.5" x2="15" y2="13.5" stroke="#ffffff" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      ),
      items: [
        {
          bold: "Intelligent Chat & Voice Agents:",
          text: "Custom-trained AI bots embedded directly into client websites for instant customer support and lead qualification.",
        },
        {
          bold: "Automated Follow-Up Engines:",
          text: "Multi-channel AI workflows that nurture leads and book appointments automatically.",
        },
        {
          bold: "GoHighLevel (GHL) & Booking Architecture:",
          text: "Full GHL sub-account setups, custom pipeline logic, and frictionless calendar/booking integrations.",
        },
      ],
      accentColor: "#ff4533",
      tag: "Highest-Margin Upsell",
    },
    {
      number: "03",
      title: "Custom Software, Portals & Mobile Frontends",
      pitch:
        "When off-the-shelf tools aren't enough, we build tailored applications fitted to your client’s exact operational workflow.",
      icon: (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
          {/* Primary Portal Dashboard Pane */}
          <rect x="2.5" y="3.5" width="14.5" height="13" rx="2.5" fill="rgba(255,255,255,0.03)" stroke="#ffffff" strokeOpacity="0.9" strokeWidth="1.5" />
          <line x1="6" y1="7.5" x2="10" y2="7.5" stroke="#ff4533" strokeWidth="1.6" strokeLinecap="round" />
          <line x1="6" y1="10.5" x2="12.5" y2="10.5" stroke="rgba(255,255,255,0.6)" strokeWidth="1.4" strokeLinecap="round" />
          <line x1="6" y1="13" x2="9.5" y2="13" stroke="rgba(255,255,255,0.35)" strokeWidth="1.4" strokeLinecap="round" />
          {/* Overlapping Mobile / Client Module Card */}
          <rect x="13.5" y="10" width="8" height="10.5" rx="2.2" fill="#0e0e12" stroke="#ff4533" strokeWidth="1.5" />
          <line x1="16" y1="13.2" x2="19" y2="13.2" stroke="#ffffff" strokeWidth="1.4" strokeLinecap="round" />
          <circle cx="17.5" cy="17.5" r="1" fill="#ff4533" />
        </svg>
      ),
      items: [
        {
          bold: "Bespoke CRMs & Client Portals:",
          text: "Custom dashboards, internal tools, and data management systems tailored to any niche.",
        },
        {
          bold: "Cross-Platform Mobile & Web Apps:",
          text: "Responsive frontends paired with rock-solid Node.js, PostgreSQL, or MongoDB backends.",
        },
        {
          bold: "Third-Party API Integrations:",
          text: "Connecting payment gateways, ERPs, and existing software into one unified system.",
        },
      ],
      accentColor: "#ff4533",
      tag: "Full-Stack Custom",
    },
    {
      number: "04",
      title: "Audits, Security & White-Glove Deployment",
      pitch:
        "Ensure every project you hand over to a client is bulletproof, secure, and ready to scale from day one.",
      icon: (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
          {/* Outer Bastion Shield in Crisp White */}
          <path d="M12 2.75L19.5 5.75V11.75C19.5 16.75 16.25 20.35 12 21.75C7.75 20.35 4.5 16.75 4.5 11.75V5.75L12 2.75Z" fill="rgba(255,255,255,0.03)" stroke="#ffffff" strokeOpacity="0.92" strokeWidth="1.5" strokeLinejoin="round" />
          {/* Inner Red Security Core Ring */}
          <circle cx="12" cy="11.75" r="4.2" fill="rgba(255,69,51,0.14)" stroke="#ff4533" strokeWidth="1.4" />
          {/* Crisp White Verification Check */}
          <path d="M10.2 11.8L11.45 13.05L14 10.5" stroke="#ffffff" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      ),
      items: [
        {
          bold: "Codebase & Security Audits:",
          text: "Deep-dive vulnerability checks, performance bottleneck fixes, and AI readiness audits for existing client sites.",
        },
        {
          bold: "End-to-End QA Testing:",
          text: "Rigorous cross-device and functional testing before your client ever sees a staging link.",
        },
        {
          bold: "Seamless Cloud Deployment:",
          text: "Zero-downtime launches and CI/CD pipelines across Vercel, Firebase, and Netlify.",
        },
      ],
      accentColor: "#ff4533",
      tag: "Zero-Risk Delivery",
    },
    {
      number: "05",
      title: "Vibe Code Clean Up & Refactoring",
      pitch:
        "Rescuing messy, fragile AI-generated prototypes into clean, modular, production-grade software.",
      icon: (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
          {/* Crisp White Code Brackets */}
          <path d="M7.5 7.5L3 12L7.5 16.5" stroke="#ffffff" strokeOpacity="0.92" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M16.5 7.5L21 12L16.5 16.5" stroke="#ffffff" strokeOpacity="0.92" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
          {/* Red Diagnostic Refactor Slash + Precision Nodes */}
          <line x1="14" y1="4.5" x2="10" y2="19.5" stroke="#ff4533" strokeWidth="1.7" strokeLinecap="round" />
          <circle cx="14" cy="4.5" r="1.4" fill="#ffffff" stroke="#ff4533" strokeWidth="1.2" />
          <circle cx="10" cy="19.5" r="1.4" fill="#ff4533" />
        </svg>
      ),
      items: [
        {
          bold: "Anti-'Vibe-Code' Diagnostics:",
          text: "Eliminating unhandled edge-cases, memory leaks, and fragile AI blocks that break in production.",
        },
        {
          bold: "Modular Component Architecture:",
          text: "Breaking apart monolithic files into atomic, reusable components with clear state boundaries.",
        },
        {
          bold: "Type Safety & Schema Hardening:",
          text: "Adding strict TypeScript types, Zod API validation, and sanitized inputs to stop crashes.",
        },
      ],
      accentColor: "#ff4533",
      tag: "Codebase Rescue",
    },
    {
      number: "06",
      title: "Legacy to Modern Migrations",
      pitch:
        "Modernizing slow, plugin-bloated WordPress, Shopify, and legacy sites into fast Next.js & headless stacks.",
      icon: (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
          {/* Legacy Ghost Block (Top-Left) */}
          <rect x="2.5" y="3.5" width="7.5" height="7.5" rx="2" stroke="rgba(255,255,255,0.42)" strokeWidth="1.4" strokeDasharray="2.2 2.2" />
          {/* Modern Target Architecture Node (Bottom-Right) in White + Red */}
          <rect x="12.5" y="11.5" width="9" height="9" rx="2.4" fill="rgba(255,69,51,0.14)" stroke="#ffffff" strokeOpacity="0.95" strokeWidth="1.5" />
          <rect x="15.2" y="14.2" width="3.6" height="3.6" rx="0.9" fill="#ff4533" />
          {/* High-Speed Migration Vector Arrow */}
          <path d="M7.5 14.5C7.5 16.5 8.8 17.5 11.2 17.5" stroke="#ff4533" strokeWidth="1.5" strokeLinecap="round" />
          <path d="M13 5.5H17.5C18.6 5.5 19.5 6.4 19.5 7.5V9" stroke="#ff4533" strokeWidth="1.5" strokeLinecap="round" />
          <polyline points="17.5 7.5 19.5 9.5 21.5 7.5" stroke="#ffffff" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      ),
      items: [
        {
          bold: "WordPress & PHP to Next.js:",
          text: "Migrating slow, plugin-heavy sites to sub-second static/SSR builds with 99+ mobile PageSpeed.",
        },
        {
          bold: "Headless E-Commerce & Shopify:",
          text: "Custom high-converting storefronts via Storefront API with instant carts and custom checkouts.",
        },
        {
          bold: "Zero-Downtime Data & SEO Transfer:",
          text: "Preserving 100% of search rankings, 301 redirects, customer records, and product databases.",
        },
      ],
      accentColor: "#ff4533",
      tag: "Tech Modernization",
    },
  ];

  return (
    <section id="solutions" className="solutions-section">
      {/* Scoped CSS for CoreSolutions (SSR rendered to prevent FOUC) */}
      <style
        dangerouslySetInnerHTML={{
          __html: `
        .solutions-section {
          padding-bottom: 24px !important;
        }
        .solutions-section .container {
          max-width: 1280px !important;
        }
        .service-bento-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 22px;
          max-width: 1240px;
          margin: 0 auto 0px;
        }
        @media (max-width: 1040px) {
          .service-bento-grid {
            grid-template-columns: repeat(2, 1fr);
            gap: 18px;
          }
        }
        @media (max-width: 640px) {
          .solutions-section {
            padding-top: 20px !important;
            padding-bottom: 16px !important;
          }
          .service-bento-grid {
            grid-template-columns: 1fr;
            gap: 16px;
            margin-bottom: 0px;
          }
        }
        @media (max-width: 640px) {
          .service-card-lux {
            padding: 24px 20px 22px !important;
            border-radius: 18px !important;
          }
          .card-top-row {
            margin-bottom: 16px !important;
          }
          .card-icon-glass {
            width: 54px !important;
            height: 54px !important;
            border-radius: 14px !important;
            display: flex !important;
            align-items: center !important;
            justify-content: center !important;
          }
          .card-icon-glass > div {
            width: 42px !important;
            height: 42px !important;
            display: flex !important;
            align-items: center !important;
            justify-content: center !important;
          }
          .card-icon-glass svg {
            max-width: 100% !important;
            max-height: 100% !important;
          }
          .card-tag-pill {
            padding: 4px 10px !important;
            font-size: 10px !important;
          }
          .card-body-block {
            margin-bottom: 16px !important;
          }
          .card-main-title {
            font-size: 18px !important;
            line-height: 1.32 !important;
            margin-bottom: 8px !important;
          }
          .card-pitch-copy {
            font-size: 13.5px !important;
            line-height: 1.55 !important;
          }
          .card-expand-bar {
            padding: 8px 12px !important;
            border-radius: 10px !important;
          }
          .card-expand-label {
            font-size: 11.5px !important;
          }
          .card-expand-btn {
            font-size: 10.5px !important;
            padding: 3px 8px !important;
          }
          .card-deliverables-panel {
            padding: 14px 14px !important;
            gap: 10px !important;
            border-radius: 14px !important;
          }
        }
        .service-card-lux {
          position: relative;
          background: ${sharedGradient};
          border: 1px solid rgba(255, 255, 255, 0.08);
          border-radius: 20px;
          padding: 26px 26px 24px;
          display: flex;
          flex-direction: column;
          overflow: hidden;
          transition: all 0.3s cubic-bezier(0.16, 1, 0.3, 1);
          box-shadow: 0 14px 32px rgba(0, 0, 0, 0.45);
          cursor: pointer;
          user-select: none;
        }
        .service-card-lux::before {
          content: '';
          position: absolute;
          inset: 0;
          border-radius: 20px;
          padding: 1px;
          background: linear-gradient(135deg, rgba(255, 255, 255, 0.16) 0%, rgba(255, 255, 255, 0.02) 50%, rgba(255, 255, 255, 0.08) 100%);
          -webkit-mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0);
          mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0);
          -webkit-mask-composite: xor;
          mask-composite: exclude;
          pointer-events: none;
        }
        .service-card-lux:hover {
          transform: translateY(-4px);
          border-color: rgba(255, 255, 255, 0.16);
          box-shadow: 0 20px 45px rgba(0, 0, 0, 0.65);
        }
        .service-card-lux.expanded {
          border-color: rgba(255, 255, 255, 0.22);
        }
        .card-top-row {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-bottom: 18px;
          position: relative;
          z-index: 2;
        }
        .card-icon-glass {
          width: 48px;
          height: 48px;
          border-radius: 13px;
          background: linear-gradient(145deg, rgba(255, 255, 255, 0.07) 0%, rgba(255, 255, 255, 0.02) 100%);
          border: 1px solid rgba(255, 255, 255, 0.13);
          box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.14), 0 4px 12px rgba(0, 0, 0, 0.35);
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
          transition: transform 0.3s ease, border-color 0.3s ease;
        }
        .card-icon-glass svg {
          width: 24px;
          height: 24px;
          flex-shrink: 0;
        }
        .service-card-lux:hover .card-icon-glass {
          transform: scale(1.05);
          border-color: rgba(255, 69, 51, 0.4);
        }
        .card-tag-pill {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          padding: 4px 11px;
          border-radius: 9999px;
          font-size: 10.5px;
          font-weight: 600;
          letter-spacing: 0.04em;
          text-transform: uppercase;
          background: rgba(255, 255, 255, 0.04);
          border: 1px solid rgba(255, 255, 255, 0.08);
          color: rgba(255, 255, 255, 0.85);
        }
        .card-body-block {
          margin-bottom: 18px;
          position: relative;
          z-index: 2;
        }
        .card-main-title {
          font-size: 18.5px;
          font-weight: 600;
          letter-spacing: -0.02em;
          line-height: 1.32;
          color: #ffffff;
          margin-bottom: 8px;
        }
        .card-pitch-copy {
          font-size: 13.8px;
          color: rgba(255, 255, 255, 0.65);
          line-height: 1.58;
          font-weight: 400;
        }
        .card-action-bar {
          margin-top: auto;
          padding-top: 14px;
          display: flex;
          align-items: center;
          position: relative;
          z-index: 2;
        }
        .card-action-link {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          font-size: 13.5px;
          font-weight: 600;
          letter-spacing: -0.01em;
          color: #ff4533;
          text-decoration: none;
          background: transparent;
          border: none;
          padding: 0;
          transition: all 0.2s ease;
        }
        .card-action-link .action-text {
          position: relative;
          padding-bottom: 2px;
          border-bottom: 1.5px solid rgba(255, 69, 51, 0.65);
          transition: border-color 0.2s ease, color 0.2s ease;
        }
        .card-action-link .action-arrow {
          font-size: 14px;
          transition: transform 0.2s ease;
        }
        .card-action-link:hover {
          color: #ff6756;
        }
        .card-action-link:hover .action-text {
          border-color: #ff6756;
        }
        .card-action-link:hover .action-arrow {
          transform: translateX(4px);
        }
      `,
        }}
      />

      <div className="container">
        {/* Section 2 Header */}
        <div className="section-header">
          <span className="badge">END-TO-END FULFILLMENT</span>
          <h2>
            Turnkey Technical Solutions You Can{" "}
            <span className="serif">Confidently Sell</span> to Your Clients.
          </h2>
          <p className="subtext">
            Stop turning down complex client requests. From high-converting web builds to AI automation and custom software, we handle the entire technical lifecycle under your brand: architecture, code, testing, and deployment.
          </p>
        </div>

        {/* 6 Clean Luxury Bento Service Cards */}
        <div className="service-bento-grid">
          {pillars.map((pillar, idx) => {
            return (
              <div
                key={idx}
                className="service-card-lux"
              >
                {/* Top Row: Duo-tone SVG Icon + Metadata Tag */}
                <div className="card-top-row">
                  <div className="card-icon-glass">
                    {pillar.icon}
                  </div>
                  <div className="card-tag-pill">
                    <span>{pillar.tag}</span>
                  </div>
                </div>

                {/* Main Heading Block */}
                <div className="card-body-block">
                  <h3 className="card-main-title">{pillar.title}</h3>
                  <p className="card-pitch-copy">{pillar.pitch}</p>
                </div>

                {/* Direct Redirection Link */}
                <div className="card-action-bar">
                  <Link href="/services" className="card-action-link">
                    <span className="action-text">Explore service</span>
                    <span className="action-arrow">→</span>
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
