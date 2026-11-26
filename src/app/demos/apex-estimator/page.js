"use client";

import { useState } from "react";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function ApexSolarRoofingDemoPage() {
  const [activeTab, setActiveTab] = useState("portal"); // "portal" or "admin"

  // Calculator Parameters
  const [propertySqFt, setPropertySqFt] = useState(2400);
  const [serviceType, setServiceType] = useState("roof_solar_hybrid"); // "roof_replacement", "solar_integration", "roof_solar_hybrid"
  const [urgency, setUrgency] = useState("priority"); // "standard", "priority", "emergency"
  const [roofSlope, setRoofSlope] = useState("moderate"); // "flat", "moderate", "steep"

  // AI Prompt Assistant Input
  const [aiPrompt, setAiPrompt] = useState("");
  const [aiParsedNotice, setAiParsedNotice] = useState(null);

  // Booking details
  const [selectedSlot, setSelectedSlot] = useState("Thursday, 10:00 AM EST");
  const [ownerName, setOwnerName] = useState("Marcus Sterling");
  const [ownerPhone, setOwnerPhone] = useState("+1 (555) 382-9941");
  const [ownerAddress, setOwnerAddress] = useState("742 Evergreen Terrace, Austin, TX");
  const [cardNumber, setCardNumber] = useState("â€¢â€¢â€¢â€¢ â€¢â€¢â€¢â€¢ â€¢â€¢â€¢â€¢ 4242");
  const [isDepositProcessing, setIsDepositProcessing] = useState(false);
  const [bookingConfirmed, setBookingConfirmed] = useState(false);

  // Admin Logs State (Updated in real-time)
  const [adminBookings, setAdminBookings] = useState([
    {
      id: "JOB-8941",
      customer: "David Chen",
      property: "3,100 sq ft (Steep Slope)",
      package: "Commercial Grade Solar + Architectural Shingle",
      estimate: "$18,500 - $21,200",
      depositStatus: "PAID ($50.00 Stripe Hold)",
      slot: "Tomorrow at 2:00 PM",
      aiSummary: "High wind exposure report. Requested micro-inverters and hail-resistant class 4 shingles.",
      smsLog: "Delivered (WhatsApp + SMS Gateway, 1.2s latency)",
      timestamp: "12 mins ago",
    },
  ]);

  // Pricing Matrix Logic
  const calculateEstimate = () => {
    let baseRatePerSqFt = 4.2;
    if (serviceType === "solar_integration") baseRatePerSqFt = 5.8;
    if (serviceType === "roof_solar_hybrid") baseRatePerSqFt = 7.4;

    let slopeMultiplier = 1.0;
    if (roofSlope === "moderate") slopeMultiplier = 1.15;
    if (roofSlope === "steep") slopeMultiplier = 1.35;

    let urgencyFee = 0;
    if (urgency === "priority") urgencyFee = 450;
    if (urgency === "emergency") urgencyFee = 950;

    const rawTotal = propertySqFt * baseRatePerSqFt * slopeMultiplier + urgencyFee;
    const minEst = Math.round(rawTotal * 0.95);
    const maxEst = Math.round(rawTotal * 1.12);

    return {
      min: minEst.toLocaleString(),
      max: maxEst.toLocaleString(),
      deposit: 50,
      turnaround: urgency === "emergency" ? "24â€“48 Hours" : urgency === "priority" ? "3â€“5 Days" : "1â€“2 Weeks",
    };
  };

  const estimate = calculateEstimate();

  // Handle Natural Language Plain English Parse
  const handleAiNaturalLanguage = (e) => {
    e.preventDefault();
    if (!aiPrompt.trim()) return;

    const lower = aiPrompt.toLowerCase();
    let detectedSqFt = propertySqFt;
    let detectedService = serviceType;
    let detectedUrgency = urgency;

    // Detect SqFt
    const sqftMatch = lower.match(/(\d{3,5})\s*(sq|sqft|square|ft)?/);
    if (sqftMatch && parseInt(sqftMatch[1]) > 500) {
      detectedSqFt = parseInt(sqftMatch[1]);
      setPropertySqFt(detectedSqFt);
    }

    // Detect Service
    if (lower.includes("solar") && lower.includes("roof")) {
      detectedService = "roof_solar_hybrid";
      setServiceType("roof_solar_hybrid");
    } else if (lower.includes("solar")) {
      detectedService = "solar_integration";
      setServiceType("solar_integration");
    } else if (lower.includes("roof") || lower.includes("shingle") || lower.includes("leak")) {
      detectedService = "roof_replacement";
      setServiceType("roof_replacement");
    }

    // Detect Urgency
    if (lower.includes("asap") || lower.includes("emergency") || lower.includes("today") || lower.includes("urgent")) {
      detectedUrgency = "emergency";
      setUrgency("emergency");
    } else if (lower.includes("friday") || lower.includes("this week") || lower.includes("soon")) {
      detectedUrgency = "priority";
      setUrgency("priority");
    }

    setAiParsedNotice(`Auto-configured: ${detectedSqFt} sq ft â€¢ ${detectedService.replace(/_/g, " ")} â€¢ ${detectedUrgency} dispatch`);
    setAiPrompt("");
  };

  // Mock Stripe Payment Submission
  const handleProcessDeposit = (e) => {
    e.preventDefault();
    setIsDepositProcessing(true);

    setTimeout(() => {
      setIsDepositProcessing(false);
      setBookingConfirmed(true);

      // Push into admin telemetry log
      const newJob = {
        id: `JOB-${Math.floor(1000 + Math.random() * 9000)}`,
        customer: ownerName,
        property: `${propertySqFt.toLocaleString()} sq ft (${roofSlope} slope)`,
        package:
          serviceType === "roof_solar_hybrid"
            ? "Hybrid Solar + Architectural Shingle Re-Roof"
            : serviceType === "solar_integration"
            ? "Tier-1 Photovoltaic Solar Grid Array"
            : "Complete Class-4 Impact Roof Replacement",
        estimate: `$${estimate.min} - $${estimate.max}`,
        depositStatus: "PAID ($50.00 Stripe Hold)",
        slot: selectedSlot,
        aiSummary: `Automated intake scope: ${ownerAddress}. Verified homeowner priority: ${urgency.toUpperCase()}. Client pre-authorized inspection deposit on card ${cardNumber.slice(-4)}.`,
        smsLog: `Dispatched to ${ownerPhone} (WhatsApp + Twilio Carrier Route confirmed)`,
        timestamp: "Just now",
      };

      setAdminBookings((prev) => [newJob, ...prev]);
    }, 900);
  };

  return (
    <>
      <Navbar />

      <main className="demo-page-wrap">
        <style
          dangerouslySetInnerHTML={{
            __html: `
            .demo-page-wrap {
              min-height: 100vh;
              background: #000000;
              color: #ffffff;
              font-family: var(--font-main), 'Satoshi', sans-serif;
              padding-top: 100px;
              padding-bottom: 80px;
              position: relative;
            }
            .demo-hero-banner {
              max-width: 1260px;
              margin: 0 auto 28px;
              padding: 0 24px;
            }
            .demo-breadcrumb {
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
            .demo-breadcrumb a {
              color: #ff4533;
              text-decoration: none;
            }
            .demo-badge-row {
              display: flex;
              align-items: center;
              gap: 12px;
              flex-wrap: wrap;
              margin-bottom: 14px;
            }
            .agency-pill {
              display: inline-flex;
              align-items: center;
              gap: 6px;
              background: rgba(255, 69, 51, 0.12);
              border: 1px solid rgba(255, 69, 51, 0.35);
              color: #ff5f4e;
              font-size: 12px;
              font-weight: 600;
              padding: 5px 12px;
              border-radius: 999px;
              text-transform: uppercase;
              letter-spacing: 0.04em;
            }
            .tech-pill {
              display: inline-flex;
              align-items: center;
              gap: 6px;
              background: rgba(245, 158, 11, 0.1);
              border: 1px solid rgba(245, 158, 11, 0.3);
              color: #fbbf24;
              font-size: 12px;
              font-weight: 600;
              padding: 5px 12px;
              border-radius: 999px;
            }
            .demo-title {
              font-size: clamp(28px, 4vw, 44px);
              font-weight: 700;
              line-height: 1.15;
              letter-spacing: -0.03em;
              margin: 0 0 14px 0;
            }
            .demo-subtext {
              font-size: 16px;
              line-height: 1.6;
              color: rgba(255, 255, 255, 0.68);
              max-width: 820px;
              margin: 0 0 20px 0;
            }

            /* View Switcher Bar for Agency Owners */
            .demo-view-toggle-bar {
              max-width: 1260px;
              margin: 0 auto 30px;
              padding: 0 24px;
              display: flex;
              align-items: center;
              justify-content: space-between;
              flex-wrap: wrap;
              gap: 16px;
            }
            .view-switch-capsule {
              display: inline-flex;
              background: #0f0f13;
              border: 1px solid rgba(255, 255, 255, 0.14);
              padding: 4px;
              border-radius: 12px;
              gap: 4px;
            }
            .view-switch-btn {
              display: inline-flex;
              align-items: center;
              gap: 8px;
              padding: 9px 18px;
              border-radius: 8px;
              font-size: 13.5px;
              font-weight: 600;
              border: none;
              cursor: pointer;
              transition: all 0.2s ease;
              background: transparent;
              color: rgba(255, 255, 255, 0.6);
            }
            .view-switch-btn.active {
              background: #ff4533;
              color: #ffffff;
              box-shadow: 0 4px 16px rgba(255, 69, 51, 0.4);
            }
            .live-telemetry-tag {
              display: inline-flex;
              align-items: center;
              gap: 8px;
              font-family: monospace;
              font-size: 12px;
              color: #34d399;
              background: rgba(52, 211, 153, 0.1);
              padding: 6px 14px;
              border-radius: 999px;
              border: 1px solid rgba(52, 211, 153, 0.25);
            }
            .pulse-dot {
              width: 7px;
              height: 7px;
              border-radius: 50%;
              background: #34d399;
              box-shadow: 0 0 8px #34d399;
            }

            /* Calculator Container Stage */
            .portal-grid-stage {
              max-width: 1260px;
              margin: 0 auto;
              padding: 0 24px;
              display: grid;
              grid-template-columns: 1.15fr 0.85fr;
              gap: 28px;
              align-items: start;
            }
            @media (max-width: 980px) {
              .portal-grid-stage {
                grid-template-columns: 1fr;
              }
            }

            .calc-card-container {
              background: #0a0a0d;
              border: 1px solid rgba(255, 255, 255, 0.12);
              border-radius: 20px;
              padding: 28px;
              display: flex;
              flex-direction: column;
              gap: 24px;
              box-shadow: 0 20px 60px rgba(0, 0, 0, 0.6);
            }

            /* AI Natural Language Bar */
            .ai-assist-box {
              background: linear-gradient(135deg, rgba(255, 69, 51, 0.08) 0%, rgba(245, 158, 11, 0.05) 100%);
              border: 1px solid rgba(255, 69, 51, 0.3);
              border-radius: 14px;
              padding: 16px 18px;
              display: flex;
              flex-direction: column;
              gap: 10px;
            }
            .ai-assist-header {
              display: flex;
              align-items: center;
              justify-content: space-between;
              font-size: 12.5px;
              font-weight: 600;
              color: #ff5f4e;
            }
            .ai-input-form {
              display: flex;
              gap: 10px;
            }
            .ai-input-form input {
              flex: 1;
              background: #0f0f14;
              border: 1px solid rgba(255, 255, 255, 0.15);
              border-radius: 8px;
              padding: 10px 14px;
              color: #ffffff;
              font-size: 13px;
              outline: none;
            }
            .ai-input-form input:focus {
              border-color: #ff4533;
            }
            .ai-parse-btn {
              background: #ff4533;
              color: #ffffff;
              border: none;
              padding: 0 16px;
              border-radius: 8px;
              font-weight: 600;
              font-size: 13px;
              cursor: pointer;
            }

            /* Parameter Inputs */
            .param-block {
              display: flex;
              flex-direction: column;
              gap: 10px;
            }
            .param-header {
              display: flex;
              justify-content: space-between;
              align-items: baseline;
            }
            .param-label {
              font-size: 14px;
              font-weight: 600;
              color: rgba(255, 255, 255, 0.9);
            }
            .param-val-badge {
              font-family: monospace;
              font-size: 14px;
              font-weight: 700;
              color: #fbbf24;
              background: rgba(245, 158, 11, 0.12);
              padding: 3px 10px;
              border-radius: 6px;
            }
            .range-slider {
              width: 100%;
              accent-color: #ff4533;
              height: 6px;
              cursor: pointer;
            }

            .option-cards-grid {
              display: grid;
              grid-template-columns: repeat(3, 1fr);
              gap: 10px;
            }
            @media (max-width: 600px) {
              .option-cards-grid {
                grid-template-columns: 1fr;
              }
            }
            .opt-card-btn {
              background: rgba(255, 255, 255, 0.03);
              border: 1px solid rgba(255, 255, 255, 0.12);
              border-radius: 12px;
              padding: 14px 12px;
              text-align: left;
              cursor: pointer;
              transition: all 0.2s ease;
              color: #ffffff;
              display: flex;
              flex-direction: column;
              gap: 6px;
            }
            .opt-card-btn.active {
              background: rgba(255, 69, 51, 0.12);
              border-color: #ff4533;
            }
            .opt-title {
              font-size: 13.5px;
              font-weight: 600;
            }
            .opt-sub {
              font-size: 11.5px;
              color: rgba(255, 255, 255, 0.55);
              line-height: 1.4;
            }

            /* Right Side: Estimate Breakdown & Stripe Card Hold */
            .checkout-portal-card {
              background: #0d0d10;
              border: 1px solid rgba(255, 255, 255, 0.14);
              border-radius: 20px;
              padding: 28px;
              display: flex;
              flex-direction: column;
              gap: 20px;
              box-shadow: 0 20px 60px rgba(0, 0, 0, 0.65);
            }
            .quote-price-banner {
              background: linear-gradient(135deg, rgba(34, 197, 94, 0.12) 0%, rgba(56, 189, 248, 0.06) 100%);
              border: 1px solid rgba(34, 197, 94, 0.3);
              border-radius: 14px;
              padding: 18px 20px;
              display: flex;
              flex-direction: column;
              gap: 4px;
            }
            .quote-sub {
              font-size: 11.5px;
              font-weight: 600;
              text-transform: uppercase;
              letter-spacing: 0.06em;
              color: #34d399;
            }
            .quote-figure {
              font-size: 32px;
              font-weight: 700;
              letter-spacing: -0.02em;
              color: #ffffff;
            }
            .quote-disclaimer {
              font-size: 11px;
              color: rgba(255, 255, 255, 0.5);
            }

            .booking-slot-selection {
              display: flex;
              flex-direction: column;
              gap: 8px;
            }
            .slot-pills-row {
              display: flex;
              gap: 8px;
              flex-wrap: wrap;
            }
            .slot-pill {
              background: rgba(255, 255, 255, 0.04);
              border: 1px solid rgba(255, 255, 255, 0.12);
              padding: 7px 12px;
              border-radius: 8px;
              font-size: 12px;
              cursor: pointer;
              transition: all 0.2s ease;
            }
            .slot-pill.active {
              background: #38bdf8;
              color: #000000;
              font-weight: 600;
              border-color: #38bdf8;
            }

            .stripe-hold-box {
              background: rgba(255, 255, 255, 0.02);
              border: 1px solid rgba(255, 255, 255, 0.1);
              border-radius: 14px;
              padding: 16px;
              display: flex;
              flex-direction: column;
              gap: 12px;
            }
            .stripe-header-row {
              display: flex;
              align-items: center;
              justify-content: space-between;
              font-size: 12px;
              color: rgba(255, 255, 255, 0.7);
            }
            .stripe-tag {
              display: inline-flex;
              align-items: center;
              gap: 4px;
              background: #635bff;
              color: #ffffff;
              font-size: 11px;
              font-weight: 700;
              padding: 2px 7px;
              border-radius: 4px;
            }
            .stripe-input-field {
              background: #070709;
              border: 1px solid rgba(255, 255, 255, 0.15);
              border-radius: 8px;
              padding: 10px 12px;
              color: #ffffff;
              font-size: 13px;
              outline: none;
            }
            .pay-lock-btn {
              background: #ff4533;
              color: #ffffff;
              border: none;
              padding: 14px;
              border-radius: 12px;
              font-size: 14.5px;
              font-weight: 600;
              cursor: pointer;
              transition: all 0.2s ease;
              box-shadow: 0 4px 20px rgba(255, 69, 51, 0.4);
            }
            .pay-lock-btn:hover {
              background: #ff5f4e;
            }

            /* Admin Client Dashboard Tab */
            .admin-dashboard-wrap {
              max-width: 1260px;
              margin: 0 auto;
              padding: 0 24px;
              display: flex;
              flex-direction: column;
              gap: 24px;
            }
            .admin-stats-grid {
              display: grid;
              grid-template-columns: repeat(4, 1fr);
              gap: 18px;
            }
            @media (max-width: 860px) {
              .admin-stats-grid {
                grid-template-columns: repeat(2, 1fr);
              }
            }
            .admin-stat-card {
              background: #0c0c0f;
              border: 1px solid rgba(255, 255, 255, 0.1);
              border-radius: 14px;
              padding: 20px;
              display: flex;
              flex-direction: column;
              gap: 6px;
            }
            .admin-stat-label {
              font-size: 11.5px;
              font-family: monospace;
              text-transform: uppercase;
              color: rgba(255, 255, 255, 0.5);
            }
            .admin-stat-number {
              font-size: 26px;
              font-weight: 700;
              color: #ffffff;
            }

            .admin-table-card {
              background: #0c0c0f;
              border: 1px solid rgba(255, 255, 255, 0.1);
              border-radius: 18px;
              overflow: hidden;
            }
            .admin-table-header {
              padding: 16px 22px;
              background: #111116;
              border-bottom: 1px solid rgba(255, 255, 255, 0.08);
              display: flex;
              align-items: center;
              justify-content: space-between;
            }
            .admin-table-title {
              font-size: 14px;
              font-weight: 600;
              color: #ffffff;
            }
            .admin-job-row {
              padding: 18px 22px;
              border-bottom: 1px solid rgba(255, 255, 255, 0.06);
              display: flex;
              flex-direction: column;
              gap: 10px;
            }
            .admin-job-top {
              display: flex;
              justify-content: space-between;
              align-items: center;
              flex-wrap: wrap;
              gap: 10px;
            }
            .job-id-pill {
              font-family: monospace;
              font-size: 11.5px;
              background: rgba(255, 69, 51, 0.12);
              color: #ff4533;
              padding: 3px 8px;
              border-radius: 6px;
              font-weight: 700;
            }
            .job-customer-name {
              font-size: 15px;
              font-weight: 600;
              color: #ffffff;
            }
            .job-deposit-badge {
              font-family: monospace;
              font-size: 12px;
              font-weight: 600;
              color: #34d399;
              background: rgba(52, 211, 153, 0.12);
              padding: 4px 10px;
              border-radius: 6px;
            }
            .job-ai-note {
              background: rgba(255, 255, 255, 0.03);
              border-left: 3px solid #38bdf8;
              padding: 10px 14px;
              border-radius: 0 8px 8px 0;
              font-size: 12.5px;
              color: rgba(255, 255, 255, 0.85);
              line-height: 1.5;
            }
            .job-meta-footer {
              display: flex;
              justify-content: space-between;
              font-size: 12px;
              color: rgba(255, 255, 255, 0.5);
              font-family: monospace;
            }
          `,
          }}
        />

        {/* Hero Banner Header */}
        <div className="demo-hero-banner">
          <div className="demo-breadcrumb">
            <Link href="/">Home</Link>
            <span>/</span>
            <Link href="/#sandbox">Sandbox</Link>
            <span>/</span>
            <span style={{ color: "#ffffff" }}>Live Demo 02: Dynamic Estimator + Paid Deposit</span>
          </div>

          <div className="demo-badge-row">
            <span className="agency-pill">Next.js Web App Demo</span>
            <span className="tech-pill">Persona: High-Volume Remodeling / Solar / Detailing</span>
            <span className="tech-pill">Stripe Hold API + Twilio SMS Automation</span>
          </div>

          <h1 className="demo-title">
            The Dynamic Quote Estimator + <br />
            <span style={{ color: "#ff4533" }}>Paid Deposit Booking Portal</span>
          </h1>

          <p className="demo-subtext">
            Replace static &quot;Request a Quote&quot; forms with a dynamic React calculation engine, real-time scope recommendations, and integrated card-on-file reservation holds.
          </p>
        </div>

        {/* View Switcher for Agency Owners */}
        <div className="demo-view-toggle-bar">
          <div className="view-switch-capsule">
            <button
              type="button"
              className={`view-switch-btn ${activeTab === "portal" ? "active" : ""}`}
              onClick={() => setActiveTab("portal")}
            >
              <span>ðŸ–¥ï¸ Customer Interactive Portal</span>
            </button>
            <button
              type="button"
              className={`view-switch-btn ${activeTab === "admin" ? "active" : ""}`}
              onClick={() => setActiveTab("admin")}
            >
              <span>ðŸ“Š View Client Dashboard (Admin)</span>
            </button>
          </div>

          <div className="live-telemetry-tag">
            <span className="pulse-dot" />
            <span>Next.js 15 Serverless Engine â€¢ Zero Zapier Dependencies</span>
          </div>
        </div>

        {/* TAB 1: Customer Interactive Portal */}
        {activeTab === "portal" && (
          <div className="portal-grid-stage">
            {/* Left Column: Parameter Inputs & Natural Language AI */}
            <div className="calc-card-container">
              {/* Natural Language Prompt Assistant */}
              <div className="ai-assist-box">
                <div className="ai-assist-header">
                  <span>âœ¨ AI Parameter Assistant (Plain English Intake)</span>
                  <span style={{ fontFamily: "monospace", fontSize: "11px" }}>NLP Parser Active</span>
                </div>
                <form onSubmit={handleAiNaturalLanguage} className="ai-input-form">
                  <input
                    type="text"
                    placeholder='e.g., "Need 3,200 sq ft solar + roof replacement this Friday urgent"'
                    value={aiPrompt}
                    onChange={(e) => setAiPrompt(e.target.value)}
                  />
                  <button type="submit" className="ai-parse-btn">
                    Auto-Tune
                  </button>
                </form>
                {aiParsedNotice && (
                  <div style={{ fontSize: "11.5px", color: "#34d399", fontFamily: "monospace" }}>
                    âœ“ {aiParsedNotice}
                  </div>
                )}
              </div>

              {/* Slider 1: Square Footage */}
              <div className="param-block">
                <div className="param-header">
                  <span className="param-label">Estimated Property / Roof Area</span>
                  <span className="param-val-badge">{propertySqFt.toLocaleString()} Sq Ft</span>
                </div>
                <input
                  type="range"
                  min="800"
                  max="6500"
                  step="50"
                  value={propertySqFt}
                  onChange={(e) => setPropertySqFt(parseInt(e.target.value))}
                  className="range-slider"
                />
              </div>

              {/* Service Package Selection */}
              <div className="param-block">
                <span className="param-label">Scope Specification</span>
                <div className="option-cards-grid">
                  <div
                    className={`opt-card-btn ${serviceType === "roof_replacement" ? "active" : ""}`}
                    onClick={() => setServiceType("roof_replacement")}
                  >
                    <span className="opt-title">Architectural Roof</span>
                    <span className="opt-sub">Class 4 impact shingles + tear-off</span>
                  </div>

                  <div
                    className={`opt-card-btn ${serviceType === "solar_integration" ? "active" : ""}`}
                    onClick={() => setServiceType("solar_integration")}
                  >
                    <span className="opt-title">Tier-1 Solar Grid</span>
                    <span className="opt-sub">Micro-inverter array &amp; net metering</span>
                  </div>

                  <div
                    className={`opt-card-btn ${serviceType === "roof_solar_hybrid" ? "active" : ""}`}
                    onClick={() => setServiceType("roof_solar_hybrid")}
                  >
                    <span className="opt-title">Solar + Roof Hybrid</span>
                    <span className="opt-sub">Unified 25-yr structural warranty</span>
                  </div>
                </div>
              </div>

              {/* Pitch / Slope Selection */}
              <div className="param-block">
                <span className="param-label">Roof Slope / Pitch Profile</span>
                <div className="option-cards-grid">
                  <div
                    className={`opt-card-btn ${roofSlope === "flat" ? "active" : ""}`}
                    onClick={() => setRoofSlope("flat")}
                  >
                    <span className="opt-title">Low Slope (&lt; 3/12)</span>
                    <span className="opt-sub">Single-ply membrane</span>
                  </div>
                  <div
                    className={`opt-card-btn ${roofSlope === "moderate" ? "active" : ""}`}
                    onClick={() => setRoofSlope("moderate")}
                  >
                    <span className="opt-title">Standard (4/12 â€“ 8/12)</span>
                    <span className="opt-sub">Standard residential</span>
                  </div>
                  <div
                    className={`opt-card-btn ${roofSlope === "steep" ? "active" : ""}`}
                    onClick={() => setRoofSlope("steep")}
                  >
                    <span className="opt-title">Steep Pitch (9/12+)</span>
                    <span className="opt-sub">Harness &amp; scaffolding</span>
                  </div>
                </div>
              </div>

              {/* Urgency Selection */}
              <div className="param-block">
                <span className="param-label">Dispatch Urgency Window</span>
                <div className="option-cards-grid">
                  <div
                    className={`opt-card-btn ${urgency === "standard" ? "active" : ""}`}
                    onClick={() => setUrgency("standard")}
                  >
                    <span className="opt-title">Standard</span>
                    <span className="opt-sub">1â€“2 Weeks</span>
                  </div>
                  <div
                    className={`opt-card-btn ${urgency === "priority" ? "active" : ""}`}
                    onClick={() => setUrgency("priority")}
                  >
                    <span className="opt-title">Priority</span>
                    <span className="opt-sub">3â€“5 Business Days</span>
                  </div>
                  <div
                    className={`opt-card-btn ${urgency === "emergency" ? "active" : ""}`}
                    onClick={() => setUrgency("emergency")}
                  >
                    <span className="opt-title">Emergency (24h)</span>
                    <span className="opt-sub">Direct field crew</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column: Dynamic Price Banner & Stripe Deposit Hold */}
            <div className="checkout-portal-card">
              <div className="quote-price-banner">
                <span className="quote-sub">Live Production Estimate</span>
                <div className="quote-figure">
                  ${estimate.min} â€“ ${estimate.max}
                </div>
                <span className="quote-disclaimer">
                  Includes material staging, municipal permits, and guaranteed {estimate.turnaround} completion window.
                </span>
              </div>

              {/* Inspection Slot Selection */}
              <div className="booking-slot-selection">
                <span style={{ fontSize: "13px", fontWeight: 600 }}>Reserve On-Site Laser Scope Slot</span>
                <div className="slot-pills-row">
                  {["Tomorrow, 9:00 AM", "Thursday, 10:00 AM EST", "Friday, 2:30 PM", "Saturday, 11:00 AM"].map((s) => (
                    <button
                      key={s}
                      type="button"
                      className={`slot-pill ${selectedSlot === s ? "active" : ""}`}
                      onClick={() => setSelectedSlot(s)}
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </div>

              {/* Mock Stripe Deposit Form */}
              <form onSubmit={handleProcessDeposit} className="stripe-hold-box">
                <div className="stripe-header-row">
                  <span>Inspection Lock Deposit</span>
                  <span className="stripe-tag">Stripe Card Hold</span>
                </div>

                <div style={{ fontSize: "12px", color: "rgba(255,255,255,0.7)" }}>
                  A temporary <strong>$50.00 inspection deposit</strong> ensures field crew routing and prevents no-shows. Credited 100% towards project invoice.
                </div>

                <input
                  type="text"
                  placeholder="Homeowner Name"
                  value={ownerName}
                  onChange={(e) => setOwnerName(e.target.value)}
                  className="stripe-input-field"
                  required
                />
                <input
                  type="tel"
                  placeholder="Mobile for Automated WhatsApp/SMS alerts"
                  value={ownerPhone}
                  onChange={(e) => setOwnerPhone(e.target.value)}
                  className="stripe-input-field"
                  required
                />
                <input
                  type="text"
                  placeholder="Property Address"
                  value={ownerAddress}
                  onChange={(e) => setOwnerAddress(e.target.value)}
                  className="stripe-input-field"
                  required
                />
                <input
                  type="text"
                  placeholder="Card Number"
                  value={cardNumber}
                  onChange={(e) => setCardNumber(e.target.value)}
                  className="stripe-input-field"
                  required
                />

                <button type="submit" disabled={isDepositProcessing || bookingConfirmed} className="pay-lock-btn">
                  {isDepositProcessing
                    ? "Securing 256-bit Stripe Token..."
                    : bookingConfirmed
                    ? "âœ“ Deposit Secured â€¢ Slot Confirmed"
                    : "Authorize $50 Hold & Confirm Booking â†’"}
                </button>
              </form>

              {bookingConfirmed && (
                <div style={{ background: "rgba(34, 197, 94, 0.12)", border: "1px solid #22c55e", padding: "14px", borderRadius: "10px", fontSize: "12.5px" }}>
                  <strong style={{ color: "#22c55e" }}>Slot Confirmed:</strong> Click &quot;View Client Dashboard&quot; above to see your booking logged in the real-time admin portal!
                </div>
              )}
            </div>
          </div>
        )}

        {/* TAB 2: Sleek React Admin Client Dashboard */}
        {activeTab === "admin" && (
          <div className="admin-dashboard-wrap">
            <div className="admin-stats-grid">
              <div className="admin-stat-card">
                <span className="admin-stat-label">Total Monthly Leads</span>
                <span className="admin-stat-number">148</span>
              </div>
              <div className="admin-stat-card">
                <span className="admin-stat-label">Paid Inspection Holds</span>
                <span className="admin-stat-number" style={{ color: "#34d399" }}>$2,850</span>
              </div>
              <div className="admin-stat-card">
                <span className="admin-stat-label">Avg Pipeline Value</span>
                <span className="admin-stat-number" style={{ color: "#38bdf8" }}>$19.4k</span>
              </div>
              <div className="admin-stat-card">
                <span className="admin-stat-label">Automated Dispatch Rate</span>
                <span className="admin-stat-number" style={{ color: "#fbbf24" }}>99.2%</span>
              </div>
            </div>

            <div className="admin-table-card">
              <div className="admin-table-header">
                <span className="admin-table-title">Live Field Dispatch &amp; AI Scope Ingestion</span>
                <span style={{ fontSize: "12px", fontFamily: "monospace", color: "#34d399" }}>
                  â,  Real-Time CRM Webhook Active
                </span>
              </div>

              {adminBookings.map((job) => (
                <div key={job.id} className="admin-job-row">
                  <div className="admin-job-top">
                    <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                      <span className="job-id-pill">{job.id}</span>
                      <span className="job-customer-name">{job.customer}</span>
                      <span style={{ fontSize: "13px", color: "rgba(255,255,255,0.6)" }}>â€¢ {job.property}</span>
                    </div>
                    <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                      <span className="job-deposit-badge">{job.depositStatus}</span>
                      <span style={{ fontSize: "14px", fontWeight: 700, color: "#ffffff" }}>{job.estimate}</span>
                    </div>
                  </div>

                  <div className="job-ai-note">
                    <strong>AI Scope Summarizer:</strong> {job.aiSummary}
                  </div>

                  <div className="job-meta-footer">
                    <span>Target Slot: <strong>{job.slot}</strong></span>
                    <span>Dispatch Carrier: <strong>{job.smsLog}</strong></span>
                    <span>Received: {job.timestamp}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </main>

      <Footer />
    </>
  );
}
