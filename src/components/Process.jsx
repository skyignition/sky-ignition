const steps = [
  {
    step: 1,
    title: "Audit & Strategy",
    description: "We deep-dive into your historical data, unit economics, and competitors to craft a high-converting roadmap.",
  },
  {
    step: 2,
    title: "Creative & Launch",
    description: "We produce scroll-stopping ad creatives and high-converting landing pages tailored to your ideal buyers.",
  },
  {
    step: 3,
    title: "Scale & Optimize",
    description: "We relentlessly test, cut wasted spend, and scale winning campaigns to maximize your net profit.",
  },
];

export default function Process() {
  return (
    <section id="process">
      <div className="container">
        <div className="section-header">
          <span className="badge">Process</span>
          <h2>
            How we <span className="serif">scale</span> your brand.
          </h2>
          <p className="subtext">
            Our proven 3-step framework designed to turn ad spend into predictable, scalable profit.
          </p>
        </div>

        <div className="process-grid">
          {steps.map((item) => (
            <div className="process-card" key={item.step}>
              <div className="process-icon">{item.step}</div>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
