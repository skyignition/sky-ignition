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
  title: "15-Point Security & QA Audit",
  description:
    "Our 15-point manual security, Core Web Vitals, and AI guardrail audit protects agency client sites from exposed API keys, traffic crashes, and prompt leaks.",
  path: "/security",
});

const SECURITY_JSON_LD = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Service",
      "@id": `${SITE_URL}/security#service`,
      name: "15-Point Technical Security & Performance Audit",
      serviceType: "Website Security & Core Web Vitals Audit",
      url: `${SITE_URL}/security`,
      provider: { "@id": ORG_ID },
      areaServed: ["United States", "United Kingdom", "Australia", "Worldwide"],
      description:
        "Manual 15-point security, Core Web Vitals, AI guardrail, and mobile conversion QA audit delivered as a plain-English white-label report.",
    },
    buildBreadcrumbList([
      { name: "Home", path: "/" },
      { name: "Security & QA", path: "/security" },
    ]),
  ],
};

export default function SecurityPage() {
  const risks = [
    {
      title: "1. The Traffic Crash",
      pain: "A client runs a big ad campaign, traffic spikes, and the site freezes or throws errors because the code wasn't built for real traffic.",
      cost: "Refunded retainers, wasted ad spend, and an angry client blaming your agency.",
    },
    {
      title: "2. The Silent Data Leak",
      pain: "Cheap builds often leave database doors unlocked or expose private API keys right in the browser code.",
      cost: "Customer emails, leads, and payment details get scraped, turning a routine client build into a legal headache.",
    },
    {
      title: "3. The \"Spaghetti Code\" Trap",
      pain: "AI-pasted code works until you need one small change, at which point three other features break.",
      cost: "Simple updates drag on for weeks, or you end up paying to rebuild the entire site from scratch.",
    },
  ];

  const standards = [
    {
      title: "Locked-Down Credentials & Keys",
      desc: "We never leave passwords, database keys, or third-party integrations exposed in public code. Everything sensitive stays behind secure server walls.",
    },
    {
      title: "Built for Real-World Traffic",
      desc: "Whether your client gets 50 visitors a day or 50,000 from a viral campaign, we structure databases and hosting so pages stay fast and online.",
    },
    {
      title: "Clean, Maintainable Architecture",
      desc: "No messy shortcuts. Talha personally structures and reviews every codebase so future features can be added cleanly without breaking what already works.",
    },
    {
      title: "Pre-Launch Security & Stress Audit",
      desc: "Before we ever hand you a staging link, we test forms, logins, permissions, and mobile responsiveness so launch day goes smoothly.",
    },
  ];

  const pillars = [
    {
      tag: "Pillar 01",
      title: "Exposed Keys, Data Leaks & Infrastructure Security",
      desc: "Protecting your agency from data breaches, hijacked webhooks, and client blowback.",
      points: [
        {
          num: "01",
          title: "Frontend Secret & API Key Exposure",
          desc: "We inspect compiled production bundles and network payloads to make sure OpenAI keys, Supabase service-role tokens, and private Make/Zapier webhooks aren’t exposed in the browser where anyone can steal them.",
        },
        {
          num: "02",
          title: "Source Code & Environment File Leaks",
          desc: "We test for publicly accessible .env configurations, exposed staging routes, and unstripped production source maps (.js.map) that allow competitors or bad actors to download your raw codebase.",
        },
        {
          num: "03",
          title: "Database Access & Row-Level Security (RLS)",
          desc: "We verify that your database tables and API endpoints strictly enforce authentication rules, making sure an unauthorized user can’t query, scrape, or overwrite your client’s customer records from the browser console.",
        },
        {
          num: "04",
          title: "HTTP Security Headers & Clickjacking Defense",
          desc: "We audit server response headers (CSP, HSTS, X-Frame-Options, and CORS policies) to prevent cross-site scripting attacks, unauthorized iframe embedding, and data injection.",
        },
      ],
    },
    {
      tag: "Pillar 02",
      title: "Core Web Vitals & Paid-Traffic Speed Bottlenecks",
      desc: "Eliminating the hidden performance drag that quietly inflates your client’s CPA and kills ad ROAS.",
      points: [
        {
          num: "05",
          title: "Above-the-Fold Render & LCP Bottlenecks",
          desc: "We analyze hero media compression, server response times (TTFB), and asset priority so the primary landing view renders in under 2.5 seconds, before paid mobile traffic bounces.",
        },
        {
          num: "06",
          title: "Render-Blocking Third-Party Scripts",
          desc: "We audit how Meta Pixels, Google Tag Manager, analytics scripts, and chat widgets are loaded so tracking tags don't freeze the browser thread on initial page load.",
        },
        {
          num: "07",
          title: "Visual Stability & Layout Shift (CLS) Prevention",
          desc: "We check for unreserved iframe dimensions (Calendly/GHL embeds), late-loading web fonts, and unsized media that cause the page layout to jump right as a prospect tries to tap a CTA button.",
        },
        {
          num: "08",
          title: "Mobile Main-Thread & Interaction Responsiveness (INP)",
          desc: "We profile JavaScript execution weight and heavy DOM animations to ensure smooth scrolling and instant button response times on mid-range iOS and Android devices.",
        },
      ],
    },
    {
      tag: "Pillar 03",
      title: "AI Agent Guardrails & Prompt-Injection Defense",
      desc: "Making sure your client’s AI chatbot doesn't hallucinate fake discounts, leak system prompts, or drain your API budget.",
      points: [
        {
          num: "09",
          title: "Prompt Injection & System Instruction Extraction",
          desc: "We run real jailbreak attempts against your live AI agent to verify that users cannot trick the bot into ignoring its rules or revealing your proprietary system prompt.",
        },
        {
          num: "10",
          title: "Brand Safety, Competitor & Discount Hallucinations",
          desc: "We stress-test the agent with off-script edge cases, trying to get it to recommend competitors, invent unauthorized pricing or discounts, or make binding promises.",
        },
        {
          num: "11",
          title: "API Token-Drain & Rate-Limit Protection",
          desc: "We inspect the chat endpoint for payload size caps and IP rate-limiting, making sure a malicious script can’t flood your widget with massive prompts and rack up huge OpenAI or Anthropic bills overnight.",
        },
        {
          num: "12",
          title: "Dead-End Recovery & Human Handoff Routing",
          desc: "We verify how the agent handles frustrated prospects or complex edge cases, making sure it cleanly captures lead data and triggers an instant CRM or Slack alert instead of trapping the lead in a repetitive loop.",
        },
      ],
    },
    {
      tag: "Pillar 04",
      title: "Mobile QA, Lead Capture & Conversion Integrity",
      desc: "Making sure every click, form submission, and calendar booking actually lands in your client's CRM.",
      points: [
        {
          num: "13",
          title: "Webhook Resiliency & Edge-Case Form Validation",
          desc: "We test lead forms and booking flows against international phone formats, special characters, and rapid double-submits to catch silent webhook failures before leads are lost.",
        },
        {
          num: "14",
          title: "True Mobile Viewport & iOS Safari QA",
          desc: "We test across problematic mobile viewports (375px–390px) to catch horizontal scroll bleeds, sticky elements blocking CTAs, 100vh Safari address-bar clipping, and auto-zoom input glitches.",
        },
        {
          num: "15",
          title: "Runtime Console Errors & Pixel Fire Verification",
          desc: "We inspect the live production console for uncaught JavaScript crashes, hydration mismatches, broken 404 assets, and verify that primary conversion events properly fire to your ad pixels.",
        },
      ],
    },
  ];

  return (
    <>
      <JsonLd data={SECURITY_JSON_LD} />
      <Navbar />

      <main id="main-content" className="editorial-page">
        <style
          dangerouslySetInnerHTML={{
            __html: `
              .editorial-page {
                background: #000000;
                color: #ffffff;
                font-family: var(--font-main), 'Satoshi', sans-serif;
                min-height: 100vh;
                padding-top: 140px;
                padding-bottom: 120px;
                position: relative;
                overflow: hidden;
              }
              .editorial-container {
                max-width: 1040px;
                margin: 0 auto;
                padding: 0 28px;
                position: relative;
                z-index: 2;
              }

              /* Typography Styles */
              .editorial-h1 {
                font-size: clamp(38px, 4.8vw, 60px);
                font-weight: 600;
                letter-spacing: -0.035em;
                line-height: 1.14;
                color: #ffffff;
                margin: 0 auto 28px auto;
                text-align: center;
                max-width: 100%;
              }
              .editorial-h1 .serif-italic {
                font-family: var(--font-serif), 'Instrument Serif', serif;
                font-style: italic;
                font-weight: 400;
              }
              .editorial-lead {
                font-size: 19px;
                line-height: 1.72;
                color: rgba(255, 255, 255, 0.84);
                margin-bottom: 48px;
              }

              .editorial-page section:not(.editorial-cta-box) {
                padding: 0 !important;
                margin: 0 !important;
              }
              .editorial-item:last-child,
              .editorial-check-item:last-child {
                margin-bottom: 0;
              }
              .editorial-divider {
                width: 100%;
                height: 1px;
                background: rgba(255, 255, 255, 0.1);
                margin: 36px 0;
              }

              .editorial-h2 {
                font-size: clamp(28px, 3.4vw, 38px);
                font-weight: 600;
                letter-spacing: -0.025em;
                line-height: 1.22;
                color: #ffffff;
                margin: 0 0 18px 0;
              }
              .editorial-h2 .serif-italic {
                font-family: var(--font-serif), 'Instrument Serif', serif;
                font-style: italic;
                font-weight: 400;
              }
              .editorial-sub {
                font-size: 17.5px;
                line-height: 1.72;
                color: rgba(255, 255, 255, 0.82);
                margin-bottom: 34px;
              }

              .editorial-h3 {
                font-size: 22px;
                font-weight: 600;
                letter-spacing: -0.02em;
                color: #ffffff;
                margin: 32px 0 12px 0;
              }
              .editorial-h4 {
                font-size: 17px;
                font-weight: 600;
                letter-spacing: -0.015em;
                color: #ffffff;
                margin: 24px 0 8px 0;
              }

              /* Editorial Content Blocks */
              .editorial-item {
                margin-bottom: 32px;
              }
              .editorial-item p {
                font-size: 16px;
                line-height: 1.72;
                color: rgba(255, 255, 255, 0.84);
                margin: 8px 0;
              }
              .editorial-item strong {
                color: #ffffff;
                font-weight: 600;
              }

              /* Table of Contents / Index Box */
              .editorial-index-box {
                background: rgba(255, 255, 255, 0.02);
                border: 1px solid rgba(255, 255, 255, 0.08);
                border-radius: 12px;
                padding: 24px 28px;
                margin: 36px 0 52px;
              }
              .editorial-index-title {
                font-family: monospace;
                font-size: 11px;
                letter-spacing: 0.1em;
                text-transform: uppercase;
                color: rgba(255, 255, 255, 0.62);
                margin-bottom: 14px;
              }
              .editorial-index-list {
                list-style: none;
                padding: 0;
                margin: 0;
                display: flex;
                flex-direction: column;
                gap: 10px;
              }
              .editorial-index-list a {
                color: rgba(255, 255, 255, 0.88);
                text-decoration: none;
                font-size: 15px;
                transition: color 0.15s ease;
              }
              .editorial-index-list a:hover {
                color: #ff4533;
              }

              /* Checklist Points */
              .editorial-check-item {
                display: flex;
                align-items: flex-start;
                gap: 14px;
                margin-bottom: 24px;
              }
              .editorial-check-icon {
                color: #38bdf8;
                font-size: 16px;
                margin-top: 2px;
                flex-shrink: 0;
              }
              .editorial-check-content h3 {
                font-size: 16.5px;
                font-weight: 600;
                color: #ffffff;
                margin: 0 0 6px 0;
                letter-spacing: -0.01em;
              }
              .editorial-check-content p {
                font-size: 15.5px;
                line-height: 1.7;
                color: rgba(255, 255, 255, 0.84);
                margin: 0;
              }

              /* 15-Point Protocol Section */
              .pillar-section {
                margin-top: 40px;
                padding-top: 24px;
                border-top: 1px solid rgba(255, 255, 255, 0.08);
              }
              .pillar-tag {
                display: none;
              }
              .pillar-title {
                font-size: clamp(22px, 2.8vw, 30px);
                font-weight: 600;
                color: #ffffff;
                letter-spacing: -0.025em;
                line-height: 1.25;
                margin: 0 0 10px 0;
                text-align: left;
              }
              .pillar-title .pillar-prefix {
                color: #ff4533;
                margin-right: 10px;
                font-weight: 700;
              }
              .pillar-desc {
                font-size: 16px;
                line-height: 1.7;
                color: rgba(255, 255, 255, 0.8);
                margin: 0 0 28px 0;
                text-align: left;
                max-width: 760px;
              }
              .point-item {
                margin-bottom: 22px;
              }
              .point-header {
                font-size: 16px;
                font-weight: 600;
                color: #ffffff;
                letter-spacing: -0.01em;
                margin-bottom: 6px;
              }
              .point-header .point-num {
                font-family: monospace;
                color: #ff4533;
                margin-right: 8px;
              }
              .point-desc {
                font-size: 15.5px;
                line-height: 1.72;
                color: rgba(255, 255, 255, 0.84);
                margin: 0;
              }

              /* Bottom CTA Banner (Clean template-style) */
              .editorial-cta-box {
                margin-top: 80px;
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
              @media (max-width: 640px) {
                .editorial-page {
                  padding-top: 104px;
                  padding-bottom: 64px;
                }
                .editorial-container {
                  padding: 0 16px;
                }
                .sec-hero-orb {
                  top: -120px !important;
                  width: 420px !important;
                  height: 420px !important;
                  opacity: 0.5 !important;
                  transform: translateX(-50%) scale(0.88) !important;
                  display: block !important;
                }
                .editorial-h1 {
                  font-size: clamp(30px, 8.2vw, 38px);
                  line-height: 1.16;
                  margin-bottom: 18px;
                }
                .editorial-lead {
                  font-size: 15px;
                  line-height: 1.6;
                  margin-bottom: 32px;
                }
                .editorial-index-box {
                  padding: 18px 18px;
                  margin: 24px 0 36px;
                }
                .editorial-cta-box {
                  padding: 32px 18px;
                  border-radius: 16px;
                  margin-top: 48px;
                }
                .editorial-cta-box h2 {
                  font-size: clamp(22px, 6.2vw, 28px);
                  line-height: 1.2;
                  margin-bottom: 12px;
                }
                .editorial-cta-box p {
                  font-size: 14px;
                  line-height: 1.55;
                  margin-bottom: 22px;
                }
                .editorial-cta-btn,
                .editorial-cta-btn-sec {
                  width: 100%;
                  padding: 13px 18px;
                  font-size: 14.5px;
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

        <div className="editorial-container">
          {/* Main Title & Lead */}
          <h1 className="editorial-h1">
            Great Design Means Nothing If Your Client&apos;s Site Breaks or{" "}
            <span className="serif-italic">Gets Hacked.</span>
          </h1>
          <p className="editorial-lead">
            Anyone can generate a pretty website with AI in an afternoon. Building software that holds up under real traffic, protects customer data, and never embarrasses your agency takes real engineering. Here is how we protect your reputation on every build.
          </p>

          {/* Table of Contents */}
          <nav className="editorial-index-box" aria-label="Table of contents">
            <div className="editorial-index-title">Table of Contents</div>
            <ul className="editorial-index-list">
              <li><a href="#hidden-risks">1. The Hidden Risk of &ldquo;Vibe-Coded&rdquo; Fulfillment</a></li>
              <li><a href="#how-we-protect">2. How Sky Ignition Labs Protects Every Build</a></li>
              <li><a href="#audit-protocol">3. The 15-Point Security &amp; QA Protocol</a></li>
            </ul>
          </nav>

          {/* Section 1: The Hidden Risks */}
          <section id="hidden-risks">
            <h2 className="editorial-h2">The Hidden Risk of &ldquo;Vibe-Coded&rdquo; Fulfillment</h2>
            <p className="editorial-sub">
              When development is treated as an afterthought or outsourced to fragile AI wrappers, your agency is the one left holding the bill when things go wrong.
            </p>

            {risks.map((risk) => (
              <div key={risk.title} className="editorial-item">
                <h3 className="editorial-h3">{risk.title}</h3>
                <p><strong>The Pain:</strong> {risk.pain}</p>
                <p><strong>The Cost to You:</strong> {risk.cost}</p>
              </div>
            ))}
          </section>

          <div className="editorial-divider" />

          {/* Section 2: How Sky Ignition Labs Protects Every Build */}
          <section id="how-we-protect">
            <h2 className="editorial-h2">How Sky Ignition Labs Protects Every Build</h2>
            <p className="editorial-sub">
              We build websites, portals, and AI systems with the same security standards used in production enterprise software, without slowing down your delivery.
            </p>

            {standards.map((std) => (
              <div key={std.title} className="editorial-check-item">
                <span className="editorial-check-icon" aria-hidden="true">✓</span>
                <div className="editorial-check-content">
                  <h3>{std.title}</h3>
                  <p>{std.desc}</p>
                </div>
              </div>
            ))}
          </section>

          <div className="editorial-divider" />

          {/* Section 3: 15-Point Diagnostic Breakdown */}
          <section id="audit-protocol">
            <h2 className="editorial-h2">
              The 15-Point Security &amp; QA Protocol
            </h2>
            <p className="editorial-sub">
              Automated scanners only catch surface-level issues. We run this 15-point manual check before every build we launch, and we&apos;ll run the exact same audit on any live client site, booking flow, or AI agent you want inspected, delivered as a plain-English, white-label report.
            </p>

            {pillars.map((pillar) => (
              <div key={pillar.tag} className="pillar-section">
                <h3 className="pillar-title">
                  <span className="pillar-prefix">{pillar.tag}:</span>
                  {pillar.title}
                </h3>
                <p className="pillar-desc">{pillar.desc}</p>

                {pillar.points.map((pt) => (
                  <div key={pt.num} className="point-item">
                    <div className="point-header">
                      <span className="point-num">{pt.num}.</span>
                      {pt.title}
                    </div>
                    <p className="point-desc">{pt.desc}</p>
                  </div>
                ))}
              </div>
            ))}
          </section>

          {/* Section 4: Final CTA */}
          <section id="partnership" className="editorial-cta-box">
            <div className="editorial-cta-inner">
              <h2>
                You Focus on Winning Clients. We&apos;ll Make Sure the Tech{" "}
                <span className="serif-italic">Never Lets You Down.</span>
              </h2>
              <p>
                Want to test our standards on a live project? Send over a client site or AI agent for a free 15-point white-label audit, or hop on a quick call to talk through an upcoming build.
              </p>
              <div className="editorial-cta-actions">
                <Link href="/book" className="editorial-cta-btn">
                  <span>Request 15-Point Audit</span>
                  <span aria-hidden="true">→</span>
                </Link>
                <Link href="/book" className="editorial-cta-btn-sec">
                  <span>Schedule a quick call</span>
                  <span aria-hidden="true">→</span>
                </Link>
              </div>
            </div>
            <div className="glow-box" aria-hidden="true">
              <div className="glow-layer glow-1"></div>
            </div>
          </section>
        </div>
      </main>

      <Footer />
    </>
  );
}
