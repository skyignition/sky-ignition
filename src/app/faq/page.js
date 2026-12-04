import Link from "next/link";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import {
  JsonLd,
  buildPageMetadata,
  buildBreadcrumbList,
  buildFaqNode,
} from "@/lib/schema";

export const metadata = buildPageMetadata({
  title: "White-Label Engineering FAQ",
  description:
    "Answers on NDA white-label fulfillment, 50-70% agency margins, 24-hour quotes, Next.js and AI stacks, 100% code ownership, and post-launch maintenance SLAs.",
  path: "/faq",
});

const ALL_FAQS = [
  {
    q: "Will my clients ever know you built the project?",
    a: "Never. We sign a strict NDA, strip our name from all code and files, and never contact your clients unless you invite us onto a call. To your client, we are simply your in-house team.",
  },
  {
    q: "How do we get started on a project?",
    a: "Send over your client's brief, Figma designs, or rough project notes. We review the requirements, send back a clear scope and flat partner quote, and kick off as soon as you give the green light.",
  },
  {
    q: "Can we start with one small project to test you out?",
    a: "Yes. Most agencies start with a single landing page, an AI booking agent, or a site audit. Once you like how we work, you can hand off bigger builds or monthly retainers.",
  },
  {
    q: "What kind of margins can our agency make?",
    a: "Most partners clear 50% to 70% margins on websites, AI agents, and monthly retainers without adding developer payroll. You pay our flat partner rate and set your own client pricing.",
  },
  {
    q: "How fast do you quote and start a project?",
    a: "You'll get a white-label scope, timeline, and fixed quote within 24 hours of sending your brief. Once you approve it, we start building within 48 to 72 hours.",
  },
  {
    q: "How do we communicate during a build?",
    a: "Wherever your team already works. We jump into your Slack, Discord, Microsoft Teams, or ClickUp and share regular updates so you never have to juggle extra tools.",
  },
  {
    q: "What if my client asks for changes mid-project?",
    a: "Minor tweaks are covered in our review rounds. If your client requests major new features, we quote the extra cost to you first so you always protect your profit margin.",
  },
  {
    q: "What tech stack do you use for websites and AI automation?",
    a: "For web builds, we use React, Next.js, TypeScript, Tailwind CSS, Node.js, Express, PostgreSQL, and MongoDB, deployed on Vercel, Firebase, or Netlify. For automation, we build custom AI voice and chat booking agents, GoHighLevel (GHL) workflows, and direct CRM API integrations.",
  },
  {
    q: "Can you audit, fix, and maintain a \"vibe-coded\" app or existing site?",
    a: "Yes. We regularly clean up fragile AI-generated apps and outdated sites built by other vendors. We start with a full audit to patch exposed API keys, fix broken auth or database rules, and stabilize the code for real traffic.",
  },
  {
    q: "Who owns the website and code when it's done?",
    a: "You do (or your client, depending on your agreement). Once final payment is made, we transfer 100% of the code, accounts, and documentation straight to you with zero strings attached.",
  },
  {
    q: "Do you offer ongoing support after launch?",
    a: "Yes. Every project includes a post-launch bug-fix window. After that, you can add a monthly maintenance retainer if you want us handling updates, security checks, and tweaks for your clients.",
  },
  {
    q: "What is included in a monthly maintenance retainer?",
    a: "Retainers include 24/7 uptime monitoring, security patches, dependency updates, bug fixes, minor UI or content edits, and a white-label monthly health report you can send straight to your client under your brand.",
  },
  {
    q: "How fast do you respond if a client's live site or AI agent goes down?",
    a: "Live outages and critical bugs get priority response within 2 to 4 business hours. Automated monitoring alerts our team the moment a site or form fails, so we can often fix it before your client notices.",
  },
  {
    q: "Are we locked into long-term contracts, and what about major new features?",
    a: "No lock-ins: all maintenance retainers run month-to-month with a 30-day cancellation notice. Routine updates are covered in your retainer, while major new pages, features, or AI workflows are quoted in advance so you always control your margin.",
  },
];

const faqJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    buildFaqNode(ALL_FAQS.map((item) => ({ question: item.q, answer: item.a }))),
    buildBreadcrumbList([
      { name: "Home", path: "/" },
      { name: "FAQ", path: "/faq" },
    ]),
  ],
};

export default function FAQPage() {
  return (
    <>
      <Navbar />
      <JsonLd data={faqJsonLd} />
      <main
        id="main-content"
        style={{
          background: "#000000",
          minHeight: "100vh",
          paddingTop: "130px",
          paddingBottom: "84px",
        }}
      >
        <div className="container" style={{ maxWidth: "880px" }}>
          <div className="section-header" style={{ marginBottom: "40px" }}>
            <h1>
              White-Label{" "}
              <span className="serif">Partner FAQs.</span>
            </h1>
            <p className="subtext">
              Clear answers on NDAs, agency margins, timelines, tech stack, and monthly retainers.
            </p>
          </div>

          <div
            style={{
              display: "flex",
              flexDirection: "column",
            }}
          >
            {ALL_FAQS.map((item, idx) => (
              <article
                key={item.q}
                style={{
                  display: "grid",
                  gridTemplateColumns: "48px 1fr",
                  gap: "12px",
                  padding: "28px 0",
                  borderBottom: "1px solid rgba(255, 255, 255, 0.1)",
                }}
              >
                <span
                  aria-hidden="true"
                  style={{
                    fontFamily: "ui-monospace, SFMono-Regular, Menlo, monospace",
                    fontSize: "13px",
                    color: "#ff4533",
                    paddingTop: "4px",
                  }}
                >
                  {String(idx + 1).padStart(2, "0")}.
                </span>
                <div>
                  <h2
                    style={{
                      fontSize: "19px",
                      fontWeight: 600,
                      letterSpacing: "-0.02em",
                      lineHeight: 1.35,
                      color: "#ffffff",
                      margin: "0 0 10px 0",
                    }}
                  >
                    {item.q}
                  </h2>
                  <p
                    style={{
                      fontSize: "15px",
                      lineHeight: 1.65,
                      color: "rgba(255, 255, 255, 0.65)",
                      margin: 0,
                    }}
                  >
                    {item.a}
                  </p>
                </div>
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
              <h2 style={{ fontSize: "18px", fontWeight: 600, color: "#fff", margin: "0 0 4px 0" }}>
                Ready to test us on a real client project?
              </h2>
              <p style={{ fontSize: "14px", color: "rgba(255,255,255,0.68)", margin: 0 }}>
                Send your brief and get a fixed white-label quote within 24 hours.
              </p>
            </div>
            <Link
              href="/book"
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
              <span>Book a Call</span>
              <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
