import dynamic from "next/dynamic";
import Link from "next/link";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { JsonLd, buildPageMetadata, buildDemoSchema } from "@/lib/schema";

const AestheticsDemoClient = dynamic(() => import("@/components/demos/AestheticsDemoClient"));

const DESCRIPTION =
  "Interactive AI triage and 2-way GoHighLevel booking sandbox for medspas with live JSON CRM telemetry, slot reservations, and voice call confirmation.";

export const metadata = buildPageMetadata({
  title: "AI MedSpa Booking Demo",
  description: DESCRIPTION,
  path: "/demos/aesthetics-clinic",
});

const SCHEMA = buildDemoSchema({
  name: "Conversational Booking System Demo (MedSpa AI Triage)",
  description: DESCRIPTION,
  slug: "aesthetics-clinic",
  featureList: [
    "5-step guided AI clinical intake triage",
    "2-way GoHighLevel calendar slot reservation",
    "Real-time JSON CRM payload telemetry",
    "Simulated outbound AI voice confirmation call",
  ],
});

export default function AuraAestheticsDemoPage() {
  return (
    <>
      <JsonLd data={SCHEMA} />
      <Navbar />

      <main id="main-content" className="ac-page-wrap">
        <style
          dangerouslySetInnerHTML={{
            __html: `
            .ac-page-wrap {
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
              overflow-x: hidden;
            }
            .ac-hero-banner {
              max-width: 1260px;
              margin: 0 auto 36px;
              padding: 0 24px;
            }
            .ac-breadcrumb {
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
            .ac-breadcrumb a {
              color: #38bdf8 !important;
              text-decoration: none;
            }
            .ac-title {
              font-size: clamp(28px, 4vw, 44px);
              font-weight: 700;
              line-height: 1.15;
              letter-spacing: -0.03em;
              margin: 0 0 14px 0;
              text-align: left;
            }
            .ac-subtext {
              font-size: 16px;
              line-height: 1.6;
              color: rgba(255, 255, 255, 0.68);
              max-width: 820px;
              margin: 0 0 20px 0;
            }
            .agency-retention-callout {
              background: linear-gradient(90deg, rgba(255, 69, 51, 0.08) 0%, rgba(56, 189, 248, 0.04) 100%);
              border-left: 3px solid #ff4533;
              border-radius: 0 12px 12px 0;
              padding: 14px 18px;
              font-size: 13.5px;
              color: rgba(255, 255, 255, 0.85);
              max-width: 980px;
              line-height: 1.5;
            }
            .agency-retention-callout strong {
              color: #ffffff;
            }

            /* Split Screen Workspace */
            .demo-split-stage {
              max-width: 1260px;
              margin: 0 auto;
              padding: 0 24px;
              display: grid;
              grid-template-columns: 1.08fr 0.92fr;
              gap: 28px;
              align-items: start;
            }
            @media (max-width: 980px) {
              .demo-split-stage {
                grid-template-columns: 1fr;
              }
            }

            /* Left Side: Interactive Chat Agent */
            .chat-sim-container {
              background: #0a0a0d;
              border: 1px solid rgba(255, 255, 255, 0.12);
              border-radius: 20px;
              box-shadow: 0 24px 60px rgba(0, 0, 0, 0.6);
              display: flex;
              flex-direction: column;
              height: 640px;
              overflow: hidden;
              position: relative;
            }
            .chat-sim-header {
              padding: 16px 20px;
              background: rgba(18, 18, 22, 0.85);
              backdrop-filter: blur(14px);
              border-bottom: 1px solid rgba(255, 255, 255, 0.08);
              display: flex;
              align-items: center;
              justify-content: space-between;
            }
            .chat-clinic-info {
              display: flex;
              align-items: center;
              gap: 12px;
            }
            .clinic-avatar {
              width: 38px;
              height: 38px;
              border-radius: 50%;
              background: linear-gradient(135deg, #ff4533 0%, #ff8c42 100%);
              display: flex;
              align-items: center;
              justify-content: center;
              font-weight: 700;
              font-size: 15px;
              color: #ffffff;
              box-shadow: 0 0 14px rgba(255, 69, 51, 0.4);
            }
            .clinic-text h2 {
              margin: 0;
              font-size: 15px;
              font-weight: 600;
              color: #ffffff;
            }
            .clinic-status {
              display: flex;
              align-items: center;
              gap: 6px;
              font-size: 11.5px;
              color: #34d399;
            }
            .clinic-dot {
              width: 7px;
              height: 7px;
              border-radius: 50%;
              background: #34d399;
              box-shadow: 0 0 8px #34d399;
            }
            .chat-header-actions {
              display: flex;
              align-items: center;
              gap: 10px;
            }
            .chat-reset-btn {
              background: rgba(255, 255, 255, 0.06);
              border: 1px solid rgba(255, 255, 255, 0.14);
              color: rgba(255, 255, 255, 0.8);
              padding: 6px 12px;
              border-radius: 8px;
              font-size: 11.5px;
              font-family: monospace;
              cursor: pointer;
              transition: background-color 0.2s ease, border-color 0.2s ease, color 0.2s ease;
            }
            .chat-reset-btn:hover {
              background: rgba(255, 69, 51, 0.15);
              border-color: #ff4533;
              color: #ffffff;
            }

            .chat-sim-messages {
              flex: 1;
              padding: 20px;
              overflow-y: auto;
              display: flex;
              flex-direction: column;
              gap: 14px;
              scrollbar-width: thin;
              scrollbar-color: #27272F #0B0B0D;
            }
            .msg-row {
              display: flex;
              flex-direction: column;
              max-width: 86%;
            }
            .msg-row.bot {
              align-self: flex-start;
            }
            .msg-row.user {
              align-self: flex-end;
              align-items: flex-end;
            }
            .msg-meta {
              font-size: 10.5px;
              color: rgba(255, 255, 255, 0.38);
              margin-bottom: 4px;
              padding: 0 4px;
            }
            .msg-bubble {
              padding: 12px 16px;
              border-radius: 14px;
              font-size: 14px;
              line-height: 1.5;
            }
            .msg-row.bot .msg-bubble {
              background: #141418;
              border: 1px solid rgba(255, 255, 255, 0.09);
              color: #f1f1f5;
              border-top-left-radius: 4px;
            }
            .msg-row.user .msg-bubble {
              background: #ff4533;
              color: #ffffff;
              border-top-right-radius: 4px;
              box-shadow: 0 4px 16px rgba(255, 69, 51, 0.3);
            }

            .chat-options-group {
              display: flex;
              flex-direction: column;
              gap: 8px;
              margin-top: 10px;
            }
            .chat-option-btn {
              background: rgba(255, 255, 255, 0.04);
              border: 1px solid rgba(255, 255, 255, 0.14);
              color: #ffffff;
              padding: 10px 14px;
              border-radius: 10px;
              font-size: 13px;
              font-weight: 500;
              text-align: left;
              cursor: pointer;
              transition: background-color 0.2s ease, border-color 0.2s ease, transform 0.2s ease;
              display: flex;
              align-items: center;
              justify-content: space-between;
            }
            .chat-option-btn:hover {
              background: rgba(255, 69, 51, 0.15);
              border-color: #ff4533;
              transform: translateX(4px);
            }

            .slots-card-wrap {
              display: flex;
              flex-direction: column;
              gap: 8px;
              margin-top: 10px;
            }
            .slot-chip {
              width: 100%;
              text-align: left;
              font-family: inherit;
              background: rgba(56, 189, 248, 0.06);
              border: 1px solid rgba(56, 189, 248, 0.25);
              padding: 10px 14px;
              border-radius: 10px;
              cursor: pointer;
              transition: background-color 0.2s ease, border-color 0.2s ease, transform 0.2s ease;
              display: flex;
              align-items: center;
              justify-content: space-between;
            }
            .slot-chip:hover {
              background: rgba(56, 189, 248, 0.16);
              border-color: #38bdf8;
              transform: scale(1.02);
            }
            .slot-left {
              display: flex;
              flex-direction: column;
              gap: 2px;
            }
            .slot-day {
              font-size: 13px;
              font-weight: 600;
              color: #ffffff;
            }
            .slot-provider {
              font-size: 11px;
              color: rgba(255, 255, 255, 0.5);
            }
            .slot-time-badge {
              font-family: monospace;
              font-size: 12px;
              font-weight: 700;
              color: #38bdf8;
              background: rgba(56, 189, 248, 0.15);
              padding: 4px 10px;
              border-radius: 6px;
            }

            .inline-booking-form {
              margin-top: 12px;
              background: rgba(0, 0, 0, 0.4);
              border: 1px solid rgba(255, 255, 255, 0.14);
              border-radius: 12px;
              padding: 14px;
              display: flex;
              flex-direction: column;
              gap: 10px;
            }
            .inline-booking-form input {
              background: #0f0f13;
              border: 1px solid rgba(255, 255, 255, 0.16);
              color: #ffffff;
              padding: 9px 12px;
              border-radius: 8px;
              font-size: 13px;
              outline: none;
              font-family: inherit;
            }
            .inline-booking-form input:focus-visible {
              border-color: #ff4533;
              outline: 2px solid #ffffff;
              outline-offset: 2px;
            }
            .inline-confirm-btn {
              background: #ff4533;
              color: #ffffff;
              border: none;
              padding: 10px;
              border-radius: 8px;
              font-weight: 600;
              font-size: 13px;
              cursor: pointer;
              transition: background-color 0.2s ease;
            }
            .inline-confirm-btn:hover {
              background: #ff5f4e;
            }

            .success-card {
              margin-top: 10px;
              background: rgba(34, 197, 94, 0.08);
              border: 1px solid rgba(34, 197, 94, 0.3);
              border-radius: 12px;
              padding: 14px;
              display: flex;
              flex-direction: column;
              gap: 6px;
            }
            .success-title {
              color: #22c55e;
              font-weight: 700;
              font-size: 13.5px;
              display: flex;
              align-items: center;
              gap: 6px;
            }
            .success-sub {
              font-size: 12px;
              color: rgba(255, 255, 255, 0.75);
              line-height: 1.4;
            }

            .typing-indicator {
              display: flex;
              align-items: center;
              gap: 5px;
              padding: 10px 14px;
              background: #141418;
              border-radius: 14px;
              border: 1px solid rgba(255, 255, 255, 0.09);
              width: fit-content;
            }
            .typing-dot {
              width: 6px;
              height: 6px;
              border-radius: 50%;
              background: rgba(255, 255, 255, 0.6);
              animation: typingBounce 1.4s infinite ease-in-out;
            }
            .typing-dot:nth-child(2) { animation-delay: 0.2s; }
            .typing-dot:nth-child(3) { animation-delay: 0.4s; }
            @keyframes typingBounce {
              0%, 80%, 100% { transform: translateY(0); opacity: 0.4; }
              40% { transform: translateY(-4px); opacity: 1; }
            }

            .chat-sim-input-row {
              padding: 14px 18px;
              background: rgba(18, 18, 22, 0.85);
              border-top: 1px solid rgba(255, 255, 255, 0.08);
              display: flex;
              gap: 10px;
            }
            .chat-sim-input {
              flex: 1;
              background: rgba(255, 255, 255, 0.04);
              border: 1px solid rgba(255, 255, 255, 0.12);
              border-radius: 10px;
              padding: 10px 14px;
              color: #ffffff;
              font-size: 13px;
              outline: none;
            }
            .chat-sim-input:focus-visible {
              border-color: #ff4533;
              outline: 2px solid #ffffff;
              outline-offset: 2px;
            }
            .chat-sim-send-btn {
              background: #ff4533;
              color: #ffffff;
              border: none;
              padding: 0 16px;
              border-radius: 10px;
              font-size: 13px;
              font-weight: 600;
              cursor: pointer;
            }

            /* Right Side: Split-Screen CRM Debugger */
            .crm-debugger-container {
              background: #09090c;
              border: 1px solid rgba(255, 255, 255, 0.14);
              border-radius: 20px;
              box-shadow: 0 24px 60px rgba(0, 0, 0, 0.7);
              display: flex;
              flex-direction: column;
              height: 640px;
              overflow: hidden;
            }
            .crm-debugger-header {
              padding: 14px 20px;
              background: #111116;
              border-bottom: 1px solid rgba(255, 255, 255, 0.1);
              display: flex;
              align-items: center;
              justify-content: space-between;
            }
            .crm-header-left {
              display: flex;
              align-items: center;
              gap: 10px;
            }
            .crm-window-dots {
              display: flex;
              gap: 5px;
            }
            .crm-wdot {
              width: 10px;
              height: 10px;
              border-radius: 50%;
            }
            .crm-title {
              font-family: monospace;
              font-size: 12px;
              font-weight: 700;
              letter-spacing: 0.05em;
              color: rgba(255, 255, 255, 0.9);
              text-transform: uppercase;
            }

            .crm-metrics-strip {
              display: grid;
              grid-template-columns: repeat(3, 1fr);
              background: rgba(255, 255, 255, 0.02);
              border-bottom: 1px solid rgba(255, 255, 255, 0.08);
              padding: 12px 18px;
              gap: 10px;
            }
            .crm-metric-col {
              display: flex;
              flex-direction: column;
              gap: 3px;
            }
            .crm-m-label {
              font-size: 10.5px;
              color: rgba(255, 255, 255, 0.45);
              text-transform: uppercase;
              font-family: monospace;
            }
            .crm-m-value {
              font-size: 13px;
              font-weight: 600;
              color: #ffffff;
            }

            .crm-json-body {
              flex: 1;
              padding: 18px;
              overflow-y: auto;
              font-family: 'Fira Code', 'Roboto Mono', monospace;
              font-size: 12px;
              line-height: 1.6;
              background: #060608;
              scrollbar-width: thin;
              scrollbar-color: #27272F #0B0B0D;
            }
            .chat-sim-messages::-webkit-scrollbar,
            .crm-json-body::-webkit-scrollbar {
              width: 5px;
              height: 5px;
            }
            .chat-sim-messages::-webkit-scrollbar-track,
            .crm-json-body::-webkit-scrollbar-track {
              background: #0B0B0D;
              border-radius: 999px;
            }
            .chat-sim-messages::-webkit-scrollbar-thumb,
            .crm-json-body::-webkit-scrollbar-thumb {
              background: #27272F;
              border-radius: 999px;
            }
            .chat-sim-messages::-webkit-scrollbar-thumb:hover,
            .crm-json-body::-webkit-scrollbar-thumb:hover {
              background: #38bdf8;
            }
            .json-key {
              color: #38bdf8;
            }
            .json-string {
              color: #34d399;
            }
            .json-null {
              color: #f87171;
            }

            /* Simulated Confirmation Call Card */
            .sim-call-card {
              position: fixed;
              right: 24px;
              bottom: 24px;
              z-index: 60;
              width: 340px;
              max-width: calc(100vw - 32px);
              background: #0e1015;
              border: 1px solid rgba(56, 189, 248, 0.35);
              border-radius: 16px;
              padding: 16px 18px;
              box-shadow: 0 24px 60px rgba(0, 0, 0, 0.75);
              display: flex;
              flex-direction: column;
              gap: 12px;
            }
            .sim-call-top {
              display: flex;
              align-items: center;
              justify-content: space-between;
              gap: 10px;
            }
            .sim-call-id {
              display: flex;
              align-items: center;
              gap: 10px;
            }
            .sim-call-icon {
              position: relative;
              width: 36px;
              height: 36px;
              border-radius: 50%;
              background: rgba(56, 189, 248, 0.14);
              border: 1px solid rgba(56, 189, 248, 0.4);
              color: #38bdf8;
              display: flex;
              align-items: center;
              justify-content: center;
              flex-shrink: 0;
            }
            .sim-call-icon.ringing::after {
              content: "";
              position: absolute;
              inset: -2px;
              border-radius: 50%;
              border: 2px solid rgba(56, 189, 248, 0.55);
              animation: callPulse 1s ease-out infinite;
              pointer-events: none;
            }
            @keyframes callPulse {
              0% { transform: scale(1); opacity: 0.7; }
              100% { transform: scale(1.45); opacity: 0; }
            }
            .sim-call-name {
              font-size: 13.5px;
              font-weight: 600;
              color: #ffffff;
            }
            .sim-call-sub {
              font-family: monospace;
              font-size: 11px;
              color: #38bdf8;
            }
            .sim-call-timer {
              font-family: monospace;
              font-size: 11.5px;
              color: rgba(255, 255, 255, 0.65);
            }
            .sim-call-caption {
              font-size: 12px;
              line-height: 1.5;
              color: rgba(255, 255, 255, 0.78);
              background: rgba(255, 255, 255, 0.03);
              border: 1px solid rgba(255, 255, 255, 0.07);
              border-radius: 10px;
              padding: 10px 12px;
            }
            .sim-call-actions {
              display: flex;
              gap: 8px;
            }
            .sim-call-btn {
              flex: 1;
              padding: 8px 12px;
              border-radius: 8px;
              font-size: 12px;
              font-weight: 600;
              cursor: pointer;
              border: 1px solid rgba(255, 255, 255, 0.12);
              background: rgba(255, 255, 255, 0.05);
              color: #ffffff;
              transition: background-color 0.15s ease, border-color 0.15s ease;
            }
            .sim-call-btn.primary {
              background: #38bdf8;
              border-color: #38bdf8;
              color: #061018;
            }
            .sim-call-btn.danger {
              background: rgba(244, 63, 94, 0.14);
              border-color: rgba(244, 63, 94, 0.4);
              color: #fb7185;
            }
          `,
          }}
        />

        <div className="ac-hero-banner">
          <nav className="ac-breadcrumb" aria-label="Breadcrumb">
            <Link href="/">Home</Link>
            <span aria-hidden="true">/</span>
            <Link href="/#sandbox">Sandbox</Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page" style={{ color: "#ffffff" }}>Live Demo 03: AI Triage &amp; Booking</span>
          </nav>

          <h1 className="ac-title">
            Conversational <span style={{ color: "#38bdf8" }}>Booking System</span>
          </h1>

          <p className="ac-subtext">
            <strong>Live Sandbox:</strong> Test the booking chat on the left and watch the live CRM payload build on the right.
          </p>

          <div className="agency-retention-callout">
            <strong>Why It Matters:</strong> Agencies get blamed when front desks are slow to call leads back. This books confirmed appointments right during the initial chat.
          </div>
        </div>

        <AestheticsDemoClient />
      </main>

      <Footer />
    </>
  );
}
