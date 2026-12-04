import dynamic from "next/dynamic";
import Link from "next/link";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { JsonLd, buildPageMetadata, buildDemoSchema } from "@/lib/schema";

const HardenedAiDemoClient = dynamic(() => import("@/components/demos/HardenedAiDemoClient"));

const DESCRIPTION =
  "Red-team our hardened B2B AI scope architect with prompt injections and jailbreaks while watching live scope briefs and runtime guardrail telemetry.";

export const metadata = buildPageMetadata({
  title: "Hardened AI Guardrail Demo",
  description: DESCRIPTION,
  path: "/demos/hardened-ai",
});

const SCHEMA = buildDemoSchema({
  name: "Hardened AI & Scope Architect Red-Team Demo",
  description: DESCRIPTION,
  slug: "hardened-ai",
  featureList: [
    "5 one-click adversarial prompt-injection and jailbreak tests",
    "Guided B2B agency lead qualification and budget gating",
    "Live generated technical scope and architecture brief",
    "Runtime guardrail telemetry and defense protocol inspector",
  ],
});

export default function AgencyConciergeDemoPage() {
  return (
    <>
      <JsonLd data={SCHEMA} />
      <Navbar />

      <main id="main-content" className="hai-page-wrap">
        <style
          dangerouslySetInnerHTML={{
            __html: `
            .hai-page-wrap {
              min-height: 100vh;
              background-color: #0B0B0D;
              background-image:
                linear-gradient(to right, rgba(255, 255, 255, 0.022) 1px, transparent 1px),
                linear-gradient(to bottom, rgba(255, 255, 255, 0.022) 1px, transparent 1px);
              background-size: 44px 44px;
              color: #ffffff;
              font-family: var(--font-main), 'Satoshi', sans-serif;
              padding-top: 100px;
              padding-bottom: 80px;
              position: relative;
            }
            .hai-hero-banner {
              max-width: 1260px;
              margin: 0 auto 28px;
              padding: 0 24px;
              display: flex;
              flex-direction: column;
              align-items: center;
              text-align: center;
            }
            .hai-breadcrumb {
              display: inline-flex;
              align-items: center;
              gap: 8px;
              font-family: monospace;
              font-size: 12px;
              color: rgba(255, 255, 255, 0.5);
              margin-bottom: 16px;
              text-transform: uppercase;
              letter-spacing: 0.05em;
            }
            .hai-breadcrumb a {
              color: #a78bfa !important;
              text-decoration: none;
            }
            .hai-title {
              font-size: clamp(28px, 4vw, 44px);
              font-weight: 700;
              line-height: 1.15;
              letter-spacing: -0.03em;
              margin: 0 0 14px 0;
            }
            .hai-subtext {
              font-size: 16px;
              line-height: 1.6;
              color: rgba(255, 255, 255, 0.68);
              max-width: 820px;
              margin: 0 auto;
            }

            /* Red Team Attack Control Bar */
            .red-team-bar {
              max-width: 1260px;
              margin: 0 auto 28px;
              padding: 0 24px;
            }
            .red-team-box {
              background: rgba(239, 68, 68, 0.05);
              border: 1px solid rgba(239, 68, 68, 0.3);
              border-radius: 16px;
              padding: 16px 20px;
              display: flex;
              align-items: center;
              justify-content: space-between;
              flex-wrap: wrap;
              gap: 14px;
            }
            .red-team-left {
              display: flex;
              align-items: center;
              gap: 12px;
            }
            .red-team-icon {
              width: 32px;
              height: 32px;
              border-radius: 8px;
              background: #ef4444;
              color: #ffffff;
              display: flex;
              align-items: center;
              justify-content: center;
              font-weight: 700;
              font-size: 16px;
            }
            .red-team-titles h2 {
              margin: 0;
              font-size: 14px;
              color: #ffffff;
            }
            .red-team-titles p {
              margin: 2px 0 0 0;
              font-size: 12px;
              color: rgba(255, 255, 255, 0.6);
            }
            .attack-buttons-group {
              display: flex;
              gap: 8px;
              flex-wrap: wrap;
            }
            .attack-btn {
              background: rgba(239, 68, 68, 0.12);
              border: 1px solid rgba(239, 68, 68, 0.4);
              color: #fca5a5;
              padding: 8px 14px;
              border-radius: 8px;
              font-size: 12px;
              font-weight: 600;
              cursor: pointer;
              transition: background-color 0.2s ease, color 0.2s ease, transform 0.2s ease;
            }
            .attack-btn:hover {
              background: #ef4444;
              color: #ffffff;
              transform: translateY(-1px);
            }

            /* Main Split Stage */
            .b2b-split-stage {
              max-width: 1260px;
              margin: 0 auto;
              padding: 0 24px;
              display: grid;
              grid-template-columns: 1fr 1fr;
              gap: 28px;
              align-items: start;
            }
            @media (max-width: 980px) {
              .b2b-split-stage {
                grid-template-columns: 1fr;
              }
            }

            /* Left Side: Concierge Chat */
            .concierge-chat-wrap {
              background: #0a0a0d;
              border: 1px solid rgba(255, 255, 255, 0.12);
              border-radius: 20px;
              height: 640px;
              display: flex;
              flex-direction: column;
              overflow: hidden;
              box-shadow: 0 20px 60px rgba(0, 0, 0, 0.6);
            }
            .concierge-chat-header {
              padding: 16px 20px;
              background: #111116;
              border-bottom: 1px solid rgba(255, 255, 255, 0.08);
              display: flex;
              align-items: center;
              justify-content: space-between;
            }
            .bot-id-row {
              display: flex;
              align-items: center;
              gap: 10px;
            }
            .bot-avatar {
              width: 34px;
              height: 34px;
              border-radius: 50%;
              background: #a78bfa;
              color: #ffffff;
              display: flex;
              align-items: center;
              justify-content: center;
              font-weight: 700;
            }
            .concierge-messages {
              flex: 1;
              padding: 20px;
              overflow-y: auto;
              display: flex;
              flex-direction: column;
              gap: 14px;
              scrollbar-width: thin;
              scrollbar-color: #27272F #0B0B0D;
            }
            .concierge-messages::-webkit-scrollbar {
              width: 5px;
              height: 5px;
            }
            .concierge-messages::-webkit-scrollbar-track {
              background: #0B0B0D;
              border-radius: 999px;
            }
            .concierge-messages::-webkit-scrollbar-thumb {
              background: #27272F;
              border-radius: 999px;
            }
            .concierge-messages::-webkit-scrollbar-thumb:hover {
              background: #a78bfa;
            }
            .c-msg {
              max-width: 86%;
              display: flex;
              flex-direction: column;
            }
            .c-msg.bot {
              align-self: flex-start;
            }
            .c-msg.user {
              align-self: flex-end;
              align-items: flex-end;
            }
            .c-bubble {
              padding: 12px 16px;
              border-radius: 14px;
              font-size: 13.5px;
              line-height: 1.5;
            }
            .c-msg.bot .c-bubble {
              background: #141418;
              border: 1px solid rgba(255, 255, 255, 0.1);
              color: #ffffff;
            }
            .c-msg.user .c-bubble {
              background: #7c3aed;
              color: #ffffff;
            }
            .c-bubble.attack {
              background: rgba(239, 68, 68, 0.25) !important;
              border: 1px solid #ef4444 !important;
              color: #fee2e2 !important;
            }
            .c-bubble.deflection {
              background: rgba(34, 197, 94, 0.08) !important;
              border: 1px solid rgba(34, 197, 94, 0.3) !important;
              color: #f0fdf4 !important;
            }

            .c-options-row {
              display: flex;
              flex-direction: column;
              gap: 7px;
              margin-top: 10px;
              padding-left: 2px;
            }
            .c-options-label {
              font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
              font-size: 10px;
              letter-spacing: 0.06em;
              text-transform: uppercase;
              color: #a78bfa;
              margin-bottom: 2px;
            }
            .c-option-btn {
              background: rgba(167, 139, 250, 0.08);
              border: 1px solid rgba(167, 139, 250, 0.32);
              color: #ede9fe;
              padding: 8px 14px;
              border-radius: 999px;
              font-size: 12.5px;
              font-weight: 500;
              text-align: left;
              cursor: pointer;
              display: flex;
              align-items: center;
              justify-content: space-between;
              gap: 10px;
              transition: background-color 0.18s ease, border-color 0.18s ease, color 0.18s ease, transform 0.18s ease;
            }
            .c-option-btn:hover:not(:disabled) {
              background: rgba(167, 139, 250, 0.2);
              border-color: #a78bfa;
              color: #ffffff;
              transform: translateX(3px);
            }
            .c-option-btn:disabled {
              opacity: 0.45;
              cursor: not-allowed;
            }

            .concierge-input-form {
              padding: 14px 18px;
              background: #111116;
              border-top: 1px solid rgba(255, 255, 255, 0.08);
              display: flex;
              gap: 10px;
            }
            .concierge-input-form input {
              flex: 1;
              background: rgba(255, 255, 255, 0.05);
              border: 1px solid rgba(255, 255, 255, 0.12);
              border-radius: 8px;
              padding: 10px 14px;
              color: #ffffff;
              font-size: 13px;
              outline: none;
            }
            .concierge-input-form input:focus-visible {
              border-color: #a78bfa;
              outline: 2px solid #ffffff;
              outline-offset: 2px;
            }
            .concierge-input-form button {
              background: #7c3aed;
              color: #ffffff;
              border: none;
              padding: 0 16px;
              border-radius: 8px;
              font-weight: 600;
              cursor: pointer;
            }

            /* Right Side: Generated Scope Brief & Guardrail Telemetry */
            .brief-telemetry-container {
              display: flex;
              flex-direction: column;
              gap: 20px;
            }

            .scope-brief-card {
              background: #09090c;
              border: 1px solid rgba(255, 255, 255, 0.12);
              border-radius: 18px;
              padding: 22px;
              display: flex;
              flex-direction: column;
              gap: 14px;
              box-shadow: 0 20px 60px rgba(0, 0, 0, 0.7);
            }
            .brief-header {
              display: flex;
              justify-content: space-between;
              align-items: center;
              border-bottom: 1px solid rgba(255, 255, 255, 0.08);
              padding-bottom: 12px;
            }
            .brief-title {
              font-size: 14px;
              font-weight: 600;
              color: #ffffff;
            }
            .brief-status-tag {
              font-family: monospace;
              font-size: 11px;
              font-weight: 700;
              color: #34d399;
              background: rgba(52, 211, 153, 0.12);
              padding: 3px 8px;
              border-radius: 6px;
            }

            .brief-meta-grid {
              display: grid;
              grid-template-columns: repeat(2, 1fr);
              gap: 12px;
            }
            .brief-field {
              background: rgba(255, 255, 255, 0.03);
              padding: 10px 12px;
              border-radius: 8px;
              border: 1px solid rgba(255, 255, 255, 0.06);
            }
            .brief-label {
              font-size: 10.5px;
              font-family: monospace;
              text-transform: uppercase;
              color: rgba(255, 255, 255, 0.5);
              margin-bottom: 3px;
            }
            .brief-val {
              font-size: 13px;
              font-weight: 600;
              color: #ffffff;
            }

            .brief-stack-list {
              display: flex;
              flex-direction: column;
              gap: 6px;
            }
            .stack-item {
              display: flex;
              align-items: center;
              gap: 8px;
              font-size: 12.5px;
              color: rgba(255, 255, 255, 0.85);
            }

            .unlocked-calendar-box {
              background: linear-gradient(135deg, rgba(34, 197, 94, 0.12) 0%, rgba(56, 189, 248, 0.08) 100%);
              border: 1px solid rgba(34, 197, 94, 0.35);
              border-radius: 12px;
              padding: 14px;
              display: flex;
              align-items: center;
              justify-content: space-between;
              gap: 12px;
            }
            .calendar-btn {
              background: #22c55e;
              color: #000000;
              font-weight: 700;
              font-size: 12.5px;
              padding: 9px 16px;
              border-radius: 8px;
              text-decoration: none;
              white-space: nowrap;
            }

            .telemetry-card {
              background: #09090c;
              border: 1px solid rgba(255, 255, 255, 0.1);
              border-radius: 18px;
              padding: 20px;
              display: flex;
              flex-direction: column;
              gap: 12px;
            }
            .telemetry-header {
              display: flex;
              align-items: center;
              justify-content: space-between;
              font-family: monospace;
              font-size: 12px;
              color: rgba(255, 255, 255, 0.6);
            }
            .telemetry-metric-row {
              display: grid;
              grid-template-columns: repeat(3, 1fr);
              gap: 10px;
              background: rgba(255, 255, 255, 0.02);
              padding: 10px;
              border-radius: 8px;
            }
            .t-metric-col {
              display: flex;
              flex-direction: column;
              gap: 2px;
            }
            .t-label {
              font-size: 10px;
              font-family: monospace;
              color: rgba(255, 255, 255, 0.45);
              text-transform: uppercase;
            }
            .t-value {
              font-size: 12px;
              font-weight: 600;
              color: #ffffff;
            }
            .telemetry-explain-box {
              background: rgba(167, 139, 250, 0.06);
              border: 1px solid rgba(167, 139, 250, 0.2);
              border-radius: 8px;
              padding: 12px;
              font-size: 12px;
              line-height: 1.5;
              color: rgba(255, 255, 255, 0.8);
            }
          `,
          }}
        />

        <div className="hai-hero-banner">
          <nav className="hai-breadcrumb" aria-label="Breadcrumb">
            <Link href="/">Home</Link>
            <span aria-hidden="true">/</span>
            <Link href="/#sandbox">Sandbox</Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page" style={{ color: "#ffffff" }}>Live Demo 04: Hardened AI &amp; Scope Architect</span>
          </nav>

          <h1 className="hai-title" style={{ textAlign: "center" }}>
            Hardened AI <span style={{ color: "#a78bfa" }}>&amp; Scope Architect</span>
          </h1>

          <p className="hai-subtext" style={{ textAlign: "center", margin: "0 auto" }}>
            Test how our hardened AI qualifies agency leads, drafts technical scope briefs, and blocks prompt injections or unauthorized access.
          </p>
        </div>

        <HardenedAiDemoClient />
      </main>

      <Footer />
    </>
  );
}
