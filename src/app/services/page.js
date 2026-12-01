"use client";

import { useState } from "react";
import Link from "next/link";
import { SvgSprites, Navbar, Footer, ChatWidget } from "@/components";

const SERVICES = [
  {
    number: "01",
    title: "High-Converting Web Experiences & UI/UX",
    description:
      "Precision-engineered Next.js and React web builds with tactile micro-interactions and sub-second loading that guide visitors straight to action, delivered 100% white-label under your agency's brand.",
    image: "/images/service-1.jpg",
    investmentCopy:
      "Builds start at $1,200 flat per sprint, covering Figma-to-code engineering, animations, Core Web Vitals optimization, and staging handoff in 3 to 5 business days.",
    included: [
      "Figma-to-Code with 100% pixel fidelity",
      "Custom Next.js, React & Tailwind CSS architecture",
      "98+ Google PageSpeed mobile score baseline",
      "Smooth Framer Motion micro-interactions & UI",
      "Dynamic lead capture & booking form integration",
      "On-page semantic SEO & metadata structure",
      "Cross-device QA testing across iOS, Android & Desktop",
      "Zero-downtime Vercel or custom cloud deployment",
    ],
  },
  {
    number: "02",
    title: "AI Agents, Voice Systems & CRM Automation",
    description:
      "Help your clients capture, qualify, and book leads 24/7 without manual staff overhead. We engineer custom AI voice and chat agents wired directly into GoHighLevel and live CRMs.",
    image: "/images/service-2.jpg",
    investmentCopy:
      "Turnkey AI agent deployments start at $1,500 flat, including prompt-injection guardrails, CRM webhook sync, and 4 to 7 day sprint delivery so you can command 50–70% agency margins.",
    included: [
      "Intelligent 24/7 AI chat & neural voice intake agents",
      "Live CRM order, booking & lead status lookups",
      "Two-way GoHighLevel (GHL) calendar & pipeline sync",
      "Automated SMS & email follow-up workflows",
      "Prompt-injection hardening & guardrail sandboxing",
      "Human manager escalation & direct phone handoff",
      "Real-time telemetry & conversation logging",
      "White-labeled admin dashboard for your client",
    ],
  },
  {
    number: "03",
    title: "Custom Software, Portals & Mobile Frontends",
    description:
      "When off-the-shelf SaaS breaks down, we engineer tailored client portals, internal CRMs, and multi-tenant web applications fitted to your client's exact operational workflow.",
    image:
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1200&h=750&q=85",
    investmentCopy:
      "Custom portal & SaaS builds are scoped with fixed milestones within 24-48 hours, with 1 to 3 week sprint execution and full IP/GitHub ownership transferred at launch.",
    included: [
      "Bespoke CRMs, client portals & admin dashboards",
      "Role-based access control (RBAC) & secure auth",
      "Stripe Connect, invoicing & subscription billing",
      "Rock-solid Node.js, PostgreSQL or MongoDB backends",
      "Third-party REST, GraphQL & ERP API integrations",
      "Responsive cross-device web & PWA frontends",
      "Automated error monitoring & structured logging",
      "Full source code & documentation handoff",
    ],
  },
  {
    number: "04",
    title: "Audits, Security & White-Glove Deployment",
    description:
      "Guarantee every project you hand over to a client is bulletproof. We run deep vulnerability scans, Row-Level Security checks, and speed diagnostics before your client ever sees a link.",
    image:
      "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&w=1200&h=750&q=85",
    investmentCopy:
      "15-point technical & security audits are delivered in 48 hours as a neutral, white-label PDF, ready to forward to your client or pair with a flat-rate $420+ remediation sprint.",
    included: [
      "Client bundle API key & environment leak inspection",
      "Database Row-Level Security (RLS) permission audits",
      "AI agent prompt-injection & jailbreak testing",
      "Core Web Vitals & render-blocking script remediation",
      "End-to-end cross-browser & mobile QA testing",
      "Domain DNS, SSL & staging environment setup",
      "CI/CD pipeline configuration on Vercel, AWS or Netlify",
      "White-labeled executive health report for your client",
    ],
  },
  {
    number: "05",
    title: "Vibe Code Clean Up & Prototype Refactoring",
    description:
      "Rescuing messy, fragile AI-generated prototypes into clean, modular, production-grade software. We untangle monolithic files and patch security holes without rewriting from scratch.",
    image:
      "https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=1200&h=750&q=85",
    investmentCopy:
      "Codebase rescue sprints start at $950 flat with a 2 to 5 day turnaround, turning unstable Cursor, Lovable, or Bolt prototypes into scalable production apps.",
    included: [
      "Anti-'vibe-code' diagnostics & edge-case stabilization",
      "Breaking 1,000+ line files into modular components",
      "Strict TypeScript typing & Zod API schema validation",
      "Memory leak, hydration & infinite re-render fixes",
      "Database query optimization & state decoupling",
      "Removing hardcoded secrets & unsafe client calls",
      "Clean Git history & maintainable folder structure",
      "Optional monthly maintenance retainer handoff",
    ],
  },
  {
    number: "06",
    title: "Legacy to Modern Migrations",
    description:
      "Modernize slow, plugin-bloated WordPress, PHP, and legacy storefronts into sub-second Next.js and headless architectures while preserving 100% of search rankings and data.",
    image: "/images/service-6.jpg",
    investmentCopy:
      "Zero-downtime migrations are scoped within 24 hours at fixed partner pricing, delivering 99+ mobile PageSpeed scores and lower hosting overhead.",
    included: [
      "WordPress & PHP to static/SSR Next.js migrations",
      "Headless Shopify & custom Storefront API checkouts",
      "100% SEO preservation & automated 301 redirect maps",
      "Zero-downtime customer & product data transfer",
      "Elimination of vulnerable third-party plugins",
      "Sub-second page transitions & edge caching",
      "Clean headless CMS setup for easy client edits",
      "Post-launch monitoring & 2–4 hour priority support",
    ],
  },
];

export default function ServicesPage() {
  const [slideIdx, setSlideIdx] = useState(0);

  return (
    <>
      <SvgSprites />
      <Navbar />
      <main className="srv-page">
        <style
          dangerouslySetInnerHTML={{
            __html: `
              .srv-page {
                background: #000000;
                min-height: 100vh;
                padding-top: 132px;
                padding-bottom: 84px;
                font-family: var(--font-main), 'Satoshi', sans-serif;
              }
              .srv-container {
                max-width: 1120px;
                margin: 0 auto;
                padding: 0 24px;
              }
              .srv-hero {
                text-align: center;
                max-width: 760px;
                margin: 0 auto 72px;
                display: flex;
                flex-direction: column;
                align-items: center;
                gap: 14px;
              }
              .srv-hero h1 {
                margin: 0;
              }
              .srv-hero .subtext {
                margin: 0;
              }

              /* Alternating Service Rows */
              .srv-list {
                display: flex;
                flex-direction: column;
                gap: 88px;
              }
              .srv-row {
                display: grid;
                grid-template-columns: 0.92fr 1.08fr;
                gap: 56px;
                align-items: center;
              }
              .srv-row.reversed .srv-card-col {
                order: 2;
              }
              .srv-row.reversed .srv-info-col {
                order: 1;
              }

              /* Left/Right Glassmorphic Investment Card */
              .srv-invest-card {
                position: relative;
                background: linear-gradient(
                  180deg,
                  rgba(24, 26, 35, 0.72) 0%,
                  rgba(10, 11, 16, 0.92) 100%
                );
                backdrop-filter: blur(22px);
                -webkit-backdrop-filter: blur(22px);
                border: 1px solid rgba(255, 255, 255, 0.12);
                border-radius: 18px;
                overflow: hidden;
                box-shadow:
                  0 26px 64px rgba(0, 0, 0, 0.7),
                  inset 0 1px 0 rgba(255, 255, 255, 0.16);
                transition: transform 0.28s ease, border-color 0.28s ease, box-shadow 0.28s ease;
              }
              .srv-invest-card::before {
                content: "";
                position: absolute;
                top: -70px;
                left: 50%;
                transform: translateX(-50%);
                width: 280px;
                height: 160px;
                border-radius: 50%;
                background: radial-gradient(
                  circle,
                  rgba(255, 69, 51, 0.18) 0%,
                  rgba(56, 189, 248, 0.08) 55%,
                  transparent 75%
                );
                filter: blur(42px);
                pointer-events: none;
              }
              .srv-invest-card:hover {
                transform: translateY(-3px);
                border-color: rgba(255, 255, 255, 0.2);
                box-shadow:
                  0 32px 76px rgba(0, 0, 0, 0.78),
                  inset 0 1px 0 rgba(255, 255, 255, 0.22);
              }
              .srv-invest-img-wrap {
                position: relative;
                width: 100%;
                aspect-ratio: 16 / 10;
                overflow: hidden;
                background: #08090d;
                border-bottom: 1px solid rgba(255, 255, 255, 0.09);
              }
              .srv-invest-img {
                width: 100%;
                height: 100%;
                object-fit: cover;
                display: block;
                transition: transform 0.5s cubic-bezier(0.16, 1, 0.3, 1);
              }
              .srv-invest-card:hover .srv-invest-img {
                transform: scale(1.04);
              }
              .srv-slider-btn {
                position: absolute;
                top: 50%;
                transform: translateY(-50%);
                z-index: 4;
                width: 34px;
                height: 34px;
                border-radius: 50%;
                background: rgba(10, 11, 16, 0.72);
                border: 1px solid rgba(255, 255, 255, 0.22);
                color: #ffffff;
                display: flex;
                align-items: center;
                justify-content: center;
                cursor: pointer;
                backdrop-filter: blur(10px);
                -webkit-backdrop-filter: blur(10px);
                transition: background 0.2s ease, border-color 0.2s ease, transform 0.2s ease;
              }
              .srv-slider-btn:hover {
                background: #ff4533;
                border-color: #ff4533;
                transform: translateY(-50%) scale(1.06);
              }
              .srv-slider-btn.prev {
                left: 12px;
              }
              .srv-slider-btn.next {
                right: 12px;
              }
              .srv-slider-dots {
                position: absolute;
                bottom: 12px;
                left: 50%;
                transform: translateX(-50%);
                z-index: 4;
                display: inline-flex;
                align-items: center;
                gap: 6px;
                padding: 5px 10px;
                border-radius: 999px;
                background: rgba(10, 11, 16, 0.75);
                border: 1px solid rgba(255, 255, 255, 0.16);
                backdrop-filter: blur(10px);
                -webkit-backdrop-filter: blur(10px);
              }
              .srv-slider-dot {
                padding: 2px 8px;
                border-radius: 999px;
                border: none;
                background: transparent;
                color: rgba(255, 255, 255, 0.6);
                font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
                font-size: 11px;
                font-weight: 600;
                cursor: pointer;
                transition: all 0.2s ease;
              }
              .srv-slider-dot.active {
                background: #ff4533;
                color: #ffffff;
              }
              .srv-invest-body {
                position: relative;
                z-index: 2;
                padding: 30px 28px 32px;
                display: flex;
                flex-direction: column;
                align-items: center;
                text-align: center;
                gap: 14px;
              }
              .srv-invest-meta {
                display: inline-flex;
                align-items: center;
                gap: 8px;
                padding: 5px 12px;
                border-radius: 999px;
                background: rgba(255, 255, 255, 0.05);
                border: 1px solid rgba(255, 255, 255, 0.1);
                font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
                font-size: 11px;
                font-weight: 600;
                letter-spacing: 0.05em;
                text-transform: uppercase;
                color: rgba(255, 255, 255, 0.78);
                margin-bottom: 4px;
              }
              .srv-invest-meta-dot {
                width: 6px;
                height: 6px;
                border-radius: 50%;
                background: #ff4533;
                box-shadow: 0 0 8px rgba(255, 69, 51, 0.8);
              }
              .srv-invest-title {
                font-size: 24px;
                font-weight: 500;
                letter-spacing: -0.025em;
                color: #ffffff;
                margin: 0;
              }
              .srv-invest-copy {
                font-size: 14px;
                line-height: 1.62;
                color: rgba(255, 255, 255, 0.62);
                margin: 0 0 6px 0;
                max-width: 390px;
              }
              .srv-book-btn {
                display: inline-flex;
                align-items: center;
                justify-content: center;
                padding: 11px 24px;
                border-radius: 7px;
                background: #ff4533;
                color: #ffffff;
                font-size: 14px;
                font-weight: 600;
                text-decoration: none;
                transition: background 0.2s ease, transform 0.2s ease;
              }
              .srv-book-btn:hover {
                background: #ff5b4a;
                transform: translateY(-1px);
              }

              /* Service Details Column */
              .srv-info-col {
                display: flex;
                flex-direction: column;
                align-items: flex-start;
              }
              .srv-title-wrap {
                position: relative;
                padding-left: 18px;
                margin: 0 0 16px 0;
              }
              .srv-title-wrap::before {
                content: "";
                position: absolute;
                left: 0;
                top: 4px;
                bottom: 4px;
                width: 3px;
                border-radius: 999px;
                background: linear-gradient(
                  180deg,
                  #ff4533 0%,
                  rgba(255, 69, 51, 0.4) 70%,
                  transparent 100%
                );
              }
              .srv-title-index {
                display: block;
                font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
                font-size: 11px;
                font-weight: 600;
                letter-spacing: 0.14em;
                text-transform: uppercase;
                color: rgba(255, 255, 255, 0.45);
                margin-bottom: 6px;
              }
              .srv-title {
                font-size: clamp(28px, 3.2vw, 40px);
                font-weight: 600;
                letter-spacing: -0.035em;
                line-height: 1.14;
                margin: 0;
                text-align: left;
                background: linear-gradient(135deg, #ffffff 0%, #e4e4e7 58%, #9ca3af 100%);
                -webkit-background-clip: text;
                background-clip: text;
                -webkit-text-fill-color: transparent;
                color: #ffffff;
              }
              .srv-desc {
                font-size: 15px;
                line-height: 1.65;
                color: rgba(255, 255, 255, 0.65);
                margin: 0 0 26px 0;
              }
              .srv-included-heading {
                font-size: 22px;
                font-weight: 500;
                letter-spacing: -0.02em;
                color: #ffffff;
                margin: 0 0 16px 0;
              }
              .srv-included-list {
                list-style: none;
                padding: 0;
                margin: 0;
                display: flex;
                flex-direction: column;
                gap: 11px;
              }
              .srv-included-list li {
                position: relative;
                padding-left: 16px;
                font-size: 14.5px;
                line-height: 1.5;
                color: rgba(255, 255, 255, 0.86);
              }
              .srv-included-list li::before {
                content: "";
                position: absolute;
                left: 0;
                top: 9px;
                width: 4px;
                height: 4px;
                border-radius: 50%;
                background: rgba(255, 255, 255, 0.72);
              }

              @media (max-width: 900px) {
                .srv-list {
                  gap: 64px;
                }
                .srv-row {
                  grid-template-columns: 1fr;
                  gap: 28px;
                }
                .srv-row.reversed .srv-card-col {
                  order: 2;
                }
                .srv-row.reversed .srv-info-col {
                  order: 1;
                }
                .srv-card-col {
                  order: 2;
                }
                .srv-info-col {
                  order: 1;
                }
              }
              @media (max-width: 640px) {
                .srv-page {
                  padding-top: 108px;
                  padding-bottom: 56px;
                }
                .srv-container {
                  padding: 0 16px;
                }
                .srv-hero {
                  margin-bottom: 48px;
                }
                .srv-invest-body {
                  padding: 24px 18px 26px;
                }
                .srv-book-btn {
                  width: 100%;
                }
              }
            `,
          }}
        />

        <div className="srv-container">
          <div className="srv-hero">
            <span className="badge">WHITE-LABEL SERVICES</span>
            <h1>
              Engineering Built to{" "}
              <span className="serif">Scale Your Agency.</span>
            </h1>
            <p className="subtext">
              Fixed partner pricing, 24-48 hour scoping, and 100% white-label delivery across web platforms, AI agents, and custom software.
            </p>
          </div>

          <div className="srv-list">
            {SERVICES.map((service, idx) => {
              const isReversed = idx % 2 === 1;
              return (
                <article
                  key={service.number}
                  className={`srv-row ${isReversed ? "reversed" : ""}`}
                >
                  <div className="srv-card-col">
                    <div className="srv-invest-card">
                      <div className="srv-invest-img-wrap">
                        {service.images ? (
                          <>
                            <img
                              src={service.images[slideIdx % service.images.length]}
                              alt={`${service.title} - Slide ${slideIdx + 1}`}
                              className="srv-invest-img"
                            />
                            <button
                              type="button"
                              className="srv-slider-btn prev"
                              aria-label="Previous image"
                              onClick={() =>
                                setSlideIdx(
                                  (prev) =>
                                    (prev - 1 + service.images.length) %
                                    service.images.length
                                )
                              }
                            >
                              ‹
                            </button>
                            <button
                              type="button"
                              className="srv-slider-btn next"
                              aria-label="Next image"
                              onClick={() =>
                                setSlideIdx(
                                  (prev) => (prev + 1) % service.images.length
                                )
                              }
                            >
                              ›
                            </button>
                            <div className="srv-slider-dots">
                              {service.images.map((_, i) => (
                                <button
                                  key={i}
                                  type="button"
                                  className={`srv-slider-dot ${
                                    slideIdx === i ? "active" : ""
                                  }`}
                                  onClick={() => setSlideIdx(i)}
                                >
                                  #{i + 1}
                                </button>
                              ))}
                            </div>
                          </>
                        ) : (
                          <img
                            src={service.image}
                            alt={service.title}
                            className="srv-invest-img"
                            loading="lazy"
                          />
                        )}
                      </div>
                      <div className="srv-invest-body">
                        <span className="srv-invest-meta">
                          <span className="srv-invest-meta-dot" aria-hidden="true" />
                          Service {service.number}
                        </span>
                        <h3 className="srv-invest-title">Project Investment</h3>
                        <p className="srv-invest-copy">
                          {service.investmentCopy}
                        </p>
                        <Link href="/book" className="srv-book-btn">
                          Book a call
                        </Link>
                      </div>
                    </div>
                  </div>

                  <div className="srv-info-col">
                    <div className="srv-title-wrap">
                      <h2 className="srv-title">{service.title}</h2>
                    </div>
                    <p className="srv-desc">{service.description}</p>
                    <h3 className="srv-included-heading">
                      What&apos;s included?
                    </h3>
                    <ul className="srv-included-list">
                      {service.included.map((item, i) => (
                        <li key={i}>{item}</li>
                      ))}
                    </ul>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </main>
      <Footer />
      <ChatWidget />
    </>
  );
}
