import Link from "next/link";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { JsonLd, buildPageMetadata, buildBreadcrumbList } from "@/lib/schema";

export const metadata = buildPageMetadata({
  title: "Privacy Policy",
  description:
    "Read how Sky Ignition Labs handles partner inquiries, white-label NDA confidentiality, isolated AI infrastructure, and GDPR, UK GDPR, and CCPA privacy rights.",
  path: "/privacy-policy",
});

const PRIVACY_JSON_LD = {
  "@context": "https://schema.org",
  "@graph": [
    buildBreadcrumbList([
      { name: "Home", path: "/" },
      { name: "Privacy Policy", path: "/privacy-policy" },
    ]),
  ],
};

export default function PrivacyPolicyPage() {
  return (
    <>
      <JsonLd data={PRIVACY_JSON_LD} />
      <Navbar />
      <main id="main-content" className="legal-page">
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
