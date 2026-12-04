import dynamic from "next/dynamic";
import Link from "next/link";
import Navbar from "@/components/layout/Navbar";
import { JsonLd, buildPageMetadata, buildDemoSchema } from "@/lib/schema";

const SolarDemoClient = dynamic(() => import("@/components/demos/SolarDemoClient"));

const DESCRIPTION =
  "Interactive solar and roofing calculator with live pricing ranges, simulated $50 Stripe inspection holds, and real-time field dispatch admin portal sync.";

export const metadata = buildPageMetadata({
  title: "Solar & Roofing Estimator Demo",
  description: DESCRIPTION,
  path: "/demos/solar-estimator",
});

const SCHEMA = buildDemoSchema({
  name: "Solar & Remodeling Estimator & Dispatch Portal Demo",
  description: DESCRIPTION,
  slug: "solar-estimator",
  featureList: [
    "Real-time roof and solar pricing range calculator",
    "Simulated $50 refundable Stripe inspection hold checkout",
    "Live Admin Portal with KPI stats and incoming field dispatch sync",
  ],
});

export default function SolarEstimatorPage() {
  return (
    <div className="se-root">
      <JsonLd data={SCHEMA} />
      <Navbar />

      <style
        dangerouslySetInnerHTML={{
          __html: `
            .se-root {
              min-height: 100vh;
              background-color: #0B0B0D;
              color: #F4F4F6;
              font-family: var(--font-main), 'Inter', system-ui, sans-serif;
              display: flex;
              flex-direction: column;
              background-image:
                linear-gradient(to right, rgba(255, 255, 255, 0.02) 1px, transparent 1px),
                linear-gradient(to bottom, rgba(255, 255, 255, 0.02) 1px, transparent 1px);
              background-size: 44px 44px;
            }
            .se-main {
              flex: 1;
              max-width: 1180px;
              width: 100%;
              margin: 0 auto;
              padding: 120px 24px 64px;
            }
            .se-breadcrumb {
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
            .se-breadcrumb a {
              color: #f59e0b !important;
              text-decoration: none;
            }
            .se-breadcrumb a:hover {
              text-decoration: underline;
            }
            .se-header {
              display: flex;
              flex-direction: column;
              align-items: center;
              text-align: center;
              margin-bottom: 28px;
            }
            .se-title {
              font-size: clamp(24px, 2.8vw, 34px);
              font-weight: 700;
              letter-spacing: -0.025em;
              color: #ffffff;
              margin: 0 0 8px 0;
              text-align: center;
              width: 100%;
            }
            .se-sub {
              font-size: 14px;
              color: #8E8E9A;
              max-width: 560px;
              margin: 0 auto;
              line-height: 1.55;
              text-align: center;
            }

            /* Portal Switcher */
            .se-tabs-wrap {
              display: flex;
              justify-content: center;
              margin-bottom: 28px;
            }
            .se-tabs {
              display: inline-flex;
              background: #131316;
              border: 1px solid #232329;
              border-radius: 10px;
              padding: 4px;
              gap: 4px;
            }
            .se-tab {
              padding: 8px 18px;
              border-radius: 7px;
              border: none;
              background: transparent;
              color: #8E8E9A;
              font-size: 13px;
              font-weight: 600;
              cursor: pointer;
              display: inline-flex;
              align-items: center;
              gap: 8px;
              transition: background-color 0.18s ease, color 0.18s ease;
            }
            .se-tab:hover {
              color: #E4E4E7;
            }
            .se-tab.active {
              background: #1D1D23;
              color: #ffffff;
              box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.06);
            }
            .se-tab-count {
              font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
              font-size: 11px;
              padding: 1px 6px;
              border-radius: 999px;
              background: rgba(245, 158, 11, 0.14);
              color: #fbbf24;
            }

            /* Workspace Grid */
            .se-grid {
              display: grid;
              grid-template-columns: 1.15fr 0.85fr;
              gap: 20px;
              align-items: start;
            }
            .se-panel {
              background: #131316;
              border: 1px solid #232329;
              border-radius: 14px;
              padding: 24px;
              display: flex;
              flex-direction: column;
              gap: 22px;
            }

            .se-input {
              width: 100%;
              background: #0D0D10;
              border: 1px solid #232329;
              border-radius: 8px;
              padding: 10px 12px;
              font-size: 13px;
              color: #ffffff;
              outline: none;
              transition: border-color 0.15s ease;
            }
            .se-input:focus-visible {
              border-color: #f59e0b;
              outline: 2px solid #ffffff;
              outline-offset: 2px;
            }
            .se-input::placeholder {
              color: #5E5E6A;
            }

            /* Parameters */
            .se-field {
              display: flex;
              flex-direction: column;
              gap: 10px;
            }
            .se-field-head {
              display: flex;
              align-items: center;
              justify-content: space-between;
            }
            .se-label {
              font-size: 12.5px;
              font-weight: 600;
              color: #D4D4D8;
            }
            .se-value {
              font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
              font-size: 13px;
              font-weight: 600;
              color: #fbbf24;
            }
            .se-range {
              width: 100%;
              accent-color: #f59e0b;
              cursor: pointer;
            }
            .se-options {
              display: grid;
              grid-template-columns: repeat(3, 1fr);
              gap: 10px;
            }
            .se-opt {
              background: #0E0E11;
              border: 1px solid #232329;
              border-radius: 10px;
              padding: 12px;
              text-align: left;
              cursor: pointer;
              display: flex;
              flex-direction: column;
              gap: 4px;
              transition: background-color 0.15s ease, border-color 0.15s ease;
            }
            .se-opt:hover {
              border-color: #34343E;
            }
            .se-opt.active {
              background: rgba(245, 158, 11, 0.08);
              border-color: rgba(245, 158, 11, 0.55);
            }
            .se-opt-title {
              font-size: 13px;
              font-weight: 600;
              color: #ffffff;
            }
            .se-opt-sub {
              font-size: 11.5px;
              color: #7E7E8A;
              line-height: 1.35;
            }

            /* Estimate Summary */
            .se-quote-box {
              background: #0E0E11;
              border: 1px solid #232329;
              border-radius: 12px;
              padding: 18px 20px;
              display: flex;
              flex-direction: column;
              gap: 6px;
            }
            .se-quote-kicker {
              font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
              font-size: 10.5px;
              letter-spacing: 0.06em;
              text-transform: uppercase;
              color: #fbbf24;
            }
            .se-quote-amount {
              font-size: 30px;
              font-weight: 700;
              letter-spacing: -0.02em;
              color: #ffffff;
            }
            .se-quote-note {
              font-size: 12px;
              color: #7E7E8A;
              line-height: 1.45;
            }

            /* Slots */
            .se-slots {
              display: grid;
              grid-template-columns: repeat(2, 1fr);
              gap: 8px;
            }
            .se-slot {
              background: #0E0E11;
              border: 1px solid #232329;
              border-radius: 8px;
              padding: 9px 10px;
              font-size: 12px;
              color: #A1A1AA;
              cursor: pointer;
              transition: background-color 0.15s ease, border-color 0.15s ease, color 0.15s ease;
            }
            .se-slot:hover {
              border-color: #363640;
              color: #ffffff;
            }
            .se-slot.active {
              background: rgba(245, 158, 11, 0.12);
              border-color: rgba(245, 158, 11, 0.55);
              color: #ffffff;
              font-weight: 600;
            }

            /* Deposit Form */
            .se-form {
              display: flex;
              flex-direction: column;
              gap: 10px;
              padding-top: 16px;
              border-top: 1px solid #232329;
            }
            .se-form-head {
              display: flex;
              align-items: center;
              justify-content: space-between;
              margin-bottom: 2px;
            }
            .se-stripe-pill {
              font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
              font-size: 10.5px;
              color: #A1A1AA;
              background: #1B1B20;
              border: 1px solid #2A2A32;
              padding: 3px 8px;
              border-radius: 6px;
            }
            .se-form-note {
              font-size: 12px;
              color: #7E7E8A;
              margin-bottom: 4px;
              line-height: 1.45;
            }
            .se-submit {
              margin-top: 4px;
              width: 100%;
              padding: 12px 16px;
              border-radius: 9px;
              border: 1px solid rgba(245, 158, 11, 0.5);
              background: #f59e0b;
              color: #0B0B0D;
              font-size: 13.5px;
              font-weight: 700;
              cursor: pointer;
              transition: background 0.15s ease, opacity 0.15s ease;
            }
            .se-submit:hover {
              background: #fbbf24;
            }
            .se-submit:disabled {
              opacity: 0.7;
              cursor: default;
            }
            .se-confirmed {
              padding: 12px 14px;
              border-radius: 9px;
              background: rgba(245, 158, 11, 0.08);
              border: 1px solid rgba(245, 158, 11, 0.3);
              font-size: 12.5px;
              color: #E4E4E7;
              display: flex;
              align-items: center;
              justify-content: space-between;
              gap: 12px;
              flex-wrap: wrap;
            }
            .se-link-btn {
              background: transparent;
              border: none;
              color: #fbbf24;
              font-size: 12.5px;
              font-weight: 600;
              cursor: pointer;
              padding: 0;
            }
            .se-link-btn:hover {
              text-decoration: underline;
            }

            /* Admin Portal */
            .se-admin-wrap {
              display: flex;
              flex-direction: column;
              gap: 20px;
            }
            .se-stats {
              display: grid;
              grid-template-columns: repeat(4, 1fr);
              gap: 14px;
            }
            .se-stat {
              background: #131316;
              border: 1px solid #232329;
              border-radius: 12px;
              padding: 18px 20px;
              display: flex;
              flex-direction: column;
              gap: 6px;
            }
            .se-stat-lbl {
              font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
              font-size: 10.5px;
              text-transform: uppercase;
              letter-spacing: 0.05em;
              color: #7E7E8A;
            }
            .se-stat-val {
              font-size: 24px;
              font-weight: 700;
              color: #ffffff;
            }
            .se-stat-val.accent {
              color: #fbbf24;
            }
            .se-table {
              background: #131316;
              border: 1px solid #232329;
              border-radius: 14px;
              overflow: hidden;
            }
            .se-table-head {
              padding: 15px 20px;
              border-bottom: 1px solid #232329;
              display: flex;
              align-items: center;
              justify-content: space-between;
              gap: 12px;
            }
            .se-table-title {
              font-size: 14px;
              font-weight: 600;
              color: #ffffff;
            }
            .se-live-pill {
              display: inline-flex;
              align-items: center;
              gap: 6px;
              font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
              font-size: 11px;
              color: #A1A1AA;
            }
            .se-live-dot {
              width: 6px;
              height: 6px;
              border-radius: 50%;
              background: #f59e0b;
            }
            .se-job {
              padding: 18px 20px;
              border-bottom: 1px solid #1E1E24;
              display: flex;
              flex-direction: column;
              gap: 10px;
            }
            .se-job:last-child {
              border-bottom: none;
            }
            .se-job-top {
              display: flex;
              align-items: center;
              justify-content: space-between;
              flex-wrap: wrap;
              gap: 10px;
            }
            .se-job-left {
              display: flex;
              align-items: center;
              flex-wrap: wrap;
              gap: 10px;
            }
            .se-job-id {
              font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
              font-size: 11px;
              font-weight: 600;
              color: #fbbf24;
              background: rgba(245, 158, 11, 0.1);
              border: 1px solid rgba(245, 158, 11, 0.25);
              padding: 2px 8px;
              border-radius: 5px;
            }
            .se-job-name {
              font-size: 14.5px;
              font-weight: 600;
              color: #ffffff;
            }
            .se-job-meta {
              font-size: 12.5px;
              color: #7E7E8A;
            }
            .se-job-right {
              display: flex;
              align-items: center;
              gap: 10px;
            }
            .se-hold-tag {
              font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
              font-size: 11px;
              color: #D4D4D8;
              background: #1B1B20;
              border: 1px solid #2A2A32;
              padding: 3px 8px;
              border-radius: 5px;
            }
            .se-job-est {
              font-size: 14px;
              font-weight: 600;
              color: #ffffff;
            }
            .se-job-summary {
              font-size: 13px;
              color: #A1A1AA;
              line-height: 1.5;
              padding: 10px 12px;
              background: #0E0E11;
              border-radius: 8px;
              border: 1px solid #1E1E24;
            }
            .se-job-foot {
              display: flex;
              align-items: center;
              justify-content: space-between;
              flex-wrap: wrap;
              gap: 12px;
              font-size: 12.5px;
              color: #D4D4D8;
              padding-top: 2px;
            }
            .se-foot-item {
              display: inline-flex;
              align-items: center;
              gap: 6px;
            }
            .se-foot-lbl {
              color: #8E8E9A;
              font-weight: 500;
            }
            .se-foot-val {
              color: #ffffff;
              font-weight: 600;
            }

            @media (max-width: 960px) {
              .se-grid {
                grid-template-columns: 1fr;
              }
              .se-stats {
                grid-template-columns: repeat(2, 1fr);
              }
            }
            @media (max-width: 600px) {
              .se-main {
                padding: 104px 16px 48px;
              }
              .se-options,
              .se-slots {
                grid-template-columns: 1fr;
              }
            }
          `,
        }}
      />

      <main id="main-content" className="se-main">
        <header className="se-header">
          <nav className="se-breadcrumb" aria-label="Breadcrumb">
            <Link href="/">Home</Link>
            <span aria-hidden="true">/</span>
            <Link href="/#sandbox">Sandbox</Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page" style={{ color: "#ffffff" }}>Live Demo 02: Solar &amp; Remodeling Estimator</span>
          </nav>
          <h1 className="se-title">Solar &amp; Remodeling Estimator</h1>
          <p className="se-sub">
            Configure a live project estimate, reserve an on-site inspection with a $50 Stripe hold, and track incoming dispatches in the admin portal.
          </p>
        </header>

        <SolarDemoClient />
      </main>
    </div>
  );
}
