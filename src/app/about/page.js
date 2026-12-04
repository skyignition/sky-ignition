import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export const metadata = {
  title:
    "About Sky Ignition Labs | Faizan Khan & Talha Shaikh | White-Label Engineering Partner",
  description:
    "Meet Faizan Khan and Talha Shaikh, co-founders of Sky Ignition Labs. We are a dedicated white-label web development, AI automation, and codebase security partner for agencies worldwide.",
  alternates: {
    canonical: "https://skyignitionlabs.com/about",
  },
  openGraph: {
    title:
      "About Sky Ignition Labs | Faizan Khan & Talha Shaikh | White-Label Engineering Partner",
    description:
      "Meet Faizan Khan and Talha Shaikh, co-founders of Sky Ignition Labs. We are a dedicated white-label web development, AI automation, and codebase security partner for agencies worldwide.",
    url: "https://skyignitionlabs.com/about",
    siteName: "Sky Ignition Labs",
    type: "website",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": "https://skyignitionlabs.com/#organization",
      name: "Sky Ignition Labs",
      url: "https://skyignitionlabs.com",
      description:
        "B2B white-label engineering studio for agencies worldwide.",
      founder: [
        { "@id": "https://skyignitionlabs.com/about#faizan-khan" },
        { "@id": "https://skyignitionlabs.com/about#talha-shaikh" },
      ],
    },
    {
      "@type": "Person",
      "@id": "https://skyignitionlabs.com/about#faizan-khan",
      name: "Faizan Khan",
      jobTitle: "Co-Founder, Growth & Partnerships",
      worksFor: { "@id": "https://skyignitionlabs.com/#organization" },
      sameAs: ["https://www.linkedin.com/in/withfaizan/"],
    },
    {
      "@type": "Person",
      "@id": "https://skyignitionlabs.com/about#talha-shaikh",
      name: "Talha Shaikh",
      jobTitle: "Co-Founder, Head Developer & Full-Stack Engineer",
      worksFor: { "@id": "https://skyignitionlabs.com/#organization" },
      sameAs: ["https://www.linkedin.com/in/talha-web-dev/"],
    },
  ],
};

const DELIVERABLES = [
  {
    title: "Custom Web Platforms & UI/UX",
    desc: "Fast, SEO-ready websites and web apps built on Next.js, React, and Tailwind CSS.",
  },
  {
    title: "AI Agents, Voice Systems & CRM Automation",
    desc: "24/7 AI booking assistants and automated lead-capture workflows that integrate directly into client CRMs.",
  },
  {
    title: "Vibe-Code Cleanup & Codebase Refactoring",
    desc: "Turning messy, insecure AI-generated MVPs into clean, maintainable production software.",
  },
  {
    title: "Codebase Security Audits & Deployment",
    desc: "Rigorous pre-launch security hardening, QA testing, and zero-downtime deployment.",
  },
  {
    title: "Legacy-to-Modern Migrations",
    desc: "Moving slow, outdated client sites onto modern, high-speed frameworks without losing search rankings.",
  },
];

const TRUST_PILLARS = [
  {
    title: "100% White-Label & Confidential",
    desc: "We operate strictly under NDA and your agency’s branding, never competing for your clients.",
  },
  {
    title: "Security-First Engineering",
    desc: "Every build passes a strict security and QA protocol before it ever reaches your client.",
  },
  {
    title: "Built for Agency Margins",
    desc: "Transparent, predictable partner execution designed to make your technical retainers profitable from day one.",
  },
];

export default function AboutPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <Navbar />

      <main className="about-page">
        <style
          dangerouslySetInnerHTML={{
            __html: `
              .about-page {
                background: #000000;
                color: #ffffff;
                font-family: var(--font-main), 'Satoshi', sans-serif;
                min-height: 100vh;
                padding-top: 140px;
                padding-bottom: 120px;
                position: relative;
                overflow: hidden;
              }
              .about-container {
                max-width: 1080px;
                margin: 0 auto;
                padding: 0 28px;
                position: relative;
                z-index: 2;
              }
              .about-hero {
                text-align: center;
                max-width: 860px;
                margin: 0 auto 72px;
              }
              .about-h1 {
                font-size: clamp(34px, 4.6vw, 56px);
                font-weight: 600;
                letter-spacing: -0.035em;
                line-height: 1.12;
                color: #ffffff;
                margin: 0 0 24px 0;
              }
              .about-h1 .serif-italic {
                font-family: var(--font-serif), 'Instrument Serif', serif;
                font-style: italic;
                font-weight: 400;
              }
              .about-lead {
                font-size: 18px;
                line-height: 1.72;
                color: rgba(255, 255, 255, 0.84);
                margin: 0 auto;
                max-width: 740px;
              }
              .about-divider {
                width: 100%;
                height: 1px;
                background: rgba(255, 255, 255, 0.1);
                margin: 56px 0;
              }
              .about-h2 {
                font-size: clamp(26px, 3.2vw, 36px);
                font-weight: 600;
                letter-spacing: -0.025em;
                line-height: 1.2;
                color: #ffffff;
                margin: 0 0 18px 0;
                text-align: left;
              }
              .about-story-p {
                font-size: 16.5px;
                line-height: 1.74;
                color: rgba(255, 255, 255, 0.84);
                margin: 0 0 16px 0;
                max-width: 820px;
              }
              .about-story-p:last-child {
                margin-bottom: 0;
              }

              /* Founders Grid */
              .about-founders-grid {
                display: grid;
                grid-template-columns: repeat(2, 1fr);
                gap: 24px;
                margin-top: 28px;
              }
              .about-founder-card {
                background: #0b0b0d;
                border: 1px solid rgba(255, 255, 255, 0.1);
                border-radius: 16px;
                padding: 28px;
                display: flex;
                flex-direction: column;
                gap: 14px;
              }
              .about-founder-name {
                font-size: 21px;
                font-weight: 600;
                color: #ffffff;
                margin: 0 0 4px 0;
                letter-spacing: -0.02em;
              }
              .about-founder-role {
                font-size: 13.5px;
                color: #ff4533;
                font-weight: 500;
                margin: 0;
              }
              .about-founder-bio {
                font-size: 15px;
                line-height: 1.68;
                color: rgba(255, 255, 255, 0.82);
                margin: 0;
              }
              .about-founder-link {
                display: inline-flex;
                align-items: center;
                gap: 6px;
                font-size: 14px;
                font-weight: 600;
                color: #ffffff;
                text-decoration: none;
                margin-top: auto;
                padding-top: 6px;
                transition: color 0.15s ease;
              }
              .about-founder-link:hover {
                color: #ff4533;
              }

              /* Deliverables Grid */
              .about-deliver-grid {
                display: grid;
                grid-template-columns: repeat(2, 1fr);
                gap: 18px;
                margin-top: 28px;
              }
              .about-deliver-card {
                background: #0b0b0d;
                border: 1px solid rgba(255, 255, 255, 0.09);
                border-radius: 14px;
                padding: 24px;
              }
              .about-deliver-card h3 {
                font-size: 17.5px;
                font-weight: 600;
                color: #ffffff;
                margin: 0 0 8px 0;
                letter-spacing: -0.015em;
              }
              .about-deliver-card p {
                font-size: 15px;
                line-height: 1.65;
                color: rgba(255, 255, 255, 0.8);
                margin: 0;
              }

              /* Trust Row */
              .about-trust-grid {
                display: grid;
                grid-template-columns: repeat(3, 1fr);
                gap: 18px;
                margin-top: 28px;
              }
              .about-trust-card {
                background: #0b0b0d;
                border: 1px solid rgba(255, 255, 255, 0.09);
                border-radius: 14px;
                padding: 24px;
              }
              .about-trust-card h3 {
                font-size: 17px;
                font-weight: 600;
                color: #ffffff;
                margin: 0 0 8px 0;
              }
              .about-trust-card p {
                font-size: 14.5px;
                line-height: 1.65;
                color: rgba(255, 255, 255, 0.8);
                margin: 0;
              }

              /* Final CTA */
              .editorial-cta-box {
                margin-top: 72px;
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
              .editorial-cta-box p {
                font-size: 16.5px;
                line-height: 1.68;
                color: rgba(255, 255, 255, 0.84);
                max-width: 620px;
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

              @media (max-width: 820px) {
                .about-founders-grid,
                .about-deliver-grid,
                .about-trust-grid {
                  grid-template-columns: 1fr;
                }
              }
              @media (max-width: 640px) {
                .about-page {
                  padding-top: 108px;
                  padding-bottom: 72px;
                }
                .about-container {
                  padding: 0 18px;
                }
                .sec-hero-orb {
                  top: -210px !important;
                  width: 420px !important;
                  height: 420px !important;
                  opacity: 0.5 !important;
                  transform: translateX(-50%) scale(0.88) !important;
                  display: block !important;
                }
                .editorial-cta-box {
                  padding: 36px 20px;
                }
                .editorial-cta-btn,
                .editorial-cta-btn-sec {
                  width: 100%;
                }
              }
            `,
          }}
        />

        {/* Hero-Style Spinning Orb Behind Top Header */}
        <div
          className="glow-box sec-hero-orb"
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

        <div className="about-container">
          {/* Section 1: Hero */}
          <section className="about-hero">
            <h1 className="about-h1">
              About Sky Ignition Labs: The White-Label Engineering Partner{" "}
              <span className="serif-italic">Behind High-Growth Agencies</span>
            </h1>
            <p className="about-lead">
              Sky Ignition Labs is a B2B white-label engineering studio built for agencies worldwide. We build fast web platforms, 24/7 AI booking systems, and secure custom software, delivered directly under your brand so you can grow your agency without hiring an in-house dev team.
            </p>
          </section>

          <div className="about-divider" />

          {/* Section 2: Why We Started Sky Ignition Labs */}
          <section>
            <h2 className="about-h2">Why We Started Sky Ignition Labs</h2>
            <p className="about-story-p">
              Great agencies lose clients for one avoidable reason: technical bottlenecks. Whether it is unreliable freelancers, missed launch deadlines, or fragile AI-generated (&quot;vibe-coded&quot;) prototypes that break in production, poor engineering puts your agency&apos;s reputation on the line.
            </p>
            <p className="about-story-p">
              We built Sky Ignition Labs to be the behind-the-scenes technical backbone agencies can actually rely on. You own the client relationship and the strategy; we handle the architecture, security hardening, and full-stack execution.
            </p>
          </section>

          <div className="about-divider" />

          {/* Section 3: Meet the Co-Founders */}
          <section>
            <h2 className="about-h2">Meet the Co-Founders</h2>
            <div className="about-founders-grid">
              <article className="about-founder-card">
                <div>
                  <h3 className="about-founder-name">Faizan Khan</h3>
                  <p className="about-founder-role">
                    Co-Founder, Growth &amp; Partnerships
                  </p>
                </div>
                <p className="about-founder-bio">
                  Faizan leads agency partnerships, client operations, and project management at Sky Ignition Labs. Focused on predictable delivery and clear communication, he ensures every white-label build stays on scope, on schedule, and aligned with your agency&apos;s margins and client goals.
                </p>
                <a
                  href="https://www.linkedin.com/in/withfaizan/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="about-founder-link"
                >
                  <span>Connect with Faizan on LinkedIn</span>
                  <span>→</span>
                </a>
              </article>

              <article className="about-founder-card">
                <div>
                  <h3 className="about-founder-name">Talha Shaikh</h3>
                  <p className="about-founder-role">
                    Co-Founder, Head Developer &amp; Full-Stack Engineer
                  </p>
                </div>
                <p className="about-founder-bio">
                  Talha leads technical architecture, codebase security, and full-stack engineering. Specializing in modern web stacks (Next.js, React, TypeScript, Node.js, PostgreSQL, and Supabase) alongside AI agent workflows, he ensures every platform we ship is fast, maintainable, and production-ready.
                </p>
                <a
                  href="https://www.linkedin.com/in/talha-web-dev/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="about-founder-link"
                >
                  <span>Connect with Talha on LinkedIn</span>
                  <span>→</span>
                </a>
              </article>
            </div>
          </section>

          <div className="about-divider" />

          {/* Section 4: What We Deliver Under Your Brand */}
          <section>
            <h2 className="about-h2">What We Deliver Under Your Brand</h2>
            <div className="about-deliver-grid">
              {DELIVERABLES.map((item) => (
                <article key={item.title} className="about-deliver-card">
                  <h3>{item.title}</h3>
                  <p>{item.desc}</p>
                </article>
              ))}
            </div>
          </section>

          <div className="about-divider" />

          {/* Section 5: How We Partner With Agencies */}
          <section>
            <h2 className="about-h2">How We Partner With Agencies</h2>
            <div className="about-trust-grid">
              {TRUST_PILLARS.map((item) => (
                <article key={item.title} className="about-trust-card">
                  <h3>{item.title}</h3>
                  <p>{item.desc}</p>
                </article>
              ))}
            </div>
          </section>

          {/* Section 6: Final CTA */}
          <section className="editorial-cta-box">
            <div className="editorial-cta-inner">
              <h2>Looking for a Reliable Technical Partner?</h2>
              <p>
                Start with zero risk. Send us a client site, an AI prototype, or a legacy codebase, and we will run a free security and technical audit so you can see our engineering standards firsthand.
              </p>
              <div className="editorial-cta-actions">
                <Link href="/book" className="editorial-cta-btn">
                  <span>Book a Free Technical Audit</span>
                  <span>→</span>
                </Link>
                <Link href="/#contact" className="editorial-cta-btn-sec">
                  <span>Partner With Us</span>
                  <span>→</span>
                </Link>
              </div>
            </div>
            <div className="glow-box">
              <div className="glow-layer glow-1"></div>
            </div>
          </section>
        </div>
      </main>

      <Footer />
    </>
  );
}
