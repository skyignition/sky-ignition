import Link from "next/link";

const faqs = [
  {
    question: "Will my clients ever know you built the project?",
    answer:
      "Never. We sign a strict NDA, strip our name from all code and files, and never contact your clients unless you invite us onto a call. To your client, we are simply your in-house team.",
    open: true,
  },
  {
    question: "What kind of margins can our agency make?",
    answer:
      "Most partners clear 50% to 70% margins on websites, AI agents, and monthly retainers without adding developer payroll. You pay our flat partner rate and set your own client pricing.",
    open: false,
  },
  {
    question: "Can we start with one small project to test you out?",
    answer:
      "Yes. Most agencies start with a single landing page, an AI booking agent, or a site audit. Once you like how we work, you can hand off bigger builds or monthly retainers.",
    open: false,
  },
  {
    question: "How fast do you quote and start a project?",
    answer:
      "You'll get a white-label scope, timeline, and fixed quote within 24 hours of sending your brief. Once you approve it, we start building within 48 to 72 hours.",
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
      <style
        dangerouslySetInnerHTML={{
          __html: `
            @media (max-width: 640px) {
              #faq .faq-list {
                gap: 8px !important;
              }
              #faq .faq-item {
                padding: 0 !important;
                border-radius: 12px !important;
              }
              #faq .faq-item summary {
                font-size: 14px !important;
                line-height: 1.38 !important;
                padding: 13px 16px !important;
                gap: 12px !important;
              }
              #faq .faq-item p {
                font-size: 13px !important;
                line-height: 1.55 !important;
                padding: 0 16px 14px !important;
                margin-top: 0 !important;
              }
            }
          `,
        }}
      />
      <div className="container">
        <div className="section-header">
          <span className="badge">FAQs</span>
          <h2>
            Frequently asked <span className="serif">questions.</span>
          </h2>
        </div>

        <div className="faq-list">
          {faqs.map((faq) => (
            <details className="faq-item" open={faq.open} key={faq.question}>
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
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <line x1="5" y1="12" x2="19" y2="12" />
              <polyline points="12 5 19 12 12 19" />
            </svg>
          </Link>
        </div>
      </div>
    </section>
  );
}
