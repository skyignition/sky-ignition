import Link from "next/link";

const faqs = [
  {
    question: "Will my clients ever know you built the project?",
    answer:
      "Never. We sign a strict NDA, strip our name from all code and files, and never contact your clients unless you specifically invite us onto a call. To your client, we are simply your in-house team.",
    open: true,
  },
  {
    question:
      "What profit margins can our agency make by white-labeling your builds and retainers?",
    answer:
      "Partner agencies typically achieve 50% to 70% gross margins on web platforms, AI agents, and monthly upkeep plans without carrying full-time developer payroll. You pay our flat wholesale partner rates and package the deliverables under your agency's brand at whatever markup fits your market.",
    open: false,
  },
  {
    question: "Can we start with just one small project to test you out?",
    answer:
      "Yes. Most of our agency partners start with a single landing page, an AI booking bot, or a site audit. Once you see how smoothly we deliver, you can scale up to bigger builds or ongoing monthly work.",
    open: false,
  },
  {
    question: "How fast do you scope quotes and start development?",
    answer:
      "We deliver white-labeled technical scopes, timelines, and fixed partner quotes within 24 to 48 hours of receiving your brief so you can pitch your client fast. Once approved, our engineers plug directly into your workflow and start sprint execution within 48 to 72 hours.",
    open: false,
  },
  {
    question: "Who owns the website and code when it's done?",
    answer:
      "You do (or your client, depending on your agreement). Once final payment is made, we transfer 100% of the code, accounts, and documentation straight to you with zero strings attached.",
    open: false,
  },
];

export default function FAQ() {
  return (
    <section id="faq">
      <div className="container">
        <div className="section-header">
          <span className="badge">FAQ</span>
          <h2>
            Frequently asked <span className="serif">questions.</span>
          </h2>
        </div>

        <div className="faq-list">
          {faqs.map((faq, idx) => (
            <details className="faq-item" open={faq.open} key={idx}>
              <summary>{faq.question}</summary>
              <p>{faq.answer}</p>
            </details>
          ))}
        </div>

        <div style={{ display: "flex", justifyContent: "center", marginTop: "28px" }}>
          <Link
            href="/faq"
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "8px",
              padding: "11px 22px",
              borderRadius: "7px",
              background: "rgba(255, 255, 255, 0.04)",
              border: "1px solid rgba(255, 255, 255, 0.14)",
              color: "#ffffff",
              fontSize: "14px",
              fontWeight: 600,
              textDecoration: "none",
              transition: "all 0.2s ease",
            }}
          >
            <span>View all 14 FAQs</span>
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round">
              <line x1="5" y1="12" x2="19" y2="12" />
              <polyline points="12 5 19 12 12 19" />
            </svg>
          </Link>
        </div>
      </div>
    </section>
  );
}
