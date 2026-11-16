import SvgSprites from "@/components/SvgSprites";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Link from "next/link";

export const metadata = {
  title: "Engineering Standards & 15-Point Security Audit | Sky Ignition Labs",
  description:
    "How Sky Ignition Labs protects your agency's reputation on every build with locked-down security, scalable architecture, and a 15-point manual inspection protocol.",
};

export default function SecurityPage() {
  const risks = [
    {
      number: "01",
      title: "The Traffic Crash",
      pain: "A client runs a big ad campaign, traffic spikes, and the site freezes or throws errors because the code wasn't built to scale.",
      cost: "Refunded retainers, wasted ad spend, and an angry client blaming your agency.",
      tag: "Scale Bottleneck",
    },
    {
      number: "02",
      title: "The Silent Data Leak",
      pain: "Cheap builds often leave database doors unlocked or expose private API keys right in the browser code.",
      cost: "Customer emails, leads, and payment details get scraped, turning a $5,000 project into a legal nightmare.",
      tag: "Security Exposure",
    },
    {
      number: "03",
      title: "The 'Spaghetti Code' Trap",
      pain: "AI-pasted code works until you need one small change, at which point three other features break.",
      cost: "Simple updates take weeks, or you end up paying to rebuild the entire site from scratch.",
      tag: "Technical Debt",
    },
  ];

  const standards = [
    {
      title: "Locked-Down Credentials & Keys",
      desc: "We never leave passwords, database keys, or third-party integrations exposed in public code. Everything sensitive stays behind secure server walls and environment isolation.",
      badge: "Zero Client Leaks",
    },
    {
      title: "Built for Real-World Traffic",
      desc: "Whether your client gets 50 visitors a day or 50,000 from a viral campaign, we structure databases and hosting so pages stay fast, responsive, and 100% online.",
      badge: "High-Concurrency",
    },
    {
      title: "Clean, Maintainable Architecture",
      desc: "No messy shortcuts. Our engineering team writes structured, documented code so future features can be added cleanly without breaking what already works.",
      badge: "Scalable Codebase",
    },
    {
      title: "Pre-Launch Security & Stress Audit",
      desc: "Before we ever hand you a staging link, we test forms, logins, permissions, and mobile responsiveness so you look like a hero on launch day.",
      badge: "15-Point QA Pass",
    },
  ];

  const auditPillars = [
    {
      pillarNum: "PILLAR 01",
      title: "Exposed Keys, Data Leaks & Infrastructure Security",
      subtitle: "Protecting your agency from data breaches, hijacked webhooks, and compliance nightmares.",
      points: [
        {
          num: "01",
          title: "Frontend Secret & API Key Exposure",
          desc: "We inspect compiled production bundles and network payloads to ensure OpenAI keys, Supabase service-role tokens, and private Make/Zapier webhooks aren’t exposed in the browser where anyone can steal them.",
        },
        {
          num: "02",
          title: "Source Code & Environment File Leaks",
          desc: "We test for publicly accessible .env configurations, exposed staging routes, and unstripped production source maps (.js.map) that allow competitors or bad actors to download your raw codebase.",
        },
        {
          num: "03",
          title: "Database Access & Row-Level Security (RLS)",
          desc: "We verify that your database tables and API endpoints strictly enforce authentication rules—ensuring an unauthorized user can’t query, scrape, or overwrite your client’s customer records from the browser console.",
        },
        {
          num: "04",
          title: "HTTP Security Headers & Clickjacking Defense",
          desc: "We audit server response headers (CSP, HSTS, X-Frame-Options, and CORS policies) to prevent cross-site scripting attacks, unauthorized iframe embedding, and data injection.",
        },
      ],
    },
    {
      pillarNum: "PILLAR 02",
      title: "Core Web Vitals & Paid-Traffic Speed Bottlenecks",
      subtitle: "Eliminating the hidden performance drag that quietly inflates your client’s CPA and kills ad ROAS.",
      points: [
        {
          num: "05",
          title: "Above-the-Fold Render & LCP Bottlenecks",
          desc: "We analyze hero media compression, server response times (TTFB), and asset priority to ensure the primary landing view renders in under 2.5 seconds—before paid mobile traffic bounces.",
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
          desc: "We profile JavaScript execution weight and heavy DOM animations to ensure butter-smooth scrolling and instant button response times on mid-range iOS and Android devices.",
        },
      ],
    },
    {
      pillarNum: "PILLAR 03",
      title: "AI Agent Guardrails & Prompt-Injection Defense",
      subtitle: "Making sure your client’s AI chatbot doesn't hallucinate fake discounts, leak system prompts, or drain your API wallet.",
      points: [
        {
          num: "09",
          title: "Prompt Injection & System Instruction Extraction",
          desc: "We run adversarial jailbreak attempts against your live AI agent to verify that users cannot trick the bot into ignoring its rules or revealing your proprietary system prompt.",
        },
        {
          num: "10",
          title: "Brand Safety, Competitor & Discount Hallucinations",
          desc: "We stress-test the agent with off-script edge cases—attempting to get it to recommend competitors, invent unauthorized pricing/discounts, or make legally binding promises.",
        },
        {
          num: "11",
          title: "API Token-Drain & Rate-Limit Protection",
          desc: "We inspect the chat endpoint for payload size caps and IP rate-limiting, ensuring a malicious script can’t flood your widget with massive prompts and drain thousands of dollars in OpenAI/Anthropic credits overnight.",
        },
        {
          num: "12",
          title: "Dead-End Recovery & Human Handoff Routing",
          desc: "We verify how the agent handles frustrated prospects or complex edge cases—ensuring it cleanly captures lead data and triggers an instant CRM/Slack alert instead of trapping the lead in a repetitive loop.",
        },
      ],
    },
    {
      pillarNum: "PILLAR 04",
      title: "Mobile QA, Lead Capture & Conversion Integrity",
      subtitle: "Ensuring every click, form submission, and calendar booking actually lands in your client's CRM.",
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
      <SvgSprites />
      <Navbar />

      <main className="security-page-wrap">
        <style
          dangerouslySetInnerHTML={{
            __html: `
              .security-page-wrap {
                background: #000000;
                color: #ffffff;
                font-family: var(--font-main), 'Satoshi', sans-serif;
                min-height: 100vh;
                padding-top: 140px;
                padding-bottom: 100px;
                position: relative;
                overflow: hidden;
              }
              .sec-container {
                max-width: 1140px;
                margin: 0 auto;
                padding: 0 24px;
                position: relative;
                z-index: 2;
              }

              /* Hero Section */
              .sec-hero {
                text-align: center;
                max-width: 880px;
                margin: 0 auto 90px;
              }
              .sec-eyebrow {
                display: inline-flex;
                align-items: center;
                gap: 8px;
                padding: 6px 16px;
                border-radius: 9999px;
                background: rgba(255, 69, 51, 0.08);
                border: 1px solid rgba(255, 69, 51, 0.28);
                color: #ff4533;
                font-family: monospace;
                font-size: 11.5px;
                font-weight: 600;
                letter-spacing: 0.08em;
                text-transform: uppercase;
                margin-bottom: 24px;
              }
              .sec-eyebrow-dot {
                width: 6px;
                height: 6px;
                border-radius: 50%;
                background: #ff4533;
              }
              .sec-h1 {
                font-size: clamp(38px, 5.2vw, 64px);
                font-weight: 600;
                letter-spacing: -0.035em;
                line-height: 1.1;
                color: #ffffff;
                margin-bottom: 24px;
              }
              .sec-h1 .serif-italic {
                font-family: var(--font-serif), 'Instrument Serif', serif;
                font-style: italic;
                font-weight: 400;
                letter-spacing: 0;
              }
              .sec-sub {
                font-size: clamp(16px, 1.9vw, 18.5px);
                line-height: 1.62;
                color: rgba(255, 255, 255, 0.65);
                max-width: 740px;
                margin: 0 auto 36px;
              }

              /* Section 1: The Hidden Risks */
              .sec-block {
                margin-bottom: 110px;
              }
              .sec-block-header {
                text-align: center;
                max-width: 720px;
                margin: 0 auto 48px;
              }
              .sec-block-tag {
                font-family: monospace;
                font-size: 11px;
                letter-spacing: 0.12em;
                text-transform: uppercase;
                color: rgba(255, 255, 255, 0.45);
                margin-bottom: 12px;
              }
              .sec-block-h2 {
                font-size: clamp(28px, 3.4vw, 42px);
                font-weight: 600;
                letter-spacing: -0.025em;
                line-height: 1.2;
                color: #ffffff;
                margin-bottom: 14px;
              }
              .sec-block-h2 .serif-italic {
                font-family: var(--font-serif), 'Instrument Serif', serif;
                font-style: italic;
                font-weight: 400;
              }
              .sec-block-desc {
                font-size: 15.5px;
                color: rgba(255, 255, 255, 0.55);
                line-height: 1.6;
              }
              .sec-risk-grid {
                display: grid;
                grid-template-columns: repeat(3, 1fr);
                gap: 24px;
              }
              @media (max-width: 880px) {
                .sec-risk-grid {
                  grid-template-columns: 1fr;
                  gap: 20px;
                }
              }
              .sec-risk-card {
                background:
                  radial-gradient(320px 200px at 0% 0%, rgba(255, 69, 51, 0.1) 0%, rgba(13, 13, 15, 0.6) 70%, transparent 100%),
                  #0c0c0e;
                border: 1px solid rgba(255, 255, 255, 0.08);
                border-radius: 20px;
                padding: 32px 28px;
                display: flex;
                flex-direction: column;
                justify-content: space-between;
                box-shadow: 0 16px 40px rgba(0, 0, 0, 0.5);
                transition: transform 0.25s ease, border-color 0.25s ease;
              }
              .sec-risk-card:hover {
                transform: translateY(-4px);
                border-color: rgba(255, 69, 51, 0.35);
              }
              .sec-risk-top {
                display: flex;
                align-items: center;
                justify-content: space-between;
                margin-bottom: 20px;
              }
              .sec-risk-num {
                font-family: monospace;
                font-size: 13px;
                font-weight: 700;
                color: #ff4533;
                background: rgba(255, 69, 51, 0.12);
                border: 1px solid rgba(255, 69, 51, 0.25);
                padding: 3px 9px;
                border-radius: 6px;
              }
              .sec-risk-tag {
                font-family: monospace;
                font-size: 10.5px;
                color: rgba(255, 255, 255, 0.4);
                text-transform: uppercase;
                letter-spacing: 0.06em;
              }
              .sec-risk-title {
                font-size: 20px;
                font-weight: 600;
                color: #ffffff;
                letter-spacing: -0.02em;
                margin-bottom: 12px;
              }
              .sec-risk-pain {
                font-size: 14.5px;
                line-height: 1.58;
                color: rgba(255, 255, 255, 0.62);
                margin-bottom: 20px;
              }
              .sec-risk-cost-box {
                padding: 14px 16px;
                background: rgba(239, 68, 68, 0.06);
                border: 1px solid rgba(239, 68, 68, 0.2);
                border-radius: 12px;
              }
              .sec-cost-lbl {
                font-family: monospace;
                font-size: 10px;
                text-transform: uppercase;
                letter-spacing: 0.08em;
                color: #f87171;
                font-weight: 700;
                margin-bottom: 4px;
              }
              .sec-cost-val {
                font-size: 13px;
                line-height: 1.5;
                color: rgba(255, 255, 255, 0.85);
              }

              /* 15-POINT PROTOCOL BENTO GRID */
              .sec-15pt-grid {
                display: grid;
                grid-template-columns: repeat(2, 1fr);
                gap: 24px;
              }
              @media (max-width: 900px) {
                .sec-15pt-grid {
                  grid-template-columns: 1fr;
                }
              }
              .sec-pillar-card {
                background:
                  radial-gradient(400px 220px at 0% 0%, rgba(255, 69, 51, 0.08) 0%, rgba(13, 13, 15, 0.7) 65%, transparent 100%),
                  #0c0c0e;
                border: 1px solid rgba(255, 255, 255, 0.09);
                border-radius: 24px;
                padding: 32px 30px;
                display: flex;
                flex-direction: column;
                gap: 24px;
                box-shadow: 0 16px 45px rgba(0, 0, 0, 0.55);
                transition: transform 0.25s ease, border-color 0.25s ease;
              }
              .sec-pillar-card:hover {
                transform: translateY(-3px);
                border-color: rgba(255, 255, 255, 0.18);
              }
              .sec-pillar-head {
                padding-bottom: 18px;
                border-bottom: 1px solid rgba(255, 255, 255, 0.08);
              }
              .sec-pillar-label {
                font-family: monospace;
                font-size: 11px;
                font-weight: 700;
                letter-spacing: 0.1em;
                color: #ff4533;
                background: rgba(255, 69, 51, 0.1);
                border: 1px solid rgba(255, 69, 51, 0.25);
                padding: 3px 9px;
                border-radius: 6px;
                display: inline-block;
                margin-bottom: 12px;
              }
              .sec-pillar-title {
                font-size: 20px;
                font-weight: 600;
                color: #ffffff;
                letter-spacing: -0.02em;
                line-height: 1.3;
                margin-bottom: 8px;
              }
              .sec-pillar-sub {
                font-size: 13.5px;
                line-height: 1.55;
                color: rgba(255, 255, 255, 0.55);
                margin: 0;
              }
              .sec-pillar-items {
                display: flex;
                flex-direction: column;
                gap: 18px;
              }
              .sec-point-row {
                display: flex;
                align-items: flex-start;
                gap: 14px;
              }
              .sec-point-num {
                font-family: monospace;
                font-size: 12px;
                font-weight: 700;
                color: #ff4533;
                background: rgba(255, 69, 51, 0.12);
                border: 1px solid rgba(255, 69, 51, 0.25);
                padding: 3px 7px;
                border-radius: 6px;
                flex-shrink: 0;
                margin-top: 2px;
              }
              .sec-point-content {
                display: flex;
                flex-direction: column;
                gap: 4px;
              }
              .sec-point-title {
                font-size: 15px;
                font-weight: 600;
                color: #ffffff;
                letter-spacing: -0.01em;
                line-height: 1.35;
              }
              .sec-point-desc {
                font-size: 13px;
                line-height: 1.55;
                color: rgba(255, 255, 255, 0.6);
                margin: 0;
              }

              /* Section 2: Standards Checklist */
              .sec-standards-grid {
                display: grid;
                grid-template-columns: repeat(2, 1fr);
                gap: 22px;
              }
              @media (max-width: 820px) {
                .sec-standards-grid {
                  grid-template-columns: 1fr;
                }
              }
              .sec-std-card {
                background:
                  radial-gradient(320px 200px at 100% 0%, rgba(56, 189, 248, 0.08) 0%, rgba(13, 13, 15, 0.6) 70%, transparent 100%),
                  #0c0c0e;
                border: 1px solid rgba(255, 255, 255, 0.08);
                border-radius: 20px;
                padding: 30px 28px;
                display: flex;
                flex-direction: column;
                gap: 14px;
                transition: transform 0.25s ease, border-color 0.25s ease;
              }
              .sec-std-card:hover {
                transform: translateY(-3px);
                border-color: rgba(56, 189, 248, 0.35);
              }
              .sec-std-header {
                display: flex;
                align-items: center;
                justify-content: space-between;
                gap: 12px;
              }
              .sec-std-title-wrap {
                display: flex;
                align-items: center;
                gap: 10px;
              }
              .sec-std-icon {
                width: 22px;
                height: 22px;
                color: #38bdf8;
                flex-shrink: 0;
              }
              .sec-std-title {
                font-size: 17.5px;
                font-weight: 600;
                color: #ffffff;
                letter-spacing: -0.015em;
              }
              .sec-std-badge {
                font-family: monospace;
                font-size: 11px;
                color: #38bdf8;
                background: rgba(56, 189, 248, 0.1);
                border: 1px solid rgba(56, 189, 248, 0.25);
                padding: 3px 9px;
                border-radius: 6px;
                white-space: nowrap;
              }
              .sec-std-desc {
                font-size: 14.5px;
                line-height: 1.62;
                color: rgba(255, 255, 255, 0.65);
                margin: 0;
              }

              /* Section 3: Final Callout Box */
              .sec-cta-card {
                background: #0d0d10;
                border: 1px solid rgba(255, 255, 255, 0.1);
                border-radius: 28px;
                padding: 68px 36px;
                text-align: center;
                position: relative;
                overflow: hidden;
                box-shadow: 0 30px 80px rgba(0, 0, 0, 0.7);
              }
              .sec-cta-glow {
                position: absolute;
                bottom: -110px;
                left: 50%;
                transform: translateX(-50%);
                width: 680px;
                max-width: 90%;
                height: 220px;
                background: radial-gradient(
                  ellipse at center,
                  rgba(59, 130, 246, 0.45) 0%,
                  rgba(255, 69, 51, 0.35) 45%,
                  rgba(0, 0, 0, 0) 75%
                );
                filter: blur(54px);
                pointer-events: none;
              }
              .sec-cta-inner {
                position: relative;
                z-index: 2;
                max-width: 760px;
                margin: 0 auto;
              }
              .sec-cta-h2 {
                font-size: clamp(30px, 4vw, 48px);
                font-weight: 600;
                letter-spacing: -0.03em;
                line-height: 1.18;
                color: #ffffff;
                margin-bottom: 20px;
              }
              .sec-cta-h2 .serif-italic {
                font-family: var(--font-serif), 'Instrument Serif', serif;
                font-style: italic;
                font-weight: 400;
              }
              .sec-cta-sub {
                font-size: 16.5px;
                line-height: 1.62;
                color: rgba(255, 255, 255, 0.65);
                margin-bottom: 34px;
              }
              .sec-cta-btn {
                display: inline-flex;
                align-items: center;
                gap: 10px;
                background: #ff4533;
                color: #ffffff;
                font-size: 15.5px;
                font-weight: 600;
                padding: 14px 28px;
                border-radius: 12px;
                text-decoration: none;
                transition: all 0.2s ease;
                box-shadow: 0 6px 22px rgba(255, 69, 51, 0.4);
              }
              .sec-cta-btn:hover {
                background: #ff5a4a;
                transform: translateY(-2px);
              }
              .sec-cta-btn svg {
                transition: transform 0.2s ease;
              }
              .sec-cta-btn:hover svg {
                transform: translateX(3px);
              }
            `,
          }}
        />

        <div className="sec-container">
          {/* Hero Section */}
          <section className="sec-hero">
            <div className="sec-eyebrow">
              <span className="sec-eyebrow-dot" />
              <span>ENGINEERING STANDARDS &amp; RELIABILITY</span>
            </div>
            <h1 className="sec-h1">
              Great Design Means Nothing If Your Client&apos;s Site Breaks or{" "}
              <span className="serif-italic">Gets Hacked.</span>
            </h1>
            <p className="sec-sub">
              Anyone can generate a pretty website with AI in an afternoon. Building software that holds up under real traffic, protects customer data, and never embarrasses your agency takes real engineering. Here is how we protect your reputation on every build.
            </p>
          </section>

          {/* Section 1: Hidden Risks */}
          <section className="sec-block">
            <div className="sec-block-header">
              <div className="sec-block-tag">THE PROBLEM WITH CHEAP FULFILLMENT</div>
              <h2 className="sec-block-h2">The Hidden Risk of &ldquo;Vibe-Coded&rdquo; Builds</h2>
              <p className="sec-block-desc">
                When development is treated as an afterthought or outsourced to fragile AI wrappers, your agency is the one left holding the bill when things go wrong.
              </p>
            </div>

            <div className="sec-risk-grid">
              {risks.map((risk, idx) => (
                <div key={idx} className="sec-risk-card">
                  <div>
                    <div className="sec-risk-top">
                      <span className="sec-risk-num">{risk.number}</span>
                      <span className="sec-risk-tag">{risk.tag}</span>
                    </div>
                    <h3 className="sec-risk-title">{risk.title}</h3>
                    <p className="sec-risk-pain">{risk.pain}</p>
                  </div>
                  <div className="sec-risk-cost-box">
                    <div className="sec-cost-lbl">THE COST TO YOUR AGENCY:</div>
                    <div className="sec-cost-val">{risk.cost}</div>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* SECTION: 15-POINT PROTOCOL BENTO GRID */}
          <section className="sec-block" id="protocol">
            <div className="sec-block-header">
              <div className="sec-block-tag">WHAT WE INSPECT // 15-POINT ARCHITECTURE &amp; SECURITY PROTOCOL</div>
              <h2 className="sec-block-h2">
                Every blind spot cheap devs miss. <span className="serif-italic">Checked by hand.</span>
              </h2>
              <p className="sec-block-desc">
                Automated scanners only catch surface-level fluff. Our engineering leads manually stress-test your client’s live website, booking flows, and AI agents across 15 critical failure points—delivering a plain-English, white-label diagnostic report in 48 hours.
              </p>
            </div>

            <div className="sec-15pt-grid">
              {auditPillars.map((pillar, pIdx) => (
                <div key={pIdx} className="sec-pillar-card">
                  <div className="sec-pillar-head">
                    <span className="sec-pillar-label">{pillar.pillarNum}</span>
                    <h3 className="sec-pillar-title">{pillar.title}</h3>
                    <p className="sec-pillar-sub">{pillar.subtitle}</p>
                  </div>
                  <div className="sec-pillar-items">
                    {pillar.points.map((pt, ptIdx) => (
                      <div key={ptIdx} className="sec-point-row">
                        <span className="sec-point-num">{pt.num}</span>
                        <div className="sec-point-content">
                          <span className="sec-point-title">{pt.title}</span>
                          <p className="sec-point-desc">{pt.desc}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Section 2: How We Protect Every Build */}
          <section className="sec-block">
            <div className="sec-block-header">
              <div className="sec-block-tag">OUR ENGINEERING PROTOCOL</div>
              <h2 className="sec-block-h2">How Sky Ignition Labs Protects Every Build</h2>
              <p className="sec-block-desc">
                Zero jargon. 100% peace of mind. We build websites, portals, and AI systems with the same security rigour used in enterprise web applications.
              </p>
            </div>

            <div className="sec-standards-grid">
              {standards.map((std, idx) => (
                <div key={idx} className="sec-std-card">
                  <div className="sec-std-header">
                    <div className="sec-std-title-wrap">
                      <svg className="sec-std-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                        <polyline points="20 6 9 17 4 12" />
                      </svg>
                      <span className="sec-std-title">{std.title}</span>
                    </div>
                    <span className="sec-std-badge">{std.badge}</span>
                  </div>
                  <p className="sec-std-desc">{std.desc}</p>
                </div>
              ))}
            </div>
          </section>

          {/* Section 3: Agency Trust Callout CTA */}
          <section className="sec-cta-card">
            <div className="sec-cta-inner">
              <h2 className="sec-cta-h2">
                You Focus on Winning Clients. We&apos;ll Make Sure the Tech{" "}
                <span className="serif-italic">Never Lets You Down.</span>
              </h2>
              <p className="sec-cta-sub">
                You shouldn&apos;t have to become a cybersecurity expert just to offer web development, custom portals, or AI agents. Partner with a technical pod that treats your clients&apos; data and uptime as seriously as you do.
              </p>
              <a href="mailto:hello@skyignitionlabs.com" className="sec-cta-btn">
                <span>Book a 15-Minute Partner Call</span>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                  <line x1="5" y1="12" x2="19" y2="12" />
                  <polyline points="12 5 19 12 12 19" />
                </svg>
              </a>
            </div>
            <div className="sec-cta-glow" />
          </section>
        </div>
      </main>

      <Footer />
    </>
  );
}
