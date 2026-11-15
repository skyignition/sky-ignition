export default function FeaturedProjects() {
  const projects = [
    {
      title: "AI Automation Infrastructure",
      subtitle: "Enterprise Workflow Engine",
      description:
        "Full-cycle automated orchestration connecting n8n, custom LLM agents, and CRM sync pipelines with sub-second execution.",
      tag: "Autonomous Systems",
      stat: "99.98% Uptime",
      gradient:
        "radial-gradient(circle at 0% 0%, rgba(20, 115, 230, 0.42) 0%, rgba(13, 13, 13, 0) 55%), #0d0d0d",
      borderColor: "rgba(20, 115, 230, 0.25)",
      spanFull: false,
    },
    {
      title: "Omnichannel Acquisition Engine",
      subtitle: "High-ROAS Ad Delivery",
      description:
        "Calibrated Meta, Google, and TikTok ad deployment algorithms scaling direct-to-consumer and B2B SaaS revenue profitably.",
      tag: "Paid Advertising",
      stat: "4.8x Avg ROAS",
      gradient:
        "radial-gradient(circle at 100% 0%, rgba(255, 90, 40, 0.38) 0%, rgba(13, 13, 13, 0) 55%), #0d0d0d",
      borderColor: "rgba(255, 90, 40, 0.25)",
      spanFull: false,
    },
    {
      title: "Hyper-Speed Web Platforms",
      subtitle: "Next.js 16 + Edge Infrastructure",
      description:
        "Bespoke headless digital experiences crafted with sub-50ms TTFB, fluid motion design, high conversion rates, and global CDN delivery.",
      tag: "Next-Gen Engineering",
      stat: "<400ms LCP Score",
      gradient:
        "radial-gradient(circle at 0% 100%, rgba(255, 75, 45, 0.35) 0%, rgba(13, 13, 13, 0) 45%), radial-gradient(circle at 100% 0%, rgba(0, 130, 255, 0.4) 0%, rgba(13, 13, 13, 0) 50%), #0d0d0d",
      borderColor: "rgba(255, 255, 255, 0.12)",
      spanFull: true,
    },
  ];

  return (
    <section id="projects" className="projects-section">
      <div className="container">
        <div className="section-header">
          <span className="badge">Featured Capabilities</span>
          <h2>
            Engineered for <span className="serif">exponential growth.</span>
          </h2>
          <p className="subtext">
            Explore the core architectural pillars powering our clients&apos; record-breaking acquisition and infrastructure.
          </p>
        </div>

        <div className="projects-grid">
          {projects.map((proj, idx) => (
            <div
              key={idx}
              className={`project-card ${proj.spanFull ? "span-full" : ""}`}
              style={{
                background: proj.gradient,
                borderColor: proj.borderColor,
              }}
            >
              <div className="project-top-row">
                <span className="project-tag">{proj.tag}</span>
                <span className="project-stat">{proj.stat}</span>
              </div>

              <div className="project-content">
                <h3 className="project-title">{proj.title}</h3>
                <p className="project-desc">{proj.description}</p>
              </div>

              <div className="project-footer">
                <span className="project-action">
                  View case study
                  <svg width="16" height="16" viewBox="0 0 256 256" fill="currentColor">
                    <use href="#arrow-right" />
                  </svg>
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
