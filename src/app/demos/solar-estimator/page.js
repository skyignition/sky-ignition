"use client";

import { useState } from "react";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import SvgSprites from "@/components/SvgSprites";

const SERVICE_OPTIONS = [
  { id: "roof_replacement", title: "Architectural Roof", sub: "Class 4 shingles + tear-off" },
  { id: "solar_integration", title: "Tier-1 Solar Grid", sub: "Micro-inverters & net metering" },
  { id: "roof_solar_hybrid", title: "Solar + Roof Hybrid", sub: "Unified 25-yr warranty" },
];

const SLOPE_OPTIONS = [
  { id: "flat", title: "Low (< 3/12)", sub: "Membrane" },
  { id: "moderate", title: "Standard (4/12–8/12)", sub: "Residential" },
  { id: "steep", title: "Steep (9/12+)", sub: "Harness & rigging" },
];

const URGENCY_OPTIONS = [
  { id: "standard", title: "Standard", sub: "1–2 Weeks" },
  { id: "priority", title: "Priority", sub: "3–5 Days" },
  { id: "emergency", title: "Emergency", sub: "24-48 Hours" },
];

const TIME_SLOTS = [
  "Tomorrow, 9:00 AM",
  "Thursday, 10:00 AM",
  "Friday, 2:30 PM",
  "Saturday, 11:00 AM",
];

export default function SolarEstimatorPage() {
  const [activeTab, setActiveTab] = useState("portal");

  // Estimator parameters
  const [propertySqFt, setPropertySqFt] = useState(2400);
  const [serviceType, setServiceType] = useState("roof_solar_hybrid");
  const [roofSlope, setRoofSlope] = useState("moderate");
  const [urgency, setUrgency] = useState("priority");

  // Booking & Stripe $50 hold
  const [selectedSlot, setSelectedSlot] = useState("Thursday, 10:00 AM");
  const [ownerName, setOwnerName] = useState("Marcus Sterling");
  const [ownerPhone, setOwnerPhone] = useState("+1 (555) 382-9941");
  const [ownerAddress, setOwnerAddress] = useState("742 Evergreen Terrace, Austin, TX");
  const [cardNumber, setCardNumber] = useState("•••• •••• •••• 4242");
  const [isProcessing, setIsProcessing] = useState(false);
  const [bookingConfirmed, setBookingConfirmed] = useState(false);

  // Admin portal bookings
  const [adminBookings, setAdminBookings] = useState([
    {
      id: "JOB-8941",
      customer: "David Chen",
      property: "3,100 sq ft • Steep slope",
      packageName: "Solar + Roof Hybrid",
      estimate: "$18,500 – $21,200",
      depositStatus: "$50 Hold Paid",
      slot: "Tomorrow, 2:00 PM",
      summary: "High wind exposure. Requested micro-inverters and Class 4 hail-resistant shingles.",
      smsLog: "SMS + WhatsApp delivered",
      timestamp: "12 mins ago",
    },
  ]);

  const calculateEstimate = () => {
    let baseRate = 4.2;
    if (serviceType === "solar_integration") baseRate = 5.8;
    if (serviceType === "roof_solar_hybrid") baseRate = 7.4;

    let slopeMult = 1.0;
    if (roofSlope === "moderate") slopeMult = 1.15;
    if (roofSlope === "steep") slopeMult = 1.35;

    let urgencyFee = 0;
    if (urgency === "priority") urgencyFee = 450;
    if (urgency === "emergency") urgencyFee = 950;

    const raw = propertySqFt * baseRate * slopeMult + urgencyFee;
    return {
      min: Math.round(raw * 0.95).toLocaleString(),
      max: Math.round(raw * 1.12).toLocaleString(),
      turnaround:
        urgency === "emergency"
          ? "24-48 hours"
          : urgency === "priority"
          ? "3–5 days"
          : "1–2 weeks",
    };
  };

  const estimate = calculateEstimate();

  const handleProcessDeposit = (e) => {
    e.preventDefault();
    setIsProcessing(true);

    setTimeout(() => {
      setIsProcessing(false);
      setBookingConfirmed(true);

      const pkgLabel =
        SERVICE_OPTIONS.find((o) => o.id === serviceType)?.title || "Solar + Roof Hybrid";

      const newJob = {
        id: `JOB-${Math.floor(1000 + Math.random() * 9000)}`,
        customer: ownerName,
        property: `${propertySqFt.toLocaleString()} sq ft • ${roofSlope} slope`,
        packageName: pkgLabel,
        estimate: `$${estimate.min} – $${estimate.max}`,
        depositStatus: "$50 Hold Paid",
        slot: selectedSlot,
        summary: `${ownerAddress}. Priority: ${urgency}. Pre-authorized $50 inspection hold on card ending in ${cardNumber.slice(-4)}.`,
        smsLog: `SMS + WhatsApp sent to ${ownerPhone}`,
        timestamp: "Just now",
      };

      setAdminBookings((prev) => [newJob, ...prev]);
    }, 700);
  };

  const extraLeads = adminBookings.length - 1;
  const totalLeads = 148 + extraLeads;
  const totalHolds = 2850 + extraLeads * 50;

  return (
    <div className="se-root">
      <SvgSprites />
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
              transition: all 0.18s ease;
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

            /* Quick Fill */
            .se-quick-form {
              display: flex;
              gap: 8px;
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
            .se-input:focus {
              border-color: #f59e0b;
            }
            .se-input::placeholder {
              color: #5E5E6A;
            }
            .se-btn-subtle {
              background: #1B1B20;
              border: 1px solid #2A2A32;
              color: #E4E4E7;
              padding: 0 14px;
              border-radius: 8px;
              font-size: 12.5px;
              font-weight: 600;
              cursor: pointer;
              white-space: nowrap;
              transition: all 0.15s ease;
            }
            .se-btn-subtle:hover {
              border-color: rgba(245, 158, 11, 0.45);
              color: #ffffff;
            }
            .se-notice {
              margin-top: 8px;
              font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
              font-size: 11.5px;
              color: #fbbf24;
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
              transition: all 0.15s ease;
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
              transition: all 0.15s ease;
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
            .se-foot-time {
              font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
              font-size: 11.5px;
              color: #8E8E9A;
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

      <main className="se-main">
        {/* Clean Header */}
        <header className="se-header">
          <div className="se-breadcrumb">
            <Link href="/">Home</Link>
            <span>/</span>
            <Link href="/#sandbox">Sandbox</Link>
            <span>/</span>
            <span style={{ color: "#ffffff" }}>Live Demo 02: Solar &amp; Remodeling Estimator</span>
          </div>
          <h1 className="se-title">Solar &amp; Remodeling Estimator</h1>
          <p className="se-sub">
            Configure a live project estimate, reserve an on-site inspection with a $50 Stripe hold, and track incoming dispatches in the admin portal.
          </p>
        </header>

        {/* Two-Portal Switcher */}
        <div className="se-tabs-wrap">
          <div className="se-tabs" role="tablist">
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === "portal"}
              className={`se-tab ${activeTab === "portal" ? "active" : ""}`}
              onClick={() => setActiveTab("portal")}
            >
              Interactive Portal
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === "admin"}
              className={`se-tab ${activeTab === "admin" ? "active" : ""}`}
              onClick={() => setActiveTab("admin")}
            >
              <span>Admin Portal</span>
              <span className="se-tab-count">{adminBookings.length}</span>
            </button>
          </div>
        </div>

        {/* TAB 1: Interactive Customer Portal */}
        {activeTab === "portal" && (
          <div className="se-grid">
            {/* Left: Scope & Calculator */}
            <section className="se-panel">
              <div className="se-field">
                <div className="se-field-head">
                  <span className="se-label">Property / Roof Area</span>
                  <span className="se-value">{propertySqFt.toLocaleString()} sq ft</span>
                </div>
                <input
                  type="range"
                  min="800"
                  max="6500"
                  step="50"
                  value={propertySqFt}
                  onChange={(e) => setPropertySqFt(parseInt(e.target.value, 10))}
                  className="se-range"
                />
              </div>

              <div className="se-field">
                <span className="se-label">Scope Package</span>
                <div className="se-options">
                  {SERVICE_OPTIONS.map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setServiceType(opt.id)}
                      className={`se-opt ${serviceType === opt.id ? "active" : ""}`}
                    >
                      <span className="se-opt-title">{opt.title}</span>
                      <span className="se-opt-sub">{opt.sub}</span>
                    </button>
                  ))}
                </div>
              </div>

              <div className="se-field">
                <span className="se-label">Roof Slope</span>
                <div className="se-options">
                  {SLOPE_OPTIONS.map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setRoofSlope(opt.id)}
                      className={`se-opt ${roofSlope === opt.id ? "active" : ""}`}
                    >
                      <span className="se-opt-title">{opt.title}</span>
                      <span className="se-opt-sub">{opt.sub}</span>
                    </button>
                  ))}
                </div>
              </div>

              <div className="se-field">
                <span className="se-label">Dispatch Window</span>
                <div className="se-options">
                  {URGENCY_OPTIONS.map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setUrgency(opt.id)}
                      className={`se-opt ${urgency === opt.id ? "active" : ""}`}
                    >
                      <span className="se-opt-title">{opt.title}</span>
                      <span className="se-opt-sub">{opt.sub}</span>
                    </button>
                  ))}
                </div>
              </div>
            </section>

            {/* Right: Live Quote & $50 Stripe Hold */}
            <section className="se-panel">
              <div className="se-quote-box">
                <span className="se-quote-kicker">Estimated Project Range</span>
                <div className="se-quote-amount">
                  ${estimate.min} – ${estimate.max}
                </div>
                <span className="se-quote-note">
                  Includes materials, permits, and {estimate.turnaround} completion window.
                </span>
              </div>

              <div className="se-field">
                <span className="se-label">Inspection Slot</span>
                <div className="se-slots">
                  {TIME_SLOTS.map((slot) => (
                    <button
                      key={slot}
                      type="button"
                      onClick={() => setSelectedSlot(slot)}
                      className={`se-slot ${selectedSlot === slot ? "active" : ""}`}
                    >
                      {slot}
                    </button>
                  ))}
                </div>
              </div>

              <form onSubmit={handleProcessDeposit} className="se-form">
                <div className="se-form-head">
                  <span className="se-label">Inspection Reservation</span>
                  <span className="se-stripe-pill">Stripe • $50 Hold</span>
                </div>
                <p className="se-form-note">
                  Temporary $50 hold reserves your field crew and is credited 100% toward the final invoice.
                </p>

                <input
                  type="text"
                  placeholder="Homeowner Name"
                  value={ownerName}
                  onChange={(e) => setOwnerName(e.target.value)}
                  className="se-input"
                  required
                />
                <input
                  type="tel"
                  placeholder="Mobile for SMS / WhatsApp updates"
                  value={ownerPhone}
                  onChange={(e) => setOwnerPhone(e.target.value)}
                  className="se-input"
                  required
                />
                <input
                  type="text"
                  placeholder="Property Address"
                  value={ownerAddress}
                  onChange={(e) => setOwnerAddress(e.target.value)}
                  className="se-input"
                  required
                />
                <input
                  type="text"
                  placeholder="Card Number"
                  value={cardNumber}
                  onChange={(e) => setCardNumber(e.target.value)}
                  className="se-input"
                  required
                />

                <button
                  type="submit"
                  disabled={isProcessing || bookingConfirmed}
                  className="se-submit"
                >
                  {isProcessing
                    ? "Authorizing $50 Hold..."
                    : bookingConfirmed
                    ? "Deposit Held • Slot Confirmed"
                    : "Authorize $50 Hold & Book"}
                </button>
              </form>

              {bookingConfirmed && (
                <div className="se-confirmed">
                  <span>Booking synced to Admin Portal.</span>
                  <button
                    type="button"
                    className="se-link-btn"
                    onClick={() => setActiveTab("admin")}
                  >
                    Open Admin Portal →
                  </button>
                </div>
              )}
            </section>
          </div>
        )}

        {/* TAB 2: Admin Portal */}
        {activeTab === "admin" && (
          <div className="se-admin-wrap">
            <div className="se-stats">
              <div className="se-stat">
                <span className="se-stat-lbl">Monthly Leads</span>
                <span className="se-stat-val">{totalLeads}</span>
              </div>
              <div className="se-stat">
                <span className="se-stat-lbl">Paid Holds</span>
                <span className="se-stat-val accent">${totalHolds.toLocaleString()}</span>
              </div>
              <div className="se-stat">
                <span className="se-stat-lbl">Avg Pipeline</span>
                <span className="se-stat-val">$19.4k</span>
              </div>
              <div className="se-stat">
                <span className="se-stat-lbl">Dispatch Rate</span>
                <span className="se-stat-val">99.2%</span>
              </div>
            </div>

            <div className="se-table">
              <div className="se-table-head">
                <span className="se-table-title">Field Dispatch &amp; Incoming Bookings</span>
                <span className="se-live-pill">
                  <span className="se-live-dot" />
                  Live Sync
                </span>
              </div>

              {adminBookings.map((job) => (
                <div key={job.id} className="se-job">
                  <div className="se-job-top">
                    <div className="se-job-left">
                      <span className="se-job-id">{job.id}</span>
                      <span className="se-job-name">{job.customer}</span>
                      <span className="se-job-meta">
                        {job.packageName} • {job.property}
                      </span>
                    </div>
                    <div className="se-job-right">
                      <span className="se-hold-tag">{job.depositStatus}</span>
                      <span className="se-job-est">{job.estimate}</span>
                    </div>
                  </div>

                  <div className="se-job-summary">{job.summary}</div>

                  <div className="se-job-foot">
                    <span className="se-foot-item">
                      <span className="se-foot-lbl">Slot:</span>
                      <span className="se-foot-val">{job.slot}</span>
                    </span>
                    <span className="se-foot-item">
                      <span className="se-live-dot" />
                      <span className="se-foot-val">{job.smsLog}</span>
                    </span>
                    <span className="se-foot-item">
                      <span className="se-foot-lbl">Received:</span>
                      <span className="se-foot-val">{job.timestamp}</span>
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
