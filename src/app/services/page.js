import Link from "next/link";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import {
  JsonLd,
  SITE_URL,
  ORG_ID,
  buildPageMetadata,
  buildBreadcrumbList,
} from "@/lib/schema";

export const metadata = buildPageMetadata({
  title: "White-Label Web & AI Services",
  description:
    "Full-stack white-label Next.js websites, 24/7 AI voice and chat intake agents, GoHighLevel CRM workflows, custom portals, and legacy migrations for agencies.",
  path: "/services",
});

const SERVICES_JSON_LD = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Service",
      "@id": `${SITE_URL}/services#catalog`,
      name: "White-Label Web, AI & Fulfillment Engineering Services",
      url: `${SITE_URL}/services`,
      provider: { "@id": ORG_ID },
      areaServed: ["United States", "United Kingdom", "Australia", "Worldwide"],
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "White-Label Engineering Pillars",
        itemListElement: [
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "High-Converting Web Experiences & UI/UX",
              url: `${SITE_URL}/services#web-experiences-ui-ux`,
            },
          },
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "AI Agents, Voice Systems & CRM Automation",
              url: `${SITE_URL}/services#ai-agents-voice-crm`,
            },
          },
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "Custom Software, Portals & Mobile Frontends",
              url: `${SITE_URL}/services#custom-software-portals`,
            },
          },
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "Audits, Security & White-Glove Deployment",
              url: `${SITE_URL}/services#audits-security-deployment`,
            },
          },
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "Vibe Code Clean Up & Refactoring",
              url: `${SITE_URL}/services#vibe-code-cleanup`,
            },
          },
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "Legacy to Modern Migrations",
              url: `${SITE_URL}/services#legacy-migrations`,
            },
          },
        ],
      },
    },
    buildBreadcrumbList([
      { name: "Home", path: "/" },
      { name: "Services", path: "/services" },
    ]),
  ],
};

function WebMockup() {
  return (
    <div className="mockup-frame">
      <div className="mockup-topbar">
        <div className="mockup-dots">
          <span />
          <span />
          <span />
        </div>
      </div>
      <div className="mockup-body">
        <div className="m1-grid">
          <div className="m1-canvas">
            <div className="m1-wire-nav">
              <div className="m1-pill" style={{ width: 44, background: "#ef4444" }} />
              <div style={{ display: "flex", gap: 6 }}>
                <div className="m1-pill" style={{ width: 24 }} />
                <div className="m1-pill" style={{ width: 24 }} />
                <div className="m1-pill" style={{ width: 24 }} />
              </div>
            </div>
            <div className="m1-hero-box">
              <div
                className="m1-pill"
                style={{
                  width: "72%",
                  height: 8,
                  background: "rgba(255,255,255,0.28)",
                  marginBottom: 7,
                }}
              />
              <div
                className="m1-pill"
                style={{ width: "52%", height: 6, marginBottom: 10 }}
              />
              <div
                className="m1-pill"
                style={{
                  width: 62,
                  height: 16,
                  background: "#ef4444",
                  borderRadius: 4,
                }}
              />
            </div>
            <div className="m1-cards">
              <div className="m1-card-mini" />
              <div className="m1-card-mini" />
              <div className="m1-card-mini" />
            </div>
          </div>
          <div className="m1-side">
            <div className="m1-score-card">
              <div className="m1-ring">99</div>
              <div className="m1-score-label">Lighthouse Perf</div>
            </div>
            <div className="m1-tokens">
              <div className="m1-swatch-row">
                <span>--surface</span>
                <span
                  className="m1-swatch"
                  style={{ background: "#0B0B0D", border: "1px solid #333" }}
                />
              </div>
              <div className="m1-swatch-row">
                <span>--accent</span>
                <span className="m1-swatch" style={{ background: "#EF4444" }} />
              </div>
              <div className="m1-swatch-row">
                <span>--radius</span>
                <span style={{ color: "#fff" }}>8px</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function AiCrmMockup() {
  return (
    <div className="mockup-frame">
      <div className="mockup-topbar">
        <div className="mockup-dots">
          <span />
          <span />
          <span />
        </div>
      </div>
      <div className="mockup-body">
        <div className="m2-flow">
          <div className="m2-node active-node">
            <div>
              <div className="m2-title">Inbound Voice Receptionist</div>
              <div className="m2-meta">Latency: 380ms · Natural Voice</div>
            </div>
            <div className="m2-wave">
              <span style={{ height: 6 }} />
              <span style={{ height: 14 }} />
              <span style={{ height: 18 }} />
              <span style={{ height: 10 }} />
              <span style={{ height: 16 }} />
              <span style={{ height: 8 }} />
            </div>
          </div>
          <div className="m2-connector" />
          <div className="m2-node">
            <div>
              <div className="m2-title">AI Lead Qualification + RAG</div>
              <div className="m2-meta">Intent: High · Budget Verified</div>
            </div>
            <span className="m2-badge red">QUALIFIED</span>
          </div>
          <div className="m2-connector" />
          <div className="m2-node">
            <div>
              <div className="m2-title">GoHighLevel + Calendar Sync</div>
              <div className="m2-meta">Deal Created · SMS Dispatched</div>
            </div>
            <span className="m2-badge">SYNCED</span>
          </div>
        </div>
      </div>
    </div>
  );
}

function PortalMockup() {
  return (
    <div className="mockup-frame">
      <div className="mockup-topbar">
        <div className="mockup-dots">
          <span />
          <span />
          <span />
        </div>
      </div>
      <div className="mockup-body">
        <div className="m3-header">
          <div className="m3-roles">
            <span className="m3-role owner">Owner</span>
            <span className="m3-role">Manager</span>
            <span className="m3-role">Staff</span>
          </div>
          <span className="m2-badge">● LIVE API</span>
        </div>
        <div className="m3-chart-box">
          <div className="m3-chart-head">
            <span>Monthly Recurring Activity</span>
            <span className="m3-delta">+34.2%</span>
          </div>
          <svg viewBox="0 0 280 74" width="100%" height="68" fill="none">
            <path
              d="M0 62 L38 54 L76 58 L114 38 L152 42 L190 24 L228 28 L280 8"
              stroke="#EF4444"
              strokeWidth="2.2"
              strokeLinecap="round"
            />
            <path
              d="M0 62 L38 54 L76 58 L114 38 L152 42 L190 24 L228 28 L280 8 L280 74 L0 74 Z"
              fill="url(#m3Grad)"
              opacity="0.25"
            />
            <defs>
              <linearGradient id="m3Grad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#EF4444" />
                <stop offset="100%" stopColor="#EF4444" stopOpacity="0" />
              </linearGradient>
            </defs>
          </svg>
        </div>
        <div className="m3-stats">
          <div className="m3-stat">
            <div className="m3-stat-label">Uptime</div>
            <div className="m3-stat-val">99.98%</div>
          </div>
          <div className="m3-stat">
            <div className="m3-stat-label">Tenants</div>
            <div className="m3-stat-val">142</div>
          </div>
          <div className="m3-stat">
            <div className="m3-stat-label">Latency</div>
            <div className="m3-stat-val">42ms</div>
          </div>
        </div>
      </div>
    </div>
  );
}

function SecurityAuditMockup() {
  return (
    <div className="mockup-frame">
      <div className="mockup-topbar">
        <div className="mockup-dots">
          <span />
          <span />
          <span />
        </div>
      </div>
      <div className="mockup-body">
        <div className="m4-term">
          <div className="m4-banner">
            <span>15 / 15 SECURITY &amp; PERF CHECKS PASSED</span>
            <span>GRADE A+</span>
          </div>
          <div className="m4-row">
            <span>01 · CSP Headers &amp; Rate Limiting</span>
            <span className="m4-pass">[PASS]</span>
          </div>
          <div className="m4-row">
            <span>02 · SSL / DNS / SPF / DKIM / DMARC</span>
            <span className="m4-pass">[PASS]</span>
          </div>
          <div className="m4-row">
            <span>03 · Supabase RLS &amp; Auth Policies</span>
            <span className="m4-pass">[PASS]</span>
          </div>
          <div className="m4-row">
            <span>04 · Core Web Vitals (LCP 0.7s)</span>
            <span className="m4-pass">[PASS]</span>
          </div>
        </div>
      </div>
    </div>
  );
}

function VibeCleanupMockup() {
  return (
    <div className="mockup-frame">
      <div className="mockup-topbar">
        <div className="mockup-dots">
          <span />
          <span />
          <span />
        </div>
      </div>
      <div className="mockup-body">
        <div className="m5-split">
          <div className="m5-pane before">
            <div style={{ color: "#f87171", fontWeight: 600 }}>
              BEFORE (AI Prototype)
            </div>
            <div className="m5-line err">- Exposed API key in client</div>
            <div className="m5-line err">- 1,400-line God component</div>
            <div className="m5-line err">- Hydration mismatch &amp; loops</div>
          </div>
          <div className="m5-pane after">
            <div style={{ color: "#4ade80", fontWeight: 600 }}>
              AFTER (Hardened)
            </div>
            <div className="m5-line ok">+ Server-side env &amp; RLS</div>
            <div className="m5-line ok">+ Modular typed services</div>
            <div className="m5-line ok">+ 0 errors · CI/CD verified</div>
          </div>
        </div>
      </div>
    </div>
  );
}

function MigrationMockup() {
  return (
    <div className="mockup-frame">
      <div className="mockup-topbar">
        <div className="mockup-dots">
          <span />
          <span />
          <span />
        </div>
      </div>
      <div className="mockup-body">
        <div className="m6-compare">
          <div className="m6-col">
            <div style={{ fontSize: 11, fontWeight: 600, color: "#f87171" }}>
              LEGACY WORDPRESS
            </div>
            <div className="m6-metric">
              <span>Load Time</span>
              <span style={{ color: "#fca5a5" }}>4.8s</span>
            </div>
            <div className="m6-metric">
              <span>Plugins</span>
              <span style={{ color: "#fca5a5" }}>32 active</span>
            </div>
            <div className="m6-metric">
              <span>SEO Score</span>
              <span style={{ color: "#fca5a5" }}>64 / 100</span>
            </div>
          </div>
          <div className="m6-arrow">→</div>
          <div className="m6-col modern">
            <div style={{ fontSize: 11, fontWeight: 600, color: "#4ade80" }}>
              MODERN NEXT.JS
            </div>
            <div className="m6-metric">
              <span>Load Time</span>
              <span style={{ color: "#86efac" }}>0.4s</span>
            </div>
            <div className="m6-metric">
              <span>Redirects</span>
              <span style={{ color: "#86efac" }}>301 Synced</span>
            </div>
            <div className="m6-metric">
              <span>SEO Score</span>
              <span style={{ color: "#86efac" }}>100 / 100</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

const SERVICES = [
  {
    number: "01",
    slug: "web-experiences-ui-ux",
    title: "High-Converting Web Experiences & UI/UX",
    description:
      "Fast Next.js and React websites built to turn visitors into leads, delivered 100% white-label under your agency's brand.",
    Mockup: WebMockup,
    included: [
      "Figma-to-code with pixel-accurate responsiveness",
      "Custom Next.js, React & Tailwind CSS builds",
      "Tuned for Core Web Vitals & fast mobile load times",
      "Clean Framer Motion animations & UI interactions",
      "Lead capture & direct booking form integrations",
      "On-page technical SEO & metadata setup",
      "Cross-device QA across iOS, Android & Desktop",
      "Zero-downtime Vercel or cloud deployment",
    ],
  },
  {
    number: "02",
    slug: "ai-agents-voice-crm",
    title: "AI Agents, Voice Systems & CRM Automation",
    description:
      "Help your clients capture, qualify, and book leads 24/7 without adding headcount. We build custom AI voice and chat agents wired straight into GoHighLevel and live CRMs.",
    Mockup: AiCrmMockup,
    included: [
      "24/7 AI chat & voice intake agents",
      "Live CRM order, booking & lead status lookups",
      "Two-way GoHighLevel (GHL) calendar & pipeline sync",
      "Automated SMS & email follow-up workflows",
      "Prompt-injection guardrails & sandboxed testing",
      "Human manager escalation & direct call handoff",
      "Live conversation logs & performance tracking",
      "White-label admin dashboard for your client",
    ],
  },
  {
    number: "03",
    slug: "custom-software-portals",
    title: "Custom Software, Portals & Mobile Frontends",
    description:
      "When off-the-shelf SaaS falls short, we build custom client portals, internal CRMs, and multi-tenant web apps matched to your client's exact workflow.",
    Mockup: PortalMockup,
    included: [
      "Custom CRMs, client portals & admin dashboards",
      "Role-based access control (RBAC) & secure auth",
      "Stripe Connect, invoicing & subscription billing",
      "Node.js, PostgreSQL & MongoDB backends",
      "Third-party REST, GraphQL & ERP API integrations",
      "Responsive web & PWA mobile frontends",
      "Automated error tracking & structured logging",
      "Full source code & documentation handoff",
    ],
  },
  {
    number: "04",
    slug: "audits-security-deployment",
    title: "Audits, Security & White-Glove Deployment",
    description:
      "Make sure every build you hand over holds up under real traffic. We run vulnerability checks, database security audits, and speed diagnostics before your client ever sees a staging link.",
    Mockup: SecurityAuditMockup,
    included: [
      "Exposed API key & environment variable checks",
      "Database Row-Level Security (RLS) permission audits",
      "AI agent prompt-injection & jailbreak testing",
      "Core Web Vitals & render-blocking script fixes",
      "End-to-end cross-browser & mobile QA testing",
      "Domain DNS, SSL & staging environment setup",
      "CI/CD deployment on Vercel, AWS or Netlify",
      "White-label health report ready for your client",
    ],
  },
  {
    number: "05",
    slug: "vibe-code-cleanup",
    title: "Vibe Code Clean Up & Refactoring",
    description:
      "We turn messy AI-generated prototypes into clean, maintainable software, untangling bloated files and patching security gaps without starting from scratch.",
    Mockup: VibeCleanupMockup,
    included: [
      "Full codebase diagnostics & edge-case fixes",
      "Breaking 1,000+ line files into modular components",
      "Strict TypeScript typing & Zod API validation",
      "Memory leak, hydration & infinite re-render fixes",
      "Database query optimization & state cleanup",
      "Removing hardcoded secrets & unsafe client calls",
      "Clean Git history & organized folder structure",
      "Optional monthly maintenance retainer handoff",
    ],
  },
  {
    number: "06",
    slug: "legacy-migrations",
    title: "Legacy to Modern Migrations",
    description:
      "Move slow, plugin-heavy WordPress, PHP, and legacy stores to fast Next.js and headless builds while protecting search rankings and customer data.",
    Mockup: MigrationMockup,
    included: [
      "WordPress & PHP to Next.js migrations",
      "Headless Shopify & custom Storefront API checkouts",
      "SEO preservation & automated 301 redirect mapping",
      "Zero-downtime customer & product data transfer",
      "Removal of bloated, vulnerable third-party plugins",
      "Fast page transitions & edge caching",
      "Clean headless CMS setup for easy client edits",
      "Post-launch monitoring & priority partner support",
    ],
  },
];

export default function ServicesPage() {
  return (
    <>
      <JsonLd data={SERVICES_JSON_LD} />
      <Navbar />
      <main id="main-content" className="srv-page">
        <style
          dangerouslySetInnerHTML={{
            __html: `
              .srv-page {
                background: #000000;
                min-height: 100vh;
                padding-top: 132px;
                padding-bottom: 100px;
                font-family: var(--font-main), 'Satoshi', sans-serif;
                color: #f4f4f5;
                position: relative;
                overflow: hidden;
              }
              .srv-hero {
                max-width: 820px;
                margin: 0 auto 88px;
                padding: 0 24px;
                text-align: center;
                position: relative;
                z-index: 2;
              }
              .srv-hero h1 {
                margin: 0;
                font-size: clamp(2.4rem, 5.4vw, 4.1rem);
                font-weight: 600;
                letter-spacing: -0.035em;
                line-height: 1.08;
                color: #ffffff;
              }
              .srv-hero h1 .serif {
                display: block;
                font-family: var(--font-serif), 'Instrument Serif', serif;
                font-style: italic;
                font-weight: 400;
                font-size: clamp(2.7rem, 6vw, 4.6rem);
                color: #e4e4e7;
                margin-top: 4px;
              }
              .srv-hero .subtext {
                margin: 22px auto 0;
                max-width: 580px;
                font-size: 16.5px;
                color: #a1a1aa;
                line-height: 1.65;
              }

              .v1-services {
                max-width: 1180px;
                margin: 0 auto;
                padding: 0 24px 96px;
                display: flex;
                flex-direction: column;
                gap: 104px;
                position: relative;
                z-index: 2;
              }
              .v1-row {
                display: grid;
                grid-template-columns: 1fr 1.05fr;
                gap: 64px;
                align-items: center;
                scroll-margin-top: 110px;
              }
              .v1-row.reverse .v1-visual {
                order: -1;
              }
              .v1-title-wrap {
                display: flex;
                align-items: flex-start;
                gap: 14px;
                margin-bottom: 16px;
              }
              .v1-red-bar {
                width: 3px;
                height: 36px;
                background: #ef4444;
                border-radius: 2px;
                margin-top: 4px;
                flex-shrink: 0;
              }
              .v1-content h2 {
                margin: 0;
                font-family: var(--font-main), 'Satoshi', sans-serif;
                font-size: clamp(1.55rem, 2.4vw, 2.05rem);
                font-weight: 600;
                letter-spacing: -0.025em;
                line-height: 1.2;
                color: #ffffff;
              }
              .v1-desc {
                font-size: 16px;
                color: rgba(255, 255, 255, 0.82);
                line-height: 1.7;
                margin: 0 0 26px 0;
              }
              .v1-inc-label {
                font-family: var(--font-main), 'Satoshi', sans-serif;
                font-size: 18px;
                font-weight: 600;
                letter-spacing: -0.015em;
                color: #ffffff;
                margin: 0 0 16px 0;
              }
              .v1-list {
                list-style: none;
                padding: 0;
                margin: 0;
                display: grid;
                grid-template-columns: 1fr 1fr;
                gap: 13px 22px;
              }
              .v1-list li {
                font-size: 14.5px;
                color: rgba(255, 255, 255, 0.9);
                display: flex;
                align-items: flex-start;
                gap: 10px;
                line-height: 1.55;
              }
              .v1-list li::before {
                content: "";
                width: 5px;
                height: 5px;
                border-radius: 50%;
                background: #ef4444;
                margin-top: 8px;
                flex-shrink: 0;
              }

              /* Architectural Mockup Frames */
              .mockup-frame {
                background: #0a0a0c;
                border: 1px solid rgba(255, 255, 255, 0.09);
                border-radius: 12px;
                overflow: hidden;
                color: #e4e4e7;
                font-family: var(--font-main), 'Satoshi', sans-serif;
                box-shadow: 0 20px 50px rgba(0, 0, 0, 0.55);
                width: 100%;
              }
              .mockup-topbar {
                display: flex;
                align-items: center;
                justify-content: space-between;
                padding: 10px 14px;
                background: rgba(255, 255, 255, 0.025);
                border-bottom: 1px solid rgba(255, 255, 255, 0.07);
                font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
                font-size: 11px;
                color: #71717a;
              }
              .mockup-dots {
                display: flex;
                gap: 6px;
              }
              .mockup-dots span {
                width: 8px;
                height: 8px;
                border-radius: 50%;
                background: rgba(255, 255, 255, 0.14);
              }
              .mockup-dots span:first-child {
                background: rgba(239, 68, 68, 0.75);
              }
              .mockup-body {
                padding: 18px;
              }

              /* Mockup 1: Web Experiences & UI/UX */
              .m1-grid {
                display: grid;
                grid-template-columns: 1.25fr 0.75fr;
                gap: 12px;
              }
              .m1-canvas {
                background: #111114;
                border: 1px solid rgba(255, 255, 255, 0.07);
                border-radius: 8px;
                padding: 14px;
                display: flex;
                flex-direction: column;
                gap: 10px;
              }
              .m1-wire-nav {
                display: flex;
                justify-content: space-between;
                align-items: center;
              }
              .m1-pill {
                height: 6px;
                border-radius: 3px;
                background: rgba(255, 255, 255, 0.14);
              }
              .m1-hero-box {
                background: linear-gradient(180deg, rgba(255,255,255,0.04) 0%, rgba(255,255,255,0.01) 100%);
                border: 1px dashed rgba(255, 255, 255, 0.12);
                border-radius: 6px;
                padding: 12px;
              }
              .m1-cards {
                display: grid;
                grid-template-columns: repeat(3, 1fr);
                gap: 8px;
              }
              .m1-card-mini {
                height: 36px;
                border-radius: 5px;
                background: rgba(255, 255, 255, 0.035);
                border: 1px solid rgba(255, 255, 255, 0.06);
              }
              .m1-side {
                display: flex;
                flex-direction: column;
                gap: 10px;
              }
              .m1-score-card {
                background: #111114;
                border: 1px solid rgba(34, 197, 94, 0.25);
                border-radius: 8px;
                padding: 12px;
                text-align: center;
              }
              .m1-ring {
                width: 52px;
                height: 52px;
                border-radius: 50%;
                border: 3px solid #22c55e;
                display: flex;
                align-items: center;
                justify-content: center;
                margin: 0 auto 6px;
                font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
                font-size: 16px;
                font-weight: 600;
                color: #4ade80;
                background: rgba(34, 197, 94, 0.08);
              }
              .m1-score-label {
                font-size: 10.5px;
                color: #a1a1aa;
                font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
              }
              .m1-tokens {
                background: #111114;
                border: 1px solid rgba(255, 255, 255, 0.07);
                border-radius: 8px;
                padding: 10px;
                display: flex;
                flex-direction: column;
                gap: 6px;
                font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
                font-size: 10px;
                color: #a1a1aa;
              }
              .m1-swatch-row {
                display: flex;
                align-items: center;
                justify-content: space-between;
              }
              .m1-swatch {
                width: 12px;
                height: 12px;
                border-radius: 3px;
              }

              /* Mockup 2: AI Agents & CRM Automation */
              .m2-flow {
                display: flex;
                flex-direction: column;
                gap: 10px;
              }
              .m2-node {
                background: #111114;
                border: 1px solid rgba(255, 255, 255, 0.08);
                border-radius: 8px;
                padding: 11px 13px;
                display: flex;
                align-items: center;
                justify-content: space-between;
                gap: 10px;
              }
              .m2-node.active-node {
                border-color: rgba(239, 68, 68, 0.35);
                background: rgba(239, 68, 68, 0.04);
              }
              .m2-title {
                font-size: 12.5px;
                font-weight: 600;
                color: #ffffff;
              }
              .m2-meta {
                font-size: 10.5px;
                color: #a1a1aa;
                font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
                margin-top: 2px;
              }
              .m2-wave {
                display: flex;
                align-items: center;
                gap: 3px;
                height: 18px;
              }
              .m2-wave span {
                width: 2.5px;
                background: #ef4444;
                border-radius: 2px;
              }
              .m2-connector {
                width: 1px;
                height: 12px;
                background: rgba(255, 255, 255, 0.16);
                margin: -4px auto;
              }
              .m2-badge {
                font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
                font-size: 10px;
                padding: 3px 7px;
                border-radius: 4px;
                background: rgba(34, 197, 94, 0.12);
                color: #4ade80;
                border: 1px solid rgba(34, 197, 94, 0.25);
                white-space: nowrap;
              }
              .m2-badge.red {
                background: rgba(239, 68, 68, 0.12);
                color: #f87171;
                border-color: rgba(239, 68, 68, 0.28);
              }

              /* Mockup 3: Custom Software & Portals */
              .m3-header {
                display: flex;
                justify-content: space-between;
                align-items: center;
                margin-bottom: 12px;
                flex-wrap: wrap;
                gap: 8px;
              }
              .m3-roles {
                display: flex;
                gap: 6px;
              }
              .m3-role {
                font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
                font-size: 10px;
                padding: 3px 7px;
                border-radius: 4px;
                background: rgba(255, 255, 255, 0.05);
                border: 1px solid rgba(255, 255, 255, 0.09);
                color: #d4d4d8;
              }
              .m3-role.owner {
                border-color: rgba(239, 68, 68, 0.35);
                color: #fca5a5;
              }
              .m3-chart-box {
                background: #111114;
                border: 1px solid rgba(255, 255, 255, 0.07);
                border-radius: 8px;
                padding: 12px;
                margin-bottom: 10px;
              }
              .m3-chart-head {
                display: flex;
                justify-content: space-between;
                font-size: 11px;
                color: #a1a1aa;
                margin-bottom: 8px;
              }
              .m3-delta {
                color: #4ade80;
                font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
              }
              .m3-stats {
                display: grid;
                grid-template-columns: repeat(3, 1fr);
                gap: 8px;
              }
              .m3-stat {
                background: #111114;
                border: 1px solid rgba(255, 255, 255, 0.07);
                border-radius: 6px;
                padding: 8px 10px;
              }
              .m3-stat-label {
                font-size: 10px;
                color: #71717a;
              }
              .m3-stat-val {
                font-size: 13px;
                font-weight: 600;
                font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
                color: #ffffff;
                margin-top: 2px;
              }

              /* Mockup 4: Audits & Security */
              .m4-term {
                font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
                font-size: 11px;
                display: flex;
                flex-direction: column;
                gap: 8px;
              }
              .m4-banner {
                display: flex;
                justify-content: space-between;
                align-items: center;
                padding: 9px 12px;
                border-radius: 6px;
                background: rgba(34, 197, 94, 0.08);
                border: 1px solid rgba(34, 197, 94, 0.25);
                color: #4ade80;
                font-weight: 600;
                gap: 8px;
              }
              .m4-row {
                display: flex;
                justify-content: space-between;
                align-items: center;
                padding: 7px 10px;
                border-radius: 6px;
                background: #111114;
                border: 1px solid rgba(255, 255, 255, 0.06);
                color: #d4d4d8;
                gap: 8px;
              }
              .m4-pass {
                color: #4ade80;
                font-size: 10px;
                flex-shrink: 0;
              }

              /* Mockup 5: Vibe Code Clean Up */
              .m5-split {
                display: grid;
                grid-template-columns: 1fr 1fr;
                gap: 10px;
                font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
                font-size: 10.5px;
              }
              .m5-pane {
                background: #111114;
                border: 1px solid rgba(255, 255, 255, 0.07);
                border-radius: 8px;
                padding: 11px;
                display: flex;
                flex-direction: column;
                gap: 7px;
              }
              .m5-pane.before {
                border-color: rgba(239, 68, 68, 0.25);
              }
              .m5-pane.after {
                border-color: rgba(34, 197, 94, 0.25);
              }
              .m5-line {
                padding: 4px 6px;
                border-radius: 4px;
                line-height: 1.35;
              }
              .m5-line.err {
                background: rgba(239, 68, 68, 0.1);
                color: #fca5a5;
              }
              .m5-line.ok {
                background: rgba(34, 197, 94, 0.1);
                color: #86efac;
              }

              /* Mockup 6: Legacy to Modern Migrations */
              .m6-compare {
                display: grid;
                grid-template-columns: 1fr auto 1fr;
                align-items: center;
                gap: 10px;
              }
              .m6-col {
                background: #111114;
                border: 1px solid rgba(255, 255, 255, 0.07);
                border-radius: 8px;
                padding: 12px;
                display: flex;
                flex-direction: column;
                gap: 8px;
              }
              .m6-col.modern {
                border-color: rgba(34, 197, 94, 0.3);
                background: rgba(34, 197, 94, 0.03);
              }
              .m6-metric {
                display: flex;
                justify-content: space-between;
                font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
                font-size: 10.5px;
                padding-top: 6px;
                border-top: 1px solid rgba(255, 255, 255, 0.06);
                gap: 8px;
              }
              .m6-arrow {
                width: 26px;
                height: 26px;
                border-radius: 50%;
                background: rgba(239, 68, 68, 0.15);
                border: 1px solid rgba(239, 68, 68, 0.35);
                color: #f87171;
                display: flex;
                align-items: center;
                justify-content: center;
                font-size: 12px;
              }

              /* Bottom CTA (Consistent with Security & other pages) */
              .v1-cta {
                max-width: 1180px;
                margin: 0 auto;
                padding: 0 24px;
                position: relative;
                z-index: 2;
              }
              .editorial-cta-box {
                padding: 56px 36px;
                background: rgba(9, 9, 11, 0.72);
                border: 1px solid rgba(255, 255, 255, 0.1);
                border-radius: 20px;
                text-align: center;
                position: relative;
                overflow: hidden;
              }
              .editorial-cta-inner {
                position: relative;
                z-index: 2;
              }
              .editorial-cta-box h2 {
                font-size: clamp(26px, 3.2vw, 36px);
                font-weight: 600;
                letter-spacing: -0.025em;
                color: #ffffff;
                margin: 0 0 16px 0;
              }
              .editorial-cta-box h2 .serif-italic {
                font-family: var(--font-serif), 'Instrument Serif', serif;
                font-style: italic;
                font-weight: 400;
              }
              .editorial-cta-box p {
                font-size: 16.5px;
                line-height: 1.68;
                color: rgba(255, 255, 255, 0.84);
                max-width: 600px;
                margin: 0 auto 28px;
              }
              .editorial-cta-actions {
                display: flex;
                align-items: center;
                justify-content: center;
                gap: 12px;
                flex-wrap: wrap;
              }
              .editorial-cta-btn {
                display: inline-flex;
                align-items: center;
                justify-content: center;
                gap: 8px;
                background: #ff4533;
                color: #ffffff;
                font-size: 15px;
                font-weight: 600;
                padding: 13px 26px;
                border-radius: 10px;
                text-decoration: none;
                transition: background 0.2s ease;
              }
              .editorial-cta-btn:hover {
                background: #ff5a4a;
              }
              .editorial-cta-btn-sec {
                display: inline-flex;
                align-items: center;
                justify-content: center;
                gap: 8px;
                background: rgba(255, 255, 255, 0.05);
                border: 1px solid rgba(255, 255, 255, 0.14);
                color: #ffffff;
                font-size: 15px;
                font-weight: 600;
                padding: 13px 24px;
                border-radius: 10px;
                text-decoration: none;
                transition: background 0.2s ease, border-color 0.2s ease;
              }
              .editorial-cta-btn-sec:hover {
                background: rgba(255, 255, 255, 0.1);
                border-color: rgba(255, 255, 255, 0.28);
              }

              @media (max-width: 900px) {
                .v1-services {
                  gap: 64px;
                }
                .v1-row {
                  grid-template-columns: 1fr;
                  gap: 32px;
                }
                .v1-row.reverse .v1-visual {
                  order: 0;
                }
                .v1-list {
                  grid-template-columns: 1fr;
                }
              }
              @media (max-width: 640px) {
                .sec-hero-orb {
                  top: -210px !important;
                  width: 420px !important;
                  height: 420px !important;
                  opacity: 0.5 !important;
                  transform: translateX(-50%) scale(0.88) !important;
                  display: block !important;
                }
                .srv-page {
                  padding-top: 108px;
                  padding-bottom: 64px;
                }
                .srv-hero {
                  margin-bottom: 56px;
                  padding: 0 16px;
                }
                .v1-services {
                  padding: 0 16px 64px;
                }
                .v1-cta {
                  padding: 0 16px;
                }
                .editorial-cta-box {
                  padding: 40px 20px;
                }
              }
              @media (max-width: 560px) {
                .m1-grid,
                .m5-split,
                .m6-compare {
                  grid-template-columns: 1fr;
                }
                .m6-arrow {
                  margin: 0 auto;
                  transform: rotate(90deg);
                }
              }
            `,
          }}
        />

        {/* Hero-Style Spinning Orb Behind Top Header */}
        <div
          className="glow-box sec-hero-orb"
          aria-hidden="true"
          style={{
            top: "-270px",
            bottom: "auto",
            left: "50%",
            transform: "translateX(-50%) scale(0.82)",
            opacity: 0.36,
            zIndex: 0,
          }}
        >
          <div className="glow-layer glow-1"></div>
          <div className="glow-layer glow-2"></div>
        </div>

        <section className="srv-hero">
          <h1>
            White-Label Engineering
            <span className="serif">Built for Agencies.</span>
          </h1>
          <p className="subtext">
            Everything your agency needs to deliver websites, AI agents, and custom apps without hiring developers.
          </p>
        </section>

        <section className="v1-services">
          {SERVICES.map((service, idx) => {
            const isReversed = idx % 2 === 1;
            const Mockup = service.Mockup;
            return (
              <article
                key={service.number}
                id={service.slug}
                className={`v1-row ${isReversed ? "reverse" : ""}`}
              >
                <div className="v1-content">
                  <div className="v1-title-wrap">
                    <span className="v1-red-bar" aria-hidden="true" />
                    <h2>{service.title}</h2>
                  </div>
                  <p className="v1-desc">{service.description}</p>
                  <h3 className="v1-inc-label">What&apos;s included?</h3>
                  <ul className="v1-list">
                    {service.included.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>

                <div className="v1-visual" aria-hidden="true">
                  <Mockup />
                </div>
              </article>
            );
          })}
        </section>

        <section className="v1-cta">
          <div className="editorial-cta-box">
            <div className="editorial-cta-inner">
              <h2>
                Scale Your Fulfillment{" "}
                <span className="serif-italic">Without Scaling Payroll.</span>
              </h2>
              <p>
                Plug senior engineering directly into your agency workflow. Invisible to your clients, built for your margins.
              </p>
              <div className="editorial-cta-actions">
                <Link href="/book" className="editorial-cta-btn">
                  <span>Book a Scoping Call</span>
                  <span aria-hidden="true">→</span>
                </Link>
                <Link href="/book" className="editorial-cta-btn-sec">
                  <span>Request 15-Point Audit</span>
                  <span aria-hidden="true">→</span>
                </Link>
              </div>
            </div>
            <div className="glow-box" aria-hidden="true">
              <div className="glow-layer glow-1"></div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
