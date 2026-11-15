"use client";

import { useState } from "react";
import {
  FunnelAuditIcon,
  CampaignSetupIcon,
  MaximizeProfitIcon,
  CustomSoftwareIcon,
} from "./FramerIcons";
import UserSearchIcon from "./UserSearchIcon";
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
      gradient:
        "radial-gradient(circle at 0% 0%, rgba(20, 115, 230, 0.22) 0%, rgba(13, 13, 13, 0) 65%), #0e0e11",
      accentColor: "#ff4533",
      borderColor: "rgba(255, 255, 255, 0.1)",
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
      gradient:
        "radial-gradient(circle at 100% 0%, rgba(255, 69, 51, 0.22) 0%, rgba(13, 13, 13, 0) 65%), #0e0e11",
      accentColor: "#ff4533",
      borderColor: "rgba(255, 255, 255, 0.1)",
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
      gradient:
        "radial-gradient(circle at 0% 100%, rgba(255, 140, 50, 0.22) 0%, rgba(13, 13, 13, 0) 65%), #0e0e11",
      accentColor: "#ff8c32",
      borderColor: "rgba(255, 255, 255, 0.1)",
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
      gradient:
        "radial-gradient(circle at 100% 100%, rgba(56, 189, 248, 0.22) 0%, rgba(13, 13, 13, 0) 65%), #0e0e11",
      accentColor: "#38bdf8",
      borderColor: "rgba(255, 255, 255, 0.1)",
      tag: "Zero-Risk Delivery",
    },
  ];

  const techStack = [
    {
      category: "Core Frontend",
      techs: ["Next.js", "React.js", "TypeScript", "JavaScript (ES6+)"],
    },
    {
      category: "Styling & Motion",
      techs: ["Tailwind CSS", "Framer Motion", "Shadcn UI", "Vanilla CSS"],
    },
    {
      category: "Backend & Database",
      techs: ["Node.js", "Express", "PostgreSQL", "MongoDB", "Firebase"],
    },
    {
      category: "CRM & AI Ops",
      techs: ["GoHighLevel (GHL)", "Custom AI Chat & Voice Agents", "Webhook Automations"],
    },
    {
      category: "DevOps & Cloud",
      techs: ["Git / GitHub", "Vercel", "Netlify", "End-to-End QA"],
    },
  ];

  return (
    <section id="solutions" className="solutions-section">
      {/* Scoped CSS for CoreSolutions (SSR rendered to prevent FOUC) */}
      <style
        dangerouslySetInnerHTML={{
          __html: `
        .service-bento-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 24px;
          max-width: 1100px;
          margin: 0 auto 56px;
        }
        @media (max-width: 860px) {
          .service-bento-grid {
            grid-template-columns: 1fr;
            gap: 20px;
          }
        }
        .service-card-lux {
          position: relative;
          background: #0d0d0d;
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
        .service-card-lux:hover {
          transform: translateY(-4px);
          border-color: rgba(255, 255, 255, 0.16);
          background: #101010;
          box-shadow: 0 20px 45px rgba(0, 0, 0, 0.65);
        }
        .service-card-lux.expanded {
          border-color: rgba(255, 255, 255, 0.22);
          background: #111111;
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
          background: #090909;
          border: 1px solid rgba(255, 255, 255, 0.05);
          border-radius: 16px;
          padding: 16px 18px;
          display: flex;
          flex-direction: column;
          gap: 12px;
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
        .tech-variations-wrap {
          max-width: 1100px;
          margin: 0 auto 64px;
        }
        .tech-var-label {
          display: flex;
          align-items: center;
          gap: 14px;
          margin: 48px 0 24px;
        }
        .tech-var-pill {
          font-family: monospace;
          font-size: 11px;
          font-weight: 700;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          color: #ff4533;
          background: rgba(255, 69, 51, 0.1);
          border: 1px solid rgba(255, 69, 51, 0.25);
          padding: 5px 12px;
          border-radius: 999px;
          white-space: nowrap;
        }
        .tech-var-line {
          height: 1px;
          flex: 1;
          background: rgba(255, 255, 255, 0.08);
        }
        /* Tech Stack Variation 1: Borderless Open Table (No Cards) */
        .tech-open-table {
          width: 100%;
          border-top: 1px solid rgba(255, 255, 255, 0.12);
        }
        .tech-open-row {
          display: grid;
          grid-template-columns: 240px 1fr;
          gap: 32px;
          padding: 22px 12px;
          border-bottom: 1px solid rgba(255, 255, 255, 0.08);
          align-items: center;
        }
        @media (max-width: 768px) {
          .tech-open-row {
            grid-template-columns: 1fr;
            gap: 10px;
          }
        }
        .tech-open-cat {
          font-size: 15px;
          font-weight: 500;
          color: rgba(255, 255, 255, 0.48);
          letter-spacing: -0.01em;
        }
        .tech-open-items {
          display: flex;
          flex-wrap: wrap;
          align-items: center;
          gap: 12px 28px;
        }
        .tech-open-item {
          font-size: 16.5px;
          font-weight: 500;
          color: #ffffff;
          letter-spacing: -0.015em;
          display: inline-flex;
          align-items: center;
          gap: 8px;
        }
        .tech-open-dot {
          width: 5px;
          height: 5px;
          border-radius: 50%;
          background: #ff4533;
        }
        /* Tech Stack Variation 2: Editorial Paragraph with Highlighted Words */
        .tech-editorial-box {
          max-width: 960px;
          margin: 0 auto;
          padding: 12px 0;
        }
        .tech-editorial-p {
          font-size: clamp(21px, 2.5vw, 31px);
          font-weight: 400;
          line-height: 1.52;
          letter-spacing: -0.025em;
          color: rgba(255, 255, 255, 0.4);
        }
        .tech-editorial-p .hl-w {
          color: #ffffff;
          font-weight: 500;
        }
        .tech-editorial-p .hl-c {
          color: #ff4533;
          font-family: var(--font-serif), 'Instrument Serif', serif;
          font-style: italic;
          font-size: 1.12em;
          font-weight: 400;
          padding: 0 3px;
        }
        .tech-editorial-p .hl-tag {
          display: inline-block;
          color: #ffffff;
          font-weight: 500;
          background: rgba(255, 255, 255, 0.06);
          border: 1px solid rgba(255, 255, 255, 0.12);
          border-radius: 8px;
          padding: 0px 10px;
          margin: 0 2px;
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

        {/* Section 4: Scope-Flex Bridge */}
        <div className="scope-flex-banner">
          <div className="scope-flex-content">
            <div className="scope-tag">SCOPE-FLEX BRIDGE</div>
            <h3 className="scope-title">
              Have a custom client request that doesn&apos;t fit a neat box?
            </h3>
            <p className="scope-text">
              Whether you need a rapid 48-hour landing page build, a legacy codebase rescue, or a dedicated white-label engineering pod for ongoing retainers, <strong>send us the brief.</strong> If it lives in the modern web or AI ecosystem, we’ll scope it within 24 hours.
            </p>
            <div className="scope-action">
              <a href="#contact" className="btn btn-primary scope-btn">
                Scope a Project With Us
                <svg width="18" height="18" viewBox="0 0 256 256" fill="currentColor">
                  <use href="#arrow-right" />
                </svg>
              </a>
            </div>
          </div>
          <div className="scope-glow"></div>
        </div>
      </div>
    </section>
  );
}
