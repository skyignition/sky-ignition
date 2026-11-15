import {
  FunnelAuditIcon,
  CampaignSetupIcon,
  MaximizeProfitIcon,
  CustomSoftwareIcon,
} from "./FramerIcons";
import UserSearchIcon from "./UserSearchIcon";

export default function CoreSolutions() {
  const pillars = [
    {
      number: "01",
      title: "High-Converting Web Experiences & UI/UX",
      pitch:
        "We don’t just write code; we build fast, animated, conversion-engineered websites that make your agency look world-class.",
      icon: <CampaignSetupIcon className="w-16 h-16" />,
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
      accentColor: "#3b82f6",
      borderColor: "rgba(255, 255, 255, 0.1)",
      tag: "Conversion & Speed",
    },
    {
      number: "02",
      title: "AI Agents, Voice Systems & CRM Automation",
      pitch:
        "Help your clients capture, qualify, and close leads 24/7 without lifting a finger—your highest-margin upsell.",
      icon: <MaximizeProfitIcon className="w-16 h-16" />,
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
      icon: <UserSearchIcon className="w-16 h-16" />,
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
      <div className="container">
        {/* Section 2 Header */}
        <div className="section-header">
          <span className="badge">END-TO-END FULFILLMENT</span>
          <h2>
            Turnkey Technical Solutions You Can{" "}
            <span className="serif">Confidently Sell</span> to Your Clients.
          </h2>
          <p className="subtext">
            Stop turning down complex client requests. From high-converting web builds to AI automation and custom software, we handle the entire technical lifecycle under your brand—architecture, code, testing, and deployment.
          </p>
        </div>

        {/* Clean, Vector-Icon Cards Grid (No Photography / Zero Clutter) */}
        <div className="pillars-grid">
          {pillars.map((pillar, idx) => (
            <div
              key={idx}
              className="pillar-card group"
              style={{
                background: pillar.gradient,
                borderColor: pillar.borderColor,
              }}
            >
              {/* Top Row: Custom Framer Vector Icon + Tag */}
              <div className="pillar-header-clean">
                <div className="pillar-icon-box">
                  {pillar.icon}
                </div>
                <div className="flex flex-col items-end gap-2">
                  <span className="pillar-tag">{pillar.tag}</span>
                  <span className="pillar-number">{pillar.number}</span>
                </div>
              </div>

              {/* Title & Pitch */}
              <h3 className="pillar-title">{pillar.title}</h3>
              <p className="pillar-pitch">{pillar.pitch}</p>

              <div className="pillar-divider"></div>

              {/* Structured Deliverables */}
              <ul className="pillar-list">
                {pillar.items.map((item, i) => (
                  <li key={i} className="pillar-item">
                    <span className="pillar-check">✦</span>
                    <span>
                      <strong>{item.bold}</strong> {item.text}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Section 3: Tech Stack Bento Strip */}
        <div className="tech-stack-box">
          <div className="tech-header text-center">
            <span className="badge mb-2">BATTLE-TESTED ARCHITECTURE</span>
            <h3 className="tech-title">Built on Modern, Battle-Tested Architecture</h3>
            <p className="tech-subtext">
              Clean, documented, and scalable codebases your team—or your client&apos;s future in-house engineers—will actually love working with.
            </p>
          </div>

          <div className="tech-bento-grid">
            {techStack.map((stack, idx) => (
              <div key={idx} className="tech-bento-row">
                <div className="tech-cat-label">{stack.category}</div>
                <div className="tech-pills-wrap">
                  {stack.techs.map((t, ti) => (
                    <span key={ti} className="tech-pill">
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Section 4: Scope-Flex Bridge */}
        <div className="scope-flex-banner">
          <div className="scope-flex-content">
            <div className="scope-tag">SCOPE-FLEX BRIDGE</div>
            <h3 className="scope-title">
              Have a custom client request that doesn&apos;t fit a neat box?
            </h3>
            <p className="scope-text">
              Whether you need a rapid 48-hour landing page build, a legacy codebase rescue, or a dedicated white-label engineering pod for ongoing retainers—<strong>send us the brief.</strong> If it lives in the modern web or AI ecosystem, we’ll scope it within 24 hours.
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
