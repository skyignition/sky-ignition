const faqs = [
  {
    question: "How quickly can we expect to see results?",
    answer: "Most clients see measurable improvements in ROAS and acquisition cost within the first 14 to 30 days of launching our initial testing phase.",
    open: true,
  },
  {
    question: "What platforms do you advertise on?",
    answer: "We specialize in Meta (Facebook & Instagram), Google Ads, TikTok, and YouTube, focusing wherever your highest-intent customers spend their time.",
    open: false,
  },
  {
    question: "Do you handle ad creatives as well?",
    answer: "Yes! Creative is the biggest lever in modern paid advertising. We script, design, and edit high-converting static and video ads in-house.",
    open: false,
  },
  {
    question: "Is there a minimum ad spend requirement?",
    answer: "We typically partner with brands spending at least $10,000/month on paid ads or those with the capital ready to scale to that level immediately.",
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
      </div>
    </section>
  );
}
