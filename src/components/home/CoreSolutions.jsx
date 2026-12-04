import Link from "next/link";
import SpotlightCard from "@/components/ui/SpotlightCard";

const PILLARS = [
  {
    number: "01",
    slug: "web-experiences-ui-ux",
    title: "High-Converting Web Experiences & UI/UX",
    pitch:
      "Fast, responsive websites and landing pages built to turn visitors into leads.",
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <rect x="2.5" y="3" width="19" height="18" rx="3.5" stroke="#ffffff" strokeWidth="1.8" />
        <line x1="11.5" y1="3" x2="11.5" y2="21" stroke="#ffffff" strokeOpacity="0.35" strokeWidth="1.6" />
        <line x1="11.5" y1="12" x2="21.5" y2="12" stroke="#ffffff" strokeOpacity="0.35" strokeWidth="1.6" />
        <rect x="5" y="6" width="4" height="12" rx="1.2" fill="#ff4533" />
      </svg>
    ),
  },
  {
    number: "02",
    slug: "ai-agents-voice-crm",
    title: "AI Agents, Voice Systems & CRM Automation",
    pitch:
      "Custom agents that answer inquiries, update CRMs, and book client calls around the clock.",
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <line x1="3.5" y1="10" x2="3.5" y2="14" stroke="#ffffff" strokeOpacity="0.55" strokeWidth="2.1" strokeLinecap="round" />
        <line x1="7.75" y1="7" x2="7.75" y2="17" stroke="#ffffff" strokeWidth="2.1" strokeLinecap="round" />
        <line x1="12" y1="3.5" x2="12" y2="20.5" stroke="#ff4533" strokeWidth="2.3" strokeLinecap="round" />
        <line x1="16.25" y1="7" x2="16.25" y2="17" stroke="#ffffff" strokeWidth="2.1" strokeLinecap="round" />
        <line x1="20.5" y1="10" x2="20.5" y2="14" stroke="#ffffff" strokeOpacity="0.55" strokeWidth="2.1" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    number: "03",
    slug: "custom-software-portals",
    title: "Custom Software, Portals & Mobile Frontends",
    pitch:
      "Built from scratch for complex workflows and cases that standard SaaS tools can't handle.",
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path d="M12 2.8L21 7.6L12 12.4L3 7.6L12 2.8Z" fill="rgba(255,69,51,0.28)" stroke="#ff4533" strokeWidth="1.85" strokeLinejoin="round" />
        <path d="M3 12.6L12 17.4L21 12.6" stroke="#ffffff" strokeWidth="1.85" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M3 17L12 21.5L21 17" stroke="#ffffff" strokeOpacity="0.45" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    number: "04",
    slug: "audits-security-deployment",
    title: "Audits, Security & White-Glove Deployment",
    pitch:
      "We handle QA testing, vulnerability fixes, and production hosting so you never sweat a client launch.",
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path d="M12 2.5L20 5.6V11.8C20 16.8 16.6 20.5 12 22C7.4 20.5 4 16.8 4 11.8V5.6L12 2.5Z" stroke="#ffffff" strokeWidth="1.85" strokeLinejoin="round" />
        <path d="M12 2.5L20 5.6V11.8C20 16.8 16.6 20.5 12 22V2.5Z" fill="rgba(255,69,51,0.22)" />
        <path d="M8.8 12.2L11.1 14.5L15.6 9.6" stroke="#ff4533" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    number: "05",
    slug: "vibe-code-cleanup",
    title: "Vibe Code Clean Up & Refactoring",
    pitch:
      "Fixing messy code, broken auth, and fragile databases in AI-built apps so they hold up in production.",
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path d="M7.5 6.5L2.5 12L7.5 17.5" stroke="#ffffff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M16.5 6.5L21.5 12L16.5 17.5" stroke="#ffffff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        <line x1="14.2" y1="4.5" x2="9.8" y2="19.5" stroke="#ff4533" strokeWidth="2.2" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    number: "06",
    slug: "legacy-migrations",
    title: "Legacy to Modern Migrations",
    pitch:
      "Rebuild bloated WordPress and Shopify sites on Next.js to boost speed and Core Web Vitals.",
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path d="M4 17V18.5C4 19.6 4.9 20.5 6 20.5H18C19.1 20.5 20 19.6 20 18.5V15" stroke="#ffffff" strokeOpacity="0.45" strokeWidth="1.9" strokeLinecap="round" />
        <path d="M6.5 15.5L18.5 3.5" stroke="#ff4533" strokeWidth="2.2" strokeLinecap="round" />
        <path d="M11 3.5H18.5V11" stroke="#ffffff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
];

export default function CoreSolutions() {
  return (
    <section id="solutions" className="solutions-section">
      <style
        dangerouslySetInnerHTML={{
          __html: `
        .solutions-section {
          position: relative;
          overflow: hidden;
          padding-bottom: 32px !important;
        }
        .solutions-section .container {
          position: relative;
          z-index: 2;
          max-width: 1280px !important;
        }
        .cs-ambient-orbs {
          position: absolute;
          inset: 0;
          pointer-events: none;
          z-index: 0;
          overflow: hidden;
          display: flex;
          align-items: center;
          justify-content: center;
        }
        .cs-orb {
          position: absolute;
          border-radius: 50%;
          filter: blur(120px);
        }
        .cs-orb-blue {
          width: 980px;
          height: 540px;
          top: 52%;
          left: 50%;
          transform: translate(-50%, -50%);
          background: radial-gradient(ellipse at center, rgba(56, 189, 248, 0.14) 0%, rgba(37, 99, 235, 0.06) 46%, transparent 74%);
          animation: csOrbBreatheBlue 14s ease-in-out infinite alternate;
        }
        .cs-orb-indigo {
          width: 780px;
          height: 440px;
          top: 48%;
          left: 50%;
          transform: translate(-50%, -50%);
          background: radial-gradient(ellipse at center, rgba(99, 102, 241, 0.12) 0%, rgba(56, 189, 248, 0.04) 50%, transparent 74%);
          animation: csOrbBreatheIndigo 18s ease-in-out infinite alternate;
        }
        .cs-orb-red {
          width: 680px;
          height: 360px;
          top: 54%;
          left: 50%;
          transform: translate(-50%, -50%);
          background: radial-gradient(ellipse at center, rgba(255, 69, 51, 0.08) 0%, transparent 70%);
          animation: csOrbBreatheRed 16s ease-in-out infinite alternate;
        }
        @keyframes csOrbBreatheBlue {
          0% { transform: translate(-50%, -50%) scale(0.96); opacity: 0.85; }
          100% { transform: translate(-50%, -50%) scale(1.06); opacity: 1; }
        }
        @keyframes csOrbBreatheIndigo {
          0% { transform: translate(-50%, -50%) scale(1.04); opacity: 0.8; }
          100% { transform: translate(-50%, -50%) scale(0.95); opacity: 1; }
        }
        @keyframes csOrbBreatheRed {
          0% { transform: translate(-50%, -50%) scale(0.95); opacity: 0.75; }
          100% { transform: translate(-50%, -50%) scale(1.05); opacity: 1; }
        }
        .cs-action-link {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          font-size: 13px;
          font-weight: 500;
          color: rgba(255, 255, 255, 0.72);
          text-decoration: none;
          transition: color 0.2s ease;
        }
        .cs-action-link::after {
          content: "";
          position: absolute;
          inset: 0;
          z-index: 4;
        }
        .cs-action-arrow {
          display: inline-block;
          transition: transform 0.2s ease;
        }
        .cs-card-monolith:hover .cs-action-link {
          color: #ffffff;
        }
        .cs-card-monolith:hover .cs-action-arrow {
          transform: translateX(4px);
          color: #ff4533;
        }
        .cs-grid-monolith {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 20px;
          max-width: 1200px;
          margin: 0 auto;
        }
        .cs-card-monolith {
          --mx: 50%;
          --my: 50%;
          position: relative;
          background: linear-gradient(180deg, rgba(16, 18, 26, 0.78) 0%, rgba(9, 10, 14, 0.9) 100%);
          backdrop-filter: blur(16px);
          -webkit-backdrop-filter: blur(16px);
          border: 1px solid rgba(255, 255, 255, 0.08);
          box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.07), 0 12px 32px rgba(0, 0, 0, 0.42);
          border-radius: 12px;
          padding: 30px 26px 24px;
          display: flex;
          flex-direction: column;
          overflow: hidden;
          cursor: pointer;
          transition: border-color 0.28s ease, background 0.28s ease, transform 0.28s cubic-bezier(0.16, 1, 0.3, 1), box-shadow 0.28s ease;
        }
        .cs-card-monolith::after {
          content: "";
          position: absolute;
          left: 0;
          top: 0;
          width: 240px;
          height: 240px;
          border-radius: 50%;
          background: conic-gradient(red 0deg, #ff001a 55deg, #00a6ff 107deg, #4797ff 162deg, #04f 252deg, #ff8000 306deg, red 360deg);
          filter: blur(62px);
          transform: translate3d(var(--mx), var(--my), 0) translate(-50%, -50%);
          opacity: 0;
          pointer-events: none;
          z-index: 0;
          transition: opacity 0.35s ease;
        }
        .cs-card-monolith > *:not(.mono-corner):not(.mono-watermark) {
          position: relative;
          z-index: 1;
        }
        .cs-card-monolith:hover {
          background: linear-gradient(180deg, rgba(18, 20, 28, 0.88) 0%, rgba(10, 11, 16, 0.95) 100%);
          border-color: rgba(255, 255, 255, 0.2);
          box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.14), 0 18px 40px rgba(0, 0, 0, 0.55);
          transform: translateY(-4px);
        }
        .cs-card-monolith:hover::after {
          opacity: 0.32;
        }
        .mono-corner {
          position: absolute;
          width: 9px;
          height: 9px;
          pointer-events: none;
          opacity: 0;
          transition: opacity 0.25s ease;
          z-index: 3;
        }
        .mono-corner.tl {
          top: -1px;
          left: -1px;
          border-top: 1.5px solid #ff4533;
          border-left: 1.5px solid #ff4533;
          border-top-left-radius: 12px;
        }
        .mono-corner.tr {
          top: -1px;
          right: -1px;
          border-top: 1.5px solid rgba(56, 189, 248, 0.75);
          border-right: 1.5px solid rgba(56, 189, 248, 0.75);
          border-top-right-radius: 12px;
        }
        .mono-corner.bl {
          bottom: -1px;
          left: -1px;
          border-bottom: 1.5px solid rgba(56, 189, 248, 0.75);
          border-left: 1.5px solid rgba(56, 189, 248, 0.75);
          border-bottom-left-radius: 12px;
        }
        .mono-corner.br {
          bottom: -1px;
          right: -1px;
          border-bottom: 1.5px solid #ff4533;
          border-right: 1.5px solid #ff4533;
          border-bottom-right-radius: 12px;
        }
        .cs-card-monolith:hover .mono-corner {
          opacity: 1;
        }
        .mono-watermark {
          position: absolute;
          top: 16px;
          right: 22px;
          font-size: 46px;
          font-weight: 700;
          letter-spacing: -0.05em;
          line-height: 1;
          color: rgba(255, 255, 255, 0.045);
          pointer-events: none;
          user-select: none;
          transition: color 0.28s ease;
        }
        .cs-card-monolith:hover .mono-watermark {
          color: rgba(56, 189, 248, 0.15);
        }
        .mono-icon-stage {
          width: 54px;
          height: 54px;
          border-radius: 12px;
          background: rgba(255, 69, 51, 0.08);
          border: 1px solid rgba(255, 69, 51, 0.24);
          box-shadow: 0 4px 12px rgba(0, 0, 0, 0.25);
          display: flex;
          align-items: center;
          justify-content: center;
          margin-bottom: 22px;
          position: relative;
          transition: background 0.25s ease, border-color 0.25s ease, transform 0.25s ease;
        }
        .cs-card-monolith:hover .mono-icon-stage {
          background: rgba(255, 69, 51, 0.12);
          border-color: rgba(255, 69, 51, 0.38);
          transform: translateY(-1px);
        }
        .mono-icon-stage::before {
          content: "";
          position: absolute;
          inset: -4px;
          border-radius: 50%;
          background: radial-gradient(circle, rgba(255, 69, 51, 0.1) 0%, transparent 65%);
          opacity: 0.45;
          transition: opacity 0.25s ease;
        }
        .cs-card-monolith:hover .mono-icon-stage::before {
          opacity: 0.7;
        }
        .mono-icon-stage svg {
          position: relative;
          z-index: 2;
          width: 28px;
          height: 28px;
          flex-shrink: 0;
        }
        .mono-title {
          font-size: 18.5px;
          font-weight: 600;
          letter-spacing: -0.025em;
          line-height: 1.32;
          min-height: 49px;
          color: #ffffff;
          margin-bottom: 10px;
          position: relative;
          z-index: 2;
        }
        .mono-pitch {
          font-size: 13.8px;
          color: rgba(255, 255, 255, 0.62);
          line-height: 1.62;
          margin-bottom: 22px;
          position: relative;
          z-index: 2;
        }
        .mono-footer {
          margin-top: auto;
          padding-top: 16px;
          border-top: 1px solid rgba(255, 255, 255, 0.06);
          display: flex;
          align-items: center;
          justify-content: space-between;
          position: static;
        }
        @media (prefers-reduced-motion: reduce) {
          .cs-orb {
            animation: none;
          }
        }
        @media (max-width: 1040px) {
          .cs-grid-monolith {
            grid-template-columns: repeat(2, 1fr);
          }
        }
        @media (max-width: 640px) {
          .solutions-section {
            padding-top: 20px !important;
            padding-bottom: 20px !important;
          }
          .cs-grid-monolith {
            grid-template-columns: 1fr;
          }
          .cs-card-monolith {
            padding: 24px 20px 22px;
          }
        }
      `,
        }}
      />

      <div className="cs-ambient-orbs" aria-hidden="true">
        <div className="cs-orb cs-orb-blue" />
        <div className="cs-orb cs-orb-indigo" />
        <div className="cs-orb cs-orb-red" />
      </div>

      <div className="container">
        <div className="section-header">
          <h2>
            Expand what your agency sells without hiring a developer.{" "}
            <span className="serif">We&apos;ve got the tech.</span>
          </h2>
          <p className="subtext">
            We handle the heavy engineering, security, and launch behind the scenes.
          </p>
        </div>

        <div className="cs-grid-monolith">
          {PILLARS.map((pillar) => (
            <SpotlightCard key={pillar.slug} className="cs-card-monolith">
              <span className="mono-corner tl" aria-hidden="true" />
              <span className="mono-corner tr" aria-hidden="true" />
              <span className="mono-corner bl" aria-hidden="true" />
              <span className="mono-corner br" aria-hidden="true" />
              <span className="mono-watermark" aria-hidden="true">
                {pillar.number}
              </span>
              <div className="mono-icon-stage">{pillar.icon}</div>
              <h3 className="mono-title">{pillar.title}</h3>
              <p className="mono-pitch">{pillar.pitch}</p>
              <div className="mono-footer">
                <Link
                  href={`/services#${pillar.slug}`}
                  className="cs-action-link"
                  aria-label={`View service: ${pillar.title}`}
                >
                  <span className="cs-action-text">View service</span>
                  <span className="cs-action-arrow" aria-hidden="true">→</span>
                </Link>
              </div>
            </SpotlightCard>
          ))}
        </div>
      </div>
    </section>
  );
}
