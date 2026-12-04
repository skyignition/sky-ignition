"use client";

import { useState, useRef, useEffect } from "react";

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

const INITIAL_BOOKINGS = [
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
];

function computeEstimate(propertySqFt, serviceType, roofSlope, urgency) {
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
    min: Math.round(raw * 0.95).toLocaleString("en-US"),
    max: Math.round(raw * 1.12).toLocaleString("en-US"),
    turnaround:
      urgency === "emergency"
        ? "24-48 hours"
        : urgency === "priority"
        ? "3–5 days"
        : "1–2 weeks",
  };
}

export default function SolarDemoClient() {
  const [activeTab, setActiveTab] = useState("portal");
  const [propertySqFt, setPropertySqFt] = useState(2400);
  const [serviceType, setServiceType] = useState("roof_solar_hybrid");
  const [roofSlope, setRoofSlope] = useState("moderate");
  const [urgency, setUrgency] = useState("priority");

  const [selectedSlot, setSelectedSlot] = useState("Thursday, 10:00 AM");
  const [ownerName, setOwnerName] = useState("Marcus Sterling");
  const [ownerPhone, setOwnerPhone] = useState("+1 (555) 382-9941");
  const [ownerAddress, setOwnerAddress] = useState("742 Evergreen Terrace, Austin, TX");
  const [cardNumber, setCardNumber] = useState("•••• •••• •••• 4242");
  const [isProcessing, setIsProcessing] = useState(false);
  const [bookingConfirmed, setBookingConfirmed] = useState(false);

  const [adminBookings, setAdminBookings] = useState(INITIAL_BOOKINGS);
  const depositTimerRef = useRef(null);

  useEffect(() => {
    return () => {
      if (depositTimerRef.current) {
        clearTimeout(depositTimerRef.current);
      }
    };
  }, []);

  const estimate = computeEstimate(propertySqFt, serviceType, roofSlope, urgency);

  const handleProcessDeposit = (e) => {
    e.preventDefault();
    if (isProcessing || bookingConfirmed) return;
    setIsProcessing(true);

    const snapshot = {
      serviceType,
      ownerName,
      propertySqFt,
      roofSlope,
      min: estimate.min,
      max: estimate.max,
      selectedSlot,
      ownerAddress,
      urgency,
      cardLast4: cardNumber.slice(-4),
      ownerPhone,
    };

    depositTimerRef.current = setTimeout(() => {
      depositTimerRef.current = null;
      setIsProcessing(false);
      setBookingConfirmed(true);

      const pkgLabel =
        SERVICE_OPTIONS.find((o) => o.id === snapshot.serviceType)?.title || "Solar + Roof Hybrid";

      const newJob = {
        id: `JOB-${Math.floor(1000 + Math.random() * 9000)}`,
        customer: snapshot.ownerName,
        property: `${snapshot.propertySqFt.toLocaleString("en-US")} sq ft • ${snapshot.roofSlope} slope`,
        packageName: pkgLabel,
        estimate: `$${snapshot.min} – $${snapshot.max}`,
        depositStatus: "$50 Hold Paid",
        slot: snapshot.selectedSlot,
        summary: `${snapshot.ownerAddress}. Priority: ${snapshot.urgency}. Pre-authorized $50 inspection hold on card ending in ${snapshot.cardLast4}.`,
        smsLog: `SMS + WhatsApp sent to ${snapshot.ownerPhone}`,
        timestamp: "Just now",
      };

      setAdminBookings((prev) => [newJob, ...prev]);
    }, 700);
  };

  const extraLeads = adminBookings.length - 1;
  const totalLeads = 148 + extraLeads;
  const totalHolds = 2850 + extraLeads * 50;

  return (
    <>
      <div className="se-tabs-wrap">
        <div className="se-tabs" role="tablist" aria-label="Solar estimator views">
          <button
            id="se-tab-portal"
            type="button"
            role="tab"
            aria-selected={activeTab === "portal"}
            aria-controls="se-panel-portal"
            className={`se-tab ${activeTab === "portal" ? "active" : ""}`}
            onClick={() => setActiveTab("portal")}
          >
            Interactive Portal
          </button>
          <button
            id="se-tab-admin"
            type="button"
            role="tab"
            aria-selected={activeTab === "admin"}
            aria-controls="se-panel-admin"
            className={`se-tab ${activeTab === "admin" ? "active" : ""}`}
            onClick={() => setActiveTab("admin")}
          >
            <span>Admin Portal</span>
            <span className="se-tab-count">{adminBookings.length}</span>
          </button>
        </div>
      </div>

      {activeTab === "portal" && (
        <div
          id="se-panel-portal"
          role="tabpanel"
          aria-labelledby="se-tab-portal"
          className="se-grid"
        >
          <section className="se-panel">
            <div className="se-field">
              <div className="se-field-head">
                <span className="se-label">Property / Roof Area</span>
                <span className="se-value">{propertySqFt.toLocaleString("en-US")} sq ft</span>
              </div>
              <input
                type="range"
                min="800"
                max="6500"
                step="50"
                value={propertySqFt}
                onChange={(e) => setPropertySqFt(parseInt(e.target.value, 10))}
                className="se-range"
                aria-label="Property / Roof Area"
              />
            </div>

            <div className="se-field">
              <span className="se-label">Scope Package</span>
              <div className="se-options">
                {SERVICE_OPTIONS.map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    aria-pressed={serviceType === opt.id}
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
                    aria-pressed={roofSlope === opt.id}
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
                    aria-pressed={urgency === opt.id}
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

          <section className="se-panel">
            <div className="se-quote-box" aria-live="polite">
              <h2 className="se-quote-kicker" style={{ margin: 0 }}>Estimated Project Range</h2>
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
                    aria-pressed={selectedSlot === slot}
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
                <h2 className="se-label" style={{ margin: 0 }}>Inspection Reservation</h2>
                <span className="se-stripe-pill">Stripe • $50 Hold</span>
              </div>
              <p className="se-form-note">
                Temporary $50 hold reserves your field crew and is credited 100% toward the final invoice.
              </p>

              <input
                type="text"
                aria-label="Homeowner Name"
                placeholder="Homeowner Name"
                value={ownerName}
                onChange={(e) => setOwnerName(e.target.value)}
                className="se-input"
                required
              />
              <input
                type="tel"
                aria-label="Mobile for SMS or WhatsApp updates"
                placeholder="Mobile for SMS / WhatsApp updates"
                value={ownerPhone}
                onChange={(e) => setOwnerPhone(e.target.value)}
                className="se-input"
                required
              />
              <input
                type="text"
                aria-label="Property Address"
                placeholder="Property Address"
                value={ownerAddress}
                onChange={(e) => setOwnerAddress(e.target.value)}
                className="se-input"
                required
              />
              <input
                type="text"
                aria-label="Demo Card Number"
                placeholder="Card Number"
                value={cardNumber}
                onChange={(e) => setCardNumber(e.target.value)}
                autoComplete="off"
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
              <div className="se-confirmed" role="status" aria-live="polite">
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

      {activeTab === "admin" && (
        <div
          id="se-panel-admin"
          role="tabpanel"
          aria-labelledby="se-tab-admin"
          className="se-admin-wrap"
        >
          <div className="se-stats">
            <div className="se-stat">
              <span className="se-stat-lbl">Monthly Leads</span>
              <span className="se-stat-val">{totalLeads}</span>
            </div>
            <div className="se-stat">
              <span className="se-stat-lbl">Paid Holds</span>
              <span className="se-stat-val accent">${totalHolds.toLocaleString("en-US")}</span>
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

          <div className="se-table" aria-live="polite">
            <div className="se-table-head">
              <h2 className="se-table-title" style={{ margin: 0 }}>Field Dispatch &amp; Incoming Bookings</h2>
              <span className="se-live-pill">
                <span className="se-live-dot" aria-hidden="true" />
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
                    <span className="se-live-dot" aria-hidden="true" />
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
    </>
  );
}
