import dynamic from "next/dynamic";
import Link from "next/link";
import Navbar from "@/components/layout/Navbar";
import { JsonLd, buildPageMetadata, buildDemoSchema } from "@/lib/schema";

const EcommerceDemoClient = dynamic(() => import("@/components/demos/EcommerceDemoClient"));

const DESCRIPTION =
  "Test our live AI e-commerce voice concierge authenticating orders, executing pre-dispatch address or cancellation webhooks, and updating CRM state live.";

export const metadata = buildPageMetadata({
  title: "AI E-Commerce Voice CRM Demo",
  description: DESCRIPTION,
  path: "/demos/ecommerce-crm-ai",
});

const SCHEMA = buildDemoSchema({
  name: "Real-Time E-Commerce Voice Agent & CRM Demo",
  description: DESCRIPTION,
  slug: "ecommerce-crm-ai",
  featureList: [
    "Real-time Web Speech voice & text e-commerce concierge",
    "Live CRM order authentication and lookup",
    "Pre-dispatch shipping address update & cancellation webhooks",
    "SMS tracking dispatch and RMA return label generation",
  ],
});

export default function EcommerceCrmAiDemoPage() {
  return (
    <div className="vc-root">
      <JsonLd data={SCHEMA} />
      <Navbar />

      <style
        dangerouslySetInnerHTML={{
          __html: `
            .vc-root {
              min-height: 100vh;
              background-color: #0B0B0D;
              color: #F4F4F6;
              font-family: var(--font-main), 'Inter', system-ui, sans-serif;
              display: flex;
              flex-direction: column;
              background-image:
                linear-gradient(to right, rgba(255, 255, 255, 0.022) 1px, transparent 1px),
                linear-gradient(to bottom, rgba(255, 255, 255, 0.022) 1px, transparent 1px);
              background-size: 44px 44px;
            }
            .vc-main {
              flex: 1;
              max-width: 1400px;
              width: 100%;
              margin: 0 auto;
              padding: 120px 24px 24px;
            }
            .vc-breadcrumb {
              display: inline-flex;
              align-items: center;
              gap: 8px;
              font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
              font-size: 12px;
              color: rgba(255, 255, 255, 0.5);
              margin-bottom: 14px;
              text-transform: uppercase;
              letter-spacing: 0.05em;
            }
            .vc-breadcrumb a {
              color: #ff4433 !important;
              text-decoration: none;
            }
            .vc-breadcrumb a:hover {
              text-decoration: underline;
            }
            .vc-hero-row {
              display: flex;
              flex-direction: column;
              align-items: center;
              text-align: center;
              gap: 8px;
              margin-bottom: 24px;
            }
            .vc-h1 {
              font-size: clamp(24px, 2.6vw, 34px);
              font-weight: 700;
              letter-spacing: -0.025em;
              color: #ffffff;
              margin: 0;
              text-align: center;
              max-width: 100%;
            }
            .vc-sub {
              font-size: 13.5px;
              color: #8E8E9A;
              margin: 4px auto 0;
              line-height: 1.55;
              max-width: 680px;
              text-align: center;
            }
            .vc-top-controls {
              display: flex;
              align-items: center;
              justify-content: flex-start;
              flex-wrap: wrap;
              gap: 8px;
              margin-bottom: 12px;
            }
            .vc-ctrl-pill {
              display: inline-flex;
              align-items: center;
              gap: 6px;
              background: #131316;
              border: 1px solid #232329;
              border-radius: 6px;
              padding: 7px 12px;
              font-size: 12px;
              font-weight: 500;
              color: #E4E4E7;
              cursor: pointer;
              transition: background 0.15s ease, color 0.15s ease;
            }
            .vc-ctrl-pill:hover {
              background: #1B1B20;
            }
            .vc-banner {
              margin-bottom: 18px;
              padding: 10px 16px;
              border-radius: 8px;
              background: rgba(255, 68, 51, 0.1);
              border: 1px solid rgba(255, 68, 51, 0.3);
              color: #FED7AA;
              font-size: 12px;
              display: flex;
              align-items: center;
              justify-content: space-between;
              gap: 12px;
            }
            .vc-grid {
              display: grid;
              grid-template-columns: 5fr 7fr;
              gap: 20px;
              align-items: stretch;
            }
            .vc-left-panel {
              height: 100%;
            }
            .vc-panel {
              background: #131316;
              border: 1px solid #232329;
              border-radius: 12px;
              padding: 16px;
              display: flex;
              flex-direction: column;
              gap: 14px;
            }
            .vc-stage {
              padding: 18px 16px;
              border-radius: 12px;
              background: radial-gradient(circle at 50% 50%, #17171B 0%, #0E0E11 100%);
              border: 1px solid #1E1E24;
              display: flex;
              flex-direction: column;
              align-items: center;
              justify-content: center;
            }
            .vc-orb {
              width: 80px;
              height: 80px;
              border-radius: 50%;
              background: radial-gradient(circle at 35% 30%, #26262D 0%, #141418 70%, #0E0E11 100%);
              border: 1px solid #2C2C35;
              box-shadow: 0 12px 32px rgba(0, 0, 0, 0.75), inset 0 1px 1px rgba(255, 255, 255, 0.08);
              display: flex;
              align-items: center;
              justify-content: center;
              cursor: pointer;
              transition: transform 0.25s cubic-bezier(0.22, 1, 0.36, 1), border-color 0.25s ease, box-shadow 0.25s ease;
            }
            .vc-orb.listening {
              border-color: rgba(56, 189, 248, 0.55);
              box-shadow: 0 0 36px rgba(56, 189, 248, 0.2), inset 0 0 16px rgba(56, 189, 248, 0.14);
            }
            .vc-orb.thinking {
              border-color: rgba(245, 158, 11, 0.55);
              box-shadow: 0 0 36px rgba(245, 158, 11, 0.2), inset 0 0 16px rgba(245, 158, 11, 0.14);
            }
            .vc-orb.speaking {
              border-color: rgba(255, 68, 51, 0.75);
              box-shadow: 0 0 44px rgba(255, 68, 51, 0.32), inset 0 0 20px rgba(255, 68, 51, 0.2);
              transform: scale(1.04);
            }
            .vc-eq-wrap {
              display: flex;
              align-items: center;
              justify-content: center;
              gap: 3px;
              height: 32px;
            }
            .vc-eq-bar {
              width: 3px;
              height: 26px;
              border-radius: 9999px;
              transform-origin: center center;
              transition: transform 0.08s ease, background-color 0.2s ease;
            }
            .vc-call-actions {
              margin-top: 14px;
              display: flex;
              flex-wrap: wrap;
              align-items: center;
              justify-content: center;
              gap: 10px;
            }
            .vc-btn-call {
              padding: 10px 16px;
              border-radius: 8px;
              border: none;
              font-size: 13px;
              font-weight: 600;
              color: #ffffff;
              display: inline-flex;
              align-items: center;
              gap: 8px;
              cursor: pointer;
              transition: background 0.18s ease, transform 0.12s ease;
            }
            .vc-btn-call.start {
              background: #ff4433;
              box-shadow: none;
            }
            .vc-btn-call.start:hover { background: #ff5a4a; }
            .vc-btn-call.end {
              background: #e11d48;
              box-shadow: none;
            }
            .vc-btn-call.end:hover { background: #f43f5e; }
            .vc-btn-speak {
              padding: 10px 14px;
              border-radius: 8px;
              background: #1A1A20;
              border: 1px solid #2A2A34;
              color: #D4D4D8;
              font-size: 13px;
              font-weight: 500;
              display: inline-flex;
              align-items: center;
              gap: 6px;
              cursor: pointer;
              transition: background 0.15s ease, color 0.15s ease;
            }
            .vc-btn-speak:hover {
              background: #23232B;
              color: #ffffff;
            }
            .vc-feed-wrap {
              flex: 1;
              min-height: 0;
              display: flex;
              flex-direction: column;
            }
            .vc-feed-box {
              flex: 1 1 0;
              min-height: 120px;
              overflow-y: auto;
              display: flex;
              flex-direction: column;
              gap: 10px;
              padding-right: 6px;
              scrollbar-width: thin;
              scrollbar-color: #27272F #0B0B0D;
            }
            .vc-feed-box::-webkit-scrollbar,
            .vc-terminal::-webkit-scrollbar {
              width: 5px;
              height: 5px;
            }
            .vc-feed-box::-webkit-scrollbar-track,
            .vc-terminal::-webkit-scrollbar-track {
              background: #0B0B0D;
              border-radius: 999px;
            }
            .vc-feed-box::-webkit-scrollbar-thumb,
            .vc-terminal::-webkit-scrollbar-thumb {
              background: #27272F;
              border-radius: 999px;
            }
            .vc-feed-box::-webkit-scrollbar-thumb:hover,
            .vc-terminal::-webkit-scrollbar-thumb:hover {
              background: #ff4433;
            }
            .vc-bubble-agent {
              padding: 12px 14px;
              border-radius: 8px;
              background: #18181D;
              border: 1px solid #25252D;
              font-size: 13px;
              color: #E4E4E7;
              line-height: 1.55;
            }
            .vc-bubble-user {
              padding: 10px 14px;
              border-radius: 8px;
              background: rgba(255, 68, 51, 0.1);
              border: 1px solid rgba(255, 68, 51, 0.3);
              font-size: 13px;
              color: #FFEDD5;
              line-height: 1.55;
              margin-left: 24px;
            }
            .vc-input-form {
              margin-top: 10px;
              display: flex;
              align-items: center;
              gap: 8px;
            }
            .vc-input {
              flex: 1;
              background: #0E0E11;
              border: 1px solid #232329;
              border-radius: 8px;
              padding: 9px 12px;
              font-size: 12.5px;
              color: #ffffff;
              outline: none;
              transition: border-color 0.15s ease;
            }
            .vc-input:focus-visible { border-color: #ff4433; outline: 2px solid #ffffff; outline-offset: 2px; }
            .vc-send-btn {
              padding: 9px 14px;
              border-radius: 8px;
              background: #1A1A20;
              border: 1px solid #272730;
              font-size: 12.5px;
              font-weight: 500;
              color: #D4D4D8;
              cursor: pointer;
              transition: background-color 0.15s ease, border-color 0.15s ease, color 0.15s ease;
            }
            .vc-send-btn:hover {
              background: #ff4433;
              border-color: #ff4433;
              color: #ffffff;
            }
            .vc-sims-wrap {
              padding-bottom: 14px;
              border-bottom: 1px solid #232329;
            }
            .vc-sim-btn {
              padding: 6px 12px;
              border-radius: 6px;
              background: #18181C;
              border: 1px solid #26262E;
              font-size: 12px;
              color: #E4E4E7;
              cursor: pointer;
              transition: background-color 0.15s ease, border-color 0.15s ease;
            }
            .vc-sim-btn:hover {
              background: #202026;
              border-color: rgba(255, 68, 51, 0.5);
            }
            .vc-right-col {
              display: flex;
              flex-direction: column;
              gap: 16px;
            }
            .vc-crm-card {
              border-radius: 8px;
              padding: 12px;
              cursor: pointer;
              transition: border-color 0.2s ease, background-color 0.2s ease, box-shadow 0.2s ease;
              border: 1px solid #24242C;
              background: #17171B;
            }
            .vc-crm-card:hover { border-color: #363642; }
            .vc-crm-card.active {
              background: #19191F;
              border-color: #ff4433;
              box-shadow: 0 0 0 1px rgba(255, 68, 51, 0.3);
            }
            .vc-terminal {
              flex: 1;
              background: #08080A;
              border: 1px solid #1E1E24;
              border-radius: 8px;
              padding: 12px;
              font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
              font-size: 11px;
              line-height: 1.55;
              overflow-y: auto;
              min-height: 120px;
              max-height: 165px;
              display: flex;
              flex-direction: column;
              gap: 6px;
            }
            @media (min-width: 1536px) {
              .vc-main {
                max-width: 1480px;
                padding: 128px 32px 32px;
              }
              .vc-grid {
                gap: 28px;
              }
              .vc-panel {
                padding: 20px;
              }
              .vc-terminal {
                max-height: 210px;
              }
            }
            @media (max-width: 1366px) {
              .vc-main {
                padding: 112px 20px 20px;
              }
              .vc-grid {
                gap: 16px;
              }
            }
            @media (max-width: 1024px) {
              .vc-hero-row {
                flex-direction: column;
                align-items: flex-start;
              }
              .vc-grid {
                grid-template-columns: 1fr;
              }
              .vc-left-panel {
                height: auto;
              }
              .vc-feed-box {
                flex: 0 1 auto;
                max-height: 240px;
              }
            }
            @media (max-width: 640px) {
              .vc-main { padding: 100px 14px 28px; }
            }
          `,
        }}
      />

      <main id="main-content" className="vc-main">
        <div className="vc-hero-row">
          <nav className="vc-breadcrumb" aria-label="Breadcrumb">
            <Link href="/">Home</Link>
            <span aria-hidden="true">/</span>
            <Link href="/#sandbox">Sandbox</Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page" style={{ color: "#ffffff" }}>Live Demo 01: Sky Commerce Voice AI</span>
          </nav>
          <h1 className="vc-h1">Real-Time E-Commerce Voice Agent</h1>
          <p className="vc-sub">
            Start a live voice session using your microphone - or click any simulated customer prompt below - to hear the agent authenticate orders, query live CRM records, and trigger real-time updates.
          </p>
        </div>

        <EcommerceDemoClient />
      </main>
    </div>
  );
}
