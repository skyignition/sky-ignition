"use client";

const steps = [
  {
    step: "01",
    num: "1",
    title: "Drop the Brief",
    badge: "5-Min Setup",
    description:
      "Fill out our 5-minute onboarding form with your client’s branding, assets, and goals (or invite us into your Slack/ClickUp under your agency email).",
  },
  {
    step: "02",
    num: "2",
    title: "Staging Build (72 Hours)",
    badge: "Private Link",
    description:
      "Talha and our engineering team build the initial version on a private, unbranded staging link for you to review.",
  },
  {
    step: "03",
    num: "3",
    title: "Unlimited Tweaks & QA",
    badge: "Managed by Faizan",
    description:
      "Faizan manages the timeline and revisions directly with you. We test every form, webhook, and mobile breakpoint.",
  },
  {
    step: "04",
    num: "4",
    title: "Push Live & Profit",
    badge: "Client Launch",
    description:
      "We launch on your client's domain. You look like a rockstar, collect your $2,000–$4,000 client fee, and pay our flat wholesale invoice.",
  },
];

export default function Process() {
  return (
    <section id="process" className="workflow-section">
      <style
        dangerouslySetInnerHTML={{
          __html: `
            .workflow-section {
              padding: 72px 0 64px;
              background: #000000;
              font-family: var(--font-main), 'Satoshi', sans-serif;
              position: relative;
            }
            .workflow-timeline {
              position: relative;
              display: grid;
              grid-template-columns: repeat(4, 1fr);
              gap: 20px;
              max-width: 1240px;
              margin: 0 auto;
            }
            .workflow-track-line {
              position: absolute;
              top: 26px;
              left: 44px;
              right: 44px;
              height: 1px;
              background: linear-gradient(
                90deg,
                rgba(255, 69, 51, 0.55) 0%,
                rgba(255, 255, 255, 0.16) 50%,
                rgba(255, 69, 51, 0.55) 100%
              );
              z-index: 0;
              pointer-events: none;
            }
            .workflow-step-card {
              position: relative;
              z-index: 1;
              display: flex;
              flex-direction: column;
            }
            .workflow-node-row {
              display: flex;
              align-items: center;
              gap: 12px;
              margin-bottom: 18px;
            }
            .workflow-node {
              width: 52px;
              height: 52px;
              border-radius: 15px;
              background: radial-gradient(circle at 0% 0%, rgba(255, 69, 51, 0.22) 0%, rgba(16, 16, 20, 0.95) 70%);
              border: 1px solid rgba(255, 69, 51, 0.45);
              box-shadow: 0 8px 24px rgba(255, 69, 51, 0.18), 0 0 0 6px #000000;
              display: flex;
              align-items: center;
              justify-content: center;
              font-family: monospace;
              font-size: 16px;
              font-weight: 700;
              color: #ffffff;
              flex-shrink: 0;
            }
            .workflow-step-badge {
              font-family: monospace;
              font-size: 11px;
              font-weight: 600;
              letter-spacing: 0.06em;
              text-transform: uppercase;
              color: rgba(255, 255, 255, 0.65);
              background: #0c0c0e;
              border: 1px solid rgba(255, 255, 255, 0.1);
              padding: 4px 10px;
              border-radius: 999px;
              box-shadow: 0 0 0 4px #000000;
              white-space: nowrap;
            }
            .workflow-card-body {
              flex: 1;
              background: radial-gradient(320px 180px at 0% 0%, rgba(255, 69, 51, 0.1) 0%, rgba(14, 14, 18, 0.6) 65%, transparent 100%), #0c0c0e;
              border: 1px solid rgba(255, 255, 255, 0.08);
              border-radius: 20px;
              padding: 24px 22px;
              display: flex;
              flex-direction: column;
              gap: 10px;
              box-shadow: 0 14px 32px rgba(0, 0, 0, 0.45);
              transition: transform 0.25s ease, border-color 0.25s ease, box-shadow 0.25s ease;
            }
            .workflow-step-card:hover .workflow-card-body {
              transform: translateY(-4px);
              border-color: rgba(255, 255, 255, 0.18);
              box-shadow: 0 20px 44px rgba(0, 0, 0, 0.65);
            }
            .workflow-step-title {
              font-size: 18px;
              font-weight: 600;
              letter-spacing: -0.02em;
              color: #ffffff;
              line-height: 1.3;
              margin: 0;
            }
            .workflow-step-num-inline {
              color: #ff4533;
              margin-right: 6px;
            }
            .workflow-step-desc {
              font-size: 14px;
              line-height: 1.58;
              color: rgba(255, 255, 255, 0.65);
              margin: 0;
            }
            @media (max-width: 1060px) {
              .workflow-timeline {
                grid-template-columns: repeat(2, 1fr);
                gap: 24px 20px;
                max-width: 780px;
              }
              .workflow-track-line {
                display: none;
              }
            }
            @media (max-width: 640px) {
              .workflow-section {
                padding: 44px 0 36px;
              }
              .workflow-timeline {
                grid-template-columns: 1fr;
                gap: 18px;
              }
              .workflow-node-row {
                margin-bottom: 12px;
              }
              .workflow-node {
                width: 44px;
                height: 44px;
                border-radius: 12px;
                font-size: 14px;
              }
              .workflow-card-body {
                padding: 20px 18px;
                border-radius: 16px;
              }
              .workflow-step-title {
                font-size: 17px;
              }
              .workflow-step-desc {
                font-size: 13.5px;
              }
            }
          `,
        }}
      />

      <div className="container">
        <div className="section-header">
          <span className="badge">4-STEP WHITE-LABEL WORKFLOW</span>
          <h2>
            Zero Friction. From Client Brief to Live Launch in{" "}
            <span className="serif">4 Steps.</span>
          </h2>
        </div>

        <div className="workflow-timeline">
          <div className="workflow-track-line" aria-hidden="true" />
          {steps.map((item) => (
            <div className="workflow-step-card" key={item.step}>
              <div className="workflow-node-row">
                <div className="workflow-node">{item.step}</div>
                <span className="workflow-step-badge">{item.badge}</span>
              </div>
              <div className="workflow-card-body">
                <h3 className="workflow-step-title">
                  <span className="workflow-step-num-inline">{item.num}.</span>
                  {item.title}
                </h3>
                <p className="workflow-step-desc">{item.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
