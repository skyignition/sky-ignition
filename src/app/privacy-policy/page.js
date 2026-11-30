import Link from "next/link";
import { SvgSprites, Navbar, Footer } from "@/components";

export const metadata = {
  title: "Privacy Policy | Sky Ignition Labs",
  description:
    "How Sky Ignition Labs collects, uses, stores, and safeguards personal and business data for agency partners worldwide.",
};

export default function PrivacyPolicyPage() {
  return (
    <>
      <SvgSprites />
      <Navbar />
      <main className="legal-page">
        <style
          dangerouslySetInnerHTML={{
            __html: `
              .legal-page {
                background: #000000;
                color: #ffffff;
                min-height: 100vh;
                padding: 136px 24px 96px;
                font-family: var(--font-main), 'Satoshi', sans-serif;
              }
              .legal-container {
                max-width: 740px;
                margin: 0 auto;
              }
              .legal-header {
                padding-bottom: 32px;
                border-bottom: 1px solid rgba(255, 255, 255, 0.1);
                margin-bottom: 40px;
              }
              .legal-h1 {
                font-size: clamp(30px, 3.6vw, 42px);
                font-weight: 500;
                letter-spacing: -0.03em;
                line-height: 1.18;
                margin: 0 0 12px;
                text-align: left;
                max-width: 100%;
              }
              .legal-meta {
                font-size: 13.5px;
                color: rgba(255, 255, 255, 0.48);
                letter-spacing: -0.01em;
              }
              .legal-section {
                padding-top: 28px;
                margin-bottom: 28px;
                border-top: 1px solid rgba(255, 255, 255, 0.06);
              }
              .legal-section:first-of-type {
                padding-top: 0;
                border-top: none;
              }
              .legal-section h2 {
                font-size: 18.5px;
                font-weight: 600;
                letter-spacing: -0.02em;
                line-height: 1.35;
                color: #ffffff;
                margin: 0 0 12px 0;
              }
              .legal-section p,
              .legal-section li {
                font-size: 15.5px;
                line-height: 1.78;
                color: rgba(255, 255, 255, 0.76);
              }
              .legal-section p {
                margin: 0 0 12px 0;
              }
              .legal-section ul {
                padding-left: 20px;
                margin: 10px 0 0;
                display: flex;
                flex-direction: column;
                gap: 10px;
              }
              .legal-section strong {
                color: #ffffff;
                font-weight: 600;
              }
              .legal-section a {
                color: #ff4533;
                text-decoration: underline;
                text-underline-offset: 3px;
              }
              @media (max-width: 640px) {
                .legal-page {
                  padding: 112px 18px 64px;
                }
                .legal-section p,
                .legal-section li {
                  font-size: 15px;
                  line-height: 1.72;
                }
              }
            `,
          }}
        />

        <div className="legal-container">
          <div className="legal-header">
            <h1 className="legal-h1">
              Privacy <span className="serif">Policy</span>
            </h1>
            <div className="legal-meta">
              Effective Date: November 27, 2026 · skyignitionlabs.com · Sky Ignition Labs
            </div>
          </div>

          <section className="legal-section">
            <h2>1. Introduction</h2>
            <p>
              Sky Ignition Labs (&quot;we,&quot; &quot;our,&quot; or &quot;us&quot;) respects your privacy and is committed to protecting personal and business data shared with us. This Privacy Policy explains how we collect, use, store, and safeguard information when you visit skyignitionlabs.com, book a scoping call, request a technical or security audit, or engage us for white-label software engineering and AI automation services.
            </p>
          </section>

          <section className="legal-section">
            <h2>2. Information We Collect</h2>
            <ul>
              <li>
                <strong>Business &amp; Contact Information:</strong> Name, business email address, agency/company name, phone number, LinkedIn profile URL, and role when you submit a contact form, book a discovery call, or initiate a project.
              </li>
              <li>
                <strong>Project &amp; Technical Materials:</strong> Source code repositories, staging URLs, API credentials (shared strictly under NDA/scoped access), and project specifications submitted for scoping, development, or security audits.
              </li>
              <li>
                <strong>Interactive Demo &amp; AI Agent Data:</strong> Inputs, messages, or voice interactions submitted while testing live AI chatbot or booking demos on our website.
              </li>
              <li>
                <strong>Technical &amp; Usage Data:</strong> IP address, browser type, device information, referring URLs, and page interaction analytics collected automatically via standard cookies and analytics tools.
              </li>
            </ul>
          </section>

          <section className="legal-section">
            <h2>3. How We Use Your Information</h2>
            <p>We use collected data strictly to:</p>
            <ul>
              <li>Scope, engineer, deploy, and maintain white-label web platforms, AI agents, and booking systems.</li>
              <li>Conduct requested codebase and security audits and deliver audit reports.</li>
              <li>Communicate regarding project milestones, support, and invoicing.</li>
              <li>Improve website performance, demo reliability, and security posture.</li>
              <li>Comply with applicable legal and tax obligations.</li>
            </ul>
          </section>

          <section className="legal-section">
            <h2>4. White-Label &amp; Client Confidentiality</h2>
            <p>When operating as a white-label engineering partner for agencies:</p>
            <ul>
              <li>We treat all agency client data, end-user records, and proprietary codebases as strictly confidential.</li>
              <li>We do not contact your end clients directly unless explicitly authorized in writing.</li>
              <li>Data processed through custom AI chat or voice agents built for your agency is isolated to your designated infrastructure and third-party API accounts (such as OpenAI, Twilio, Vapi, Retell, or cloud database providers) rather than pooled into shared public models.</li>
            </ul>
          </section>

          <section className="legal-section">
            <h2>5. Data Sharing &amp; Sub-Processors</h2>
            <p>
              We do not sell, rent, or trade personal or business information. We only share data with trusted infrastructure providers necessary to operate our business (such as cloud hosting, calendar booking, analytics, and communication tools) under strict confidentiality and data-processing obligations, or when required by law.
            </p>
          </section>

          <section className="legal-section">
            <h2>6. Data Security &amp; Retention</h2>
            <p>
              We apply industry-standard technical and organizational safeguards, including encrypted transmission (HTTPS/TLS), principle-of-least-privilege repository access, and secret isolation, to protect all client materials. Temporary credentials and audit repositories are revoked and purged upon project or audit completion unless ongoing maintenance is contracted.
            </p>
          </section>

          <section className="legal-section">
            <h2>7. International Data Transfers &amp; Your Rights</h2>
            <p>
              Because we serve agencies across the United States, United Kingdom, Australia, and internationally, information may be processed across borders using standard contractual safeguards. Depending on your jurisdiction (including GDPR/UK GDPR or CCPA), you may request access to, correction of, or deletion of your personal data by emailing{" "}
              <a href="mailto:hello@skyignitionlabs.com">hello@skyignitionlabs.com</a>.
            </p>
          </section>

          <section className="legal-section">
            <h2>8. Contact Us</h2>
            <p>
              For privacy inquiries or data requests, contact <strong>Sky Ignition Labs</strong> at{" "}
              <a href="mailto:hello@skyignitionlabs.com">hello@skyignitionlabs.com</a> or visit{" "}
              <Link href="/">skyignitionlabs.com</Link>.
            </p>
          </section>
        </div>
      </main>
      <Footer />
    </>
  );
}
