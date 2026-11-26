import Link from "next/link";
import { SvgSprites, Navbar, Footer, ChatWidget } from "@/components";

export const metadata = {
  title: "FAQ | Sky Ignition Labs - White-Label Engineering & AI Partner",
  description:
    "Answers to the 14 most common questions about white-label engineering, NDAs, profit margins, turnaround times, tech stack, and monthly retainers at Sky Ignition Labs.",
};

const ALL_FAQS = [
  {
    q: "Will my clients ever know you built the project?",
    a: "Never. We sign a strict NDA, strip our name from all code and files, and never contact your clients unless you specifically invite us onto a call. To your client, we are simply your in-house team.",
  },
  {
    q: "How do we get started on a project?",
    a: "Just send us your client's brief, Figma designs, or project idea. We'll send back a clear timeline and a fixed partner quote within 24-48 hours so you can add your markup and pitch your client.",
  },
  {
    q: "Can we start with just one small project to test you out?",
    a: "Yes. Most of our agency partners start with a single landing page, an AI booking bot, or a site audit. Once you see how smoothly we deliver, you can scale up to bigger builds or ongoing monthly work.",
  },
  {
    q: "What profit margins can our agency make by white-labeling your builds and retainers?",
    a: "Partner agencies typically achieve 50% to 70% gross margins on web platforms, AI agents, and monthly upkeep plans without carrying full-time developer payroll. You pay our flat wholesale partner rates and package the deliverables under your agency's brand at whatever markup fits your market.",
  },
  {
    q: "How fast do you scope quotes and start development?",
    a: "We deliver white-labeled technical scopes, timelines, and fixed partner quotes within 24 to 48 hours of receiving your brief so you can pitch your client fast. Once approved, our engineers plug directly into your workflow and start sprint execution within 48 to 72 hours.",
  },
  {
    q: "How do we communicate during a build?",
    a: "Wherever you already work. We can hop right into your agency's Slack, Discord, Microsoft Teams, or ClickUp so you get daily updates without juggling extra tools.",
  },
  {
    q: "What if my client asks for changes mid-project?",
    a: "No problem at all. Minor tweaks are covered in our review rounds, and if they ask for big new features, we'll quote the extra cost to you first so you always stay in control of your profit margin.",
  },
  {
    q: "What tech stack do you use for web platforms and AI automation?",
    a: "We build scalable, high-speed platforms using React, Next.js, TypeScript, Tailwind CSS, Node.js, Express, PostgreSQL, and MongoDB, deployed on Vercel, Firebase, and Netlify. For automation, we engineer custom AI voice and chat booking agents, GoHighLevel (GHL) workflows, and CRM API integrations.",
  },
  {
    q: "Can you audit, fix, and maintain a \"vibe-coded\" app or site built by another vendor?",
    a: "Yes. We specialize in security hardening, speed optimization, and refactoring for fragile AI-generated (\"vibe-coded\") MVPs and legacy websites. We start with a full technical audit to patch exposed API keys, fix broken auth or database rules, and stabilize the codebase for production or ongoing monthly upkeep.",
  },
  {
    q: "Who owns the website and code when it's done?",
    a: "You do (or your client, depending on your agreement). Once final payment is made, we transfer 100% of the code, accounts, and documentation straight to you with zero strings attached.",
  },
  {
    q: "Do you offer ongoing support after the site or AI agent goes live?",
    a: "Yes. Every launch includes a post-launch bug-fix window, and we offer flexible monthly maintenance retainers if you want us to handle updates, security checks, and tweaks for your clients.",
  },
  {
    q: "What is included in a monthly maintenance retainer?",
    a: "Our monthly retainers cover proactive 24/7 uptime monitoring, security patches, dependency updates, bug fixes, minor UI or content tweaks, and a white-labeled monthly health report you can rebrand and send directly to your client. It turns invisible upkeep into visible monthly recurring revenue (MRR).",
  },
  {
    q: "How fast do you respond if a client's live website or AI agent goes down?",
    a: "Critical bugs and live outages receive priority response within 2 to 4 business hours during active coverage windows. Automated monitoring alerts our engineering team the moment an issue or form failure occurs, often allowing us to resolve problems before your client notices.",
  },
  {
    q: "What if our client needs a major new feature, and are we locked into long-term contracts?",
    a: "Routine updates are covered inside your monthly retainer, while major new pages, features, or AI workflows are quoted separately in advance so you always control your margin. All maintenance retainers run month-to-month with a simple 30-day notice and no long-term lock-ins.",
  },
];

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: ALL_FAQS.map((item) => ({
    "@type": "Question",
    name: item.q,
    acceptedAnswer: {
      "@type": "Answer",
      text: item.a,
    },
  })),
};

export default function FAQPage() {
  return (
    <>
      <SvgSprites />
      <Navbar />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <main
        style={{
          background: "#000000",
          minHeight: "100vh",
          paddingTop: "130px",
          paddingBottom: "84px",
        }}
      >
        <div className="container" style={{ maxWidth: "880px" }}>
          <div className="section-header" style={{ marginBottom: "40px" }}>
            <span className="badge">PARTNER FAQ</span>
            <h1>
              Everything You Need to{" "}
              <span className="serif">Know.</span>
            </h1>
            <p className="subtext">
              Transparent answers on NDAs, wholesale margins, turnaround times, tech stack, and ongoing retainers.
            </p>
          </div>

          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: "14px",
            }}
          >
            {ALL_FAQS.map((item, idx) => (
              <article
                key={idx}
                style={{
                  background: "#0b0c10",
                  border: "1px solid rgba(255, 255, 255, 0.08)",
                  borderRadius: "14px",
                  padding: "22px 24px",
                }}
              >
                <h2
                  style={{
                    fontSize: "17.5px",
                    fontWeight: 600,
                    letterSpacing: "-0.02em",
                    lineHeight: 1.35,
                    color: "#ffffff",
                    margin: "0 0 10px 0",
                    display: "flex",
                    alignItems: "baseline",
                    gap: "10px",
                  }}
                >
                  <span
                    style={{
                      fontFamily: "ui-monospace, SFMono-Regular, Menlo, monospace",
                      fontSize: "12.5px",
                      color: "#ff4533",
                      flexShrink: 0,
                    }}
                  >
                    {String(idx + 1).padStart(2, "0")}.
                  </span>
                  <span>{item.q}</span>
                </h2>
                <p
                  style={{
                    fontSize: "14.5px",
                    lineHeight: 1.65,
                    color: "rgba(255, 255, 255, 0.68)",
                    margin: 0,
                  }}
                >
                  {item.a}
                </p>
              </article>
            ))}
          </div>

          <div
            style={{
              marginTop: "42px",
              padding: "28px 24px",
              borderRadius: "16px",
              background: "rgba(255, 255, 255, 0.025)",
              border: "1px solid rgba(255, 255, 255, 0.09)",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              flexWrap: "wrap",
              gap: "16px",
            }}
          >
            <div>
              <h3 style={{ fontSize: "18px", fontWeight: 600, color: "#fff", margin: "0 0 4px 0" }}>
                Ready to test us on a real client project?
              </h3>
              <p style={{ fontSize: "14px", color: "rgba(255,255,255,0.6)", margin: 0 }}>
                Send your brief and get a fixed white-label quote within 24 to 48 hours.
              </p>
            </div>
            <Link
              href="/#contact"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "8px",
                padding: "11px 20px",
                borderRadius: "7px",
                background: "#ff4533",
                color: "#ffffff",
                fontSize: "14px",
                fontWeight: 600,
                textDecoration: "none",
              }}
            >
              <span>Book a Partner Call</span>
              <span>→</span>
            </Link>
          </div>
        </div>
      </main>
      <Footer />
      <ChatWidget />
    </>
  );
}
