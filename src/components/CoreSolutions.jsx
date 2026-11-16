"use client";

import { useState } from "react";
import {
  CustomSoftwareIcon,
} from "./FramerIcons";
import {
  WebExperiencesIcon,
  AiBotIcon,
  SecurityShieldIcon,
} from "./AnimatedFramerSvgs";

export default function CoreSolutions() {
  const [expandedCard, setExpandedCard] = useState(null);

  const toggleCard = (idx) => {
    setExpandedCard(expandedCard === idx ? null : idx);
  };

  const sharedGradient =
    "radial-gradient(440px 260px at 0% 0%, rgba(255, 69, 51, 0.14) 0%, rgba(20, 20, 24, 0.4) 60%, transparent 100%), #0c0c0e";

  const pillars = [
    {
      number: "01",
      title: "High-Converting Web Experiences & UI/UX",
      pitch:
        "Precision-engineered interfaces with tactile micro-interactions that guide visitors straight to action.",
      icon: <WebExperiencesIcon className="w-16 h-16" />,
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
      icon: <AiBotIcon className="w-16 h-16" />,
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
      icon: <CustomSoftwareIcon className="w-16 h-16" />,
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
      icon: <SecurityShieldIcon className="w-16 h-16" />,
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
        .service-bento-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 24px;
          max-width: 1100px;
          margin: 0 auto 0px;
        }
        @media (max-width: 860px) {
          .solutions-section {
            padding-top: 20px !important;
            padding-bottom: 16px !important;
          }
          .service-bento-grid {
            grid-template-columns: 1fr;
            gap: 18px;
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
          border-radius: 22px;
          padding: 34px 30px;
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
          border-radius: 22px;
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
          margin-bottom: 22px;
          position: relative;
          z-index: 2;
        }
        .card-icon-glass {
          width: 64px;
          height: 64px;
          border-radius: 16px;
          background: rgba(255, 255, 255, 0.03);
          border: 1px solid rgba(255, 255, 255, 0.08);
          display: flex;
          align-items: center;
          justify-content: center;
          transition: transform 0.3s ease;
        }
        .service-card-lux:hover .card-icon-glass {
          transform: scale(1.05);
        }
        .card-tag-pill {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          padding: 5px 12px;
          border-radius: 9999px;
          font-size: 11px;
          font-weight: 600;
          letter-spacing: 0.04em;
          text-transform: uppercase;
          background: rgba(255, 255, 255, 0.04);
          border: 1px solid rgba(255, 255, 255, 0.08);
          color: rgba(255, 255, 255, 0.85);
        }
        .card-body-block {
          margin-bottom: 20px;
          position: relative;
          z-index: 2;
        }
        .card-main-title {
          font-size: 20px;
          font-weight: 600;
          letter-spacing: -0.02em;
          line-height: 1.3;
          color: #ffffff;
          margin-bottom: 10px;
        }
        .card-pitch-copy {
          font-size: 14.5px;
          color: rgba(255, 255, 255, 0.65);
          line-height: 1.6;
          font-weight: 400;
        }
        .card-expand-bar {
          margin-top: auto;
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 10px 14px;
          border-radius: 12px;
          background: rgba(255, 255, 255, 0.03);
          border: 1px solid rgba(255, 255, 255, 0.06);
          position: relative;
          z-index: 2;
          transition: all 0.25s ease;
        }
        .service-card-lux:hover .card-expand-bar {
          background: rgba(255, 255, 255, 0.06);
          border-color: rgba(255, 255, 255, 0.12);
        }
        .card-expand-label {
          font-size: 12.5px;
          font-weight: 500;
          color: rgba(255, 255, 255, 0.75);
        }
        .card-expand-btn {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          font-size: 11.5px;
          font-weight: 600;
          padding: 4px 10px;
          border-radius: 8px;
          background: rgba(255, 255, 255, 0.06);
          border: 1px solid rgba(255, 255, 255, 0.1);
          color: #fff;
          transition: all 0.25s ease;
        }
        .service-card-lux.expanded .card-expand-btn {
          background: #ff4533;
          border-color: #ff4533;
          color: #ffffff;
          box-shadow: 0 4px 12px rgba(255, 69, 51, 0.35);
        }
        .card-chevron {
          transition: transform 0.3s cubic-bezier(0.16, 1, 0.3, 1);
        }
        .service-card-lux.expanded .card-chevron {
          transform: rotate(180deg);
        }
        .card-drawer-collapse {
          display: grid;
          grid-template-rows: 0fr;
          transition: grid-template-rows 0.35s cubic-bezier(0.16, 1, 0.3, 1);
          position: relative;
          z-index: 2;
        }
        .card-drawer-collapse.open {
          grid-template-rows: 1fr;
        }
        .card-drawer-inner {
          min-height: 0;
          overflow: hidden;
          padding-top: 16px;
        }
        .card-deliverables-panel {
          background: rgba(0, 0, 0, 0.45);
          border: 1px solid rgba(255, 255, 255, 0.06);
          border-radius: 16px;
          padding: 16px 18px;
          display: flex;
          flex-direction: column;
          gap: 12px;
          backdrop-filter: blur(10px);
        }
        .drawer-header {
          font-size: 10px;
          font-weight: 700;
          letter-spacing: 0.08em;
          color: rgba(255, 255, 255, 0.4);
          text-transform: uppercase;
          padding-bottom: 6px;
          border-bottom: 1px solid rgba(255, 255, 255, 0.05);
        }
        .drawer-row {
          display: flex;
          align-items: flex-start;
          gap: 10px;
        }
        .drawer-dot {
          width: 6px;
          height: 6px;
          border-radius: 50%;
          margin-top: 5px;
          flex-shrink: 0;
        }
        .drawer-title {
          font-size: 13px;
          font-weight: 600;
          color: #ffffff;
          line-height: 1.35;
          margin-bottom: 2px;
        }
        .drawer-desc {
          font-size: 12px;
          color: rgba(255, 255, 255, 0.55);
          line-height: 1.45;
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

        {/* 4 Clean Luxury Bento Service Cards */}
        <div className="service-bento-grid">
          {pillars.map((pillar, idx) => {
            const isExpanded = expandedCard === idx;
            return (
              <div
                key={idx}
                onClick={() => toggleCard(idx)}
                className={`service-card-lux ${isExpanded ? "expanded" : ""}`}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    toggleCard(idx);
                  }
                }}
              >
                {/* Top Row: Animated Framer SVG Icon + Metadata Tag */}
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

                {/* Interactive Click-to-Expand Bar */}
                <div className="card-expand-bar">
                  <span className="card-expand-label">
                    {isExpanded ? "Hide deliverable details" : "View deliverables & capabilities"}
                  </span>
                  <div className="card-expand-btn">
                    <span>{isExpanded ? "Close" : "Expand"}</span>
                    <svg
                      width="12"
                      height="12"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="card-chevron"
                    >
                      <polyline points="6 9 12 15 18 9" />
                    </svg>
                  </div>
                </div>

                {/* Smooth Animated Accordion Drawer */}
                <div className={`card-drawer-collapse ${isExpanded ? "open" : ""}`}>
                  <div className="card-drawer-inner">
                    <div className="card-deliverables-panel">
                      <div className="drawer-header">WHAT WE DELIVER &amp; ENGINEER</div>
                      {pillar.items.map((item, i) => (
                        <div key={i} className="drawer-row">
                          <div
                            className="drawer-dot"
                            style={{ backgroundColor: pillar.accentColor }}
                          />
                          <div>
                            <div className="drawer-title">{item.bold.replace(/:$/, "")}</div>
                            <div className="drawer-desc">{item.text}</div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
