import Link from "next/link";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { JsonLd, buildPageMetadata, buildBreadcrumbList } from "@/lib/schema";

export const metadata = buildPageMetadata({
  title: "Terms & Conditions",
  description:
    "Review Sky Ignition Labs B2B agency engagement terms covering 100% client IP ownership, default NDAs, payment milestones, third-party APIs, and liability.",
  path: "/terms",
});

const TERMS_JSON_LD = {
  "@context": "https://schema.org",
  "@graph": [
    buildBreadcrumbList([
      { name: "Home", path: "/" },
      { name: "Terms & Conditions", path: "/terms" },
    ]),
  ],
};

export default function TermsPage() {
  return (
    <>
      <JsonLd data={TERMS_JSON_LD} />
      <Navbar />
      <main id="main-content" className="legal-page">
        <div className="legal-container">
          <div className="legal-header">
            <h1 className="legal-h1">
              Terms &amp; <span className="serif">Conditions</span>
            </h1>
            <div className="legal-meta">
              Effective Date: November 27, 2026 · skyignitionlabs.com · Sky Ignition Labs
            </div>
          </div>

          <section className="legal-section">
            <h2>1. Acceptance of Terms</h2>
            <p>
              By accessing skyignitionlabs.com, testing our interactive demos, or engaging Sky Ignition Labs for engineering, AI integration, or audit services, you agree to these Terms and Conditions. If you enter into a separate Master Services Agreement (MSA) or Statement of Work (SOW), the signed MSA/SOW governs in the event of any conflict.
            </p>
          </section>

          <section className="legal-section">
            <h2>2. Scope of Services</h2>
            <p>Sky Ignition Labs provides B2B technical services, including:</p>
            <ul>
              <li>White-label full-stack web application and landing page development.</li>
              <li>Custom AI chat, voice, and automated booking agent integrations.</li>
              <li>Legacy software migrations and codebase refactoring.</li>
              <li>Technical and security audits.</li>
            </ul>
            <p style={{ marginTop: "10px" }}>
              Specific deliverables, timelines, revision rounds, and pricing are defined in each project&apos;s written SOW or 24-hour scoping proposal.
            </p>
          </section>

          <section className="legal-section">
            <h2>3. White-Label Intellectual Property &amp; Ownership</h2>
            <ul>
              <li>
                <strong>Client Ownership:</strong> Upon receipt of full payment for the applicable milestone or project, all custom source code, UI builds, and deliverables created specifically for you transfer to you (or your designated client) with full commercial and white-label resale rights.
              </li>
              <li>
                <strong>Pre-Existing Tools &amp; Frameworks:</strong> Sky Ignition Labs retains ownership of pre-existing internal boilerplates, reusable utilities, and open-source packages incorporated into deliverables, granting you a perpetual, royalty-free license to use them as part of the delivered software.
              </li>
              <li>
                <strong>Portfolio &amp; Non-Disclosure:</strong> By default, white-label engagements are strictly confidential; we will not publicly display your agency&apos;s or end-client&apos;s project in our portfolio without prior written consent.
              </li>
            </ul>
          </section>

          <section className="legal-section">
            <h2>4. Client Responsibilities &amp; Third-Party APIs</h2>
            <ul>
              <li>You agree to provide timely feedback, required brand/technical assets, and accurate specifications. Delays in feedback or access may shift delivery timelines proportionally.</li>
              <li>Production AI agents, hosting, databases, and telecom services run on third-party infrastructure (such as Vercel, AWS, OpenAI, and Twilio). You are responsible for maintaining active billing on your own third-party API accounts and complying with those providers&apos; acceptable use policies.</li>
            </ul>
          </section>

          <section className="legal-section">
            <h2>5. Payments, Revisions &amp; Cancellation</h2>
            <ul>
              <li>
                <strong>Payment Terms:</strong> Unless stated otherwise in an SOW, projects require an upfront deposit prior to kickoff, with remaining balances billed upon agreed milestones or prior to final production handoff/repository transfer.
              </li>
              <li>
                <strong>Revisions:</strong> Each SOW includes a defined scope of revisions. Feature additions or architectural changes outside the agreed SOW will be scoped and billed separately.
              </li>
              <li>
                <strong>Cancellation:</strong> Either party may terminate an active engagement in writing. You remain responsible for payment covering all engineering work completed up to the termination date.
              </li>
            </ul>
          </section>

          <section className="legal-section">
            <h2>6. Security Audits &amp; Disclaimers</h2>
            <ul>
              <li>
                <strong>Website &amp; Demos:</strong> skyignitionlabs.com and its interactive demos are provided on an &quot;as-is&quot; basis for evaluation purposes. Do not enter sensitive production credentials or confidential personal data into public website demos.
              </li>
              <li>
                <strong>Audit Scope:</strong> Codebase and security audits identify vulnerabilities and architectural risks present at the time of review; they do not constitute a permanent guarantee against future zero-day exploits or third-party service outages.
              </li>
            </ul>
          </section>

          <section className="legal-section">
            <h2>7. Limitation of Liability</h2>
            <p>
              To the maximum extent permitted by law, Sky Ignition Labs&apos; total cumulative liability arising out of or related to any service or website use shall not exceed the total fees paid by you to Sky Ignition Labs for the specific project giving rise to the claim during the three (3) months preceding the event. Neither party is liable for indirect, incidental, lost-profit, or consequential damages.
            </p>
          </section>

          <section className="legal-section">
            <h2>8. Governing Law</h2>
            <p>
              These Terms are governed by and construed in accordance with the laws of Pakistan, without regard to conflict-of-law principles.
            </p>
          </section>

          <section className="legal-section">
            <h2>9. Contact Information</h2>
            <p>
              Questions regarding these Terms should be sent to{" "}
              <a href="mailto:hello@skyignitionlabs.com">hello@skyignitionlabs.com</a> or via{" "}
              <Link href="/book">skyignitionlabs.com/book</Link>.
            </p>
          </section>
        </div>
      </main>
      <Footer />
    </>
  );
}
