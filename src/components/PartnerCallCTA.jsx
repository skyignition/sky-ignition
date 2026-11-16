"use client";

import { useState } from "react";

const DAYS = [
  { label: "Tue", date: "Nov 18" },
  { label: "Wed", date: "Nov 19" },
  { label: "Thu", date: "Nov 20" },
  { label: "Fri", date: "Nov 21" },
];

const SLOTS = ["10:00 AM", "11:30 AM", "2:00 PM", "4:15 PM"];

export default function PartnerCallCTA() {
  const [selectedDay, setSelectedDay] = useState(0);
  const [selectedSlot, setSelectedSlot] = useState("11:30 AM");
  const [agencyEmail, setAgencyEmail] = useState("");
  const [booked, setBooked] = useState(false);

  const handleBook = (e) => {
    e.preventDefault();
    if (!agencyEmail.trim()) return;
    setBooked(true);
  };

  return (
    <section className="cta-split-section" id="contact">
      <style
        dangerouslySetInnerHTML={{
          __html: `
            .cta-split-section {
              padding: 72px 0 40px;
              background: #000000;
              font-family: var(--font-main), 'Satoshi', sans-serif;
              position: relative;
              overflow: hidden;
            }
            .cta-split-wrap {
              max-width: 1180px;
              margin: 0 auto;
              padding: 0 24px;
              position: relative;
              z-index: 2;
            }
            .cta-split-card {
              background: radial-gradient(520px 320px at 0% 0%, rgba(255, 69, 51, 0.14) 0%, rgba(16, 16, 20, 0.5) 60%, transparent 100%), #0a0a0c;
              border: 1px solid rgba(255, 255, 255, 0.1);
              border-radius: 28px;
              padding: 48px 44px;
              display: grid;
              grid-template-columns: 1.05fr 0.95fr;
              gap: 44px;
              align-items: center;
              box-shadow: 0 24px 64px rgba(0, 0, 0, 0.65), inset 0 1px 0 rgba(255, 255, 255, 0.08);
            }
            .cta-left-col {
              display: flex;
              flex-direction: column;
              align-items: flex-start;
              text-align: left;
            }
            .cta-left-col .badge {
              margin-bottom: 18px;
            }
            .cta-split-h2 {
              font-family: var(--font-main), 'Satoshi', sans-serif;
              font-size: clamp(30px, 3.8vw, 46px);
              font-weight: 500;
              letter-spacing: -0.03em;
              line-height: 1.14;
              color: #ffffff;
              margin: 0 0 20px 0;
            }
            .cta-split-h2 .serif {
              font-family: var(--font-serif), 'Instrument Serif', serif;
              font-style: italic;
              font-weight: 400;
            }
            .cta-split-copy {
              font-size: 15.5px;
              line-height: 1.68;
              color: rgba(255, 255, 255, 0.68);
              margin: 0 0 14px 0;
            }
            .cta-signoff-box {
              margin-top: 22px;
              padding-top: 20px;
              border-top: 1px solid rgba(255, 255, 255, 0.1);
              width: 100%;
              display: flex;
              flex-direction: column;
              gap: 10px;
            }
            .cta-signoff-label {
              font-family: monospace;
              font-size: 11px;
              font-weight: 700;
              letter-spacing: 0.08em;
              text-transform: uppercase;
              color: #ff4533;
              margin-bottom: 2px;
            }
            .cta-founder-row {
              display: flex;
              align-items: center;
              gap: 10px;
              font-size: 14.5px;
              color: rgba(255, 255, 255, 0.72);
            }
            .cta-founder-row strong {
              color: #ffffff;
              font-weight: 600;
            }
            .cta-founder-dot {
              width: 6px;
              height: 6px;
              border-radius: 50%;
              background: #ff4533;
              flex-shrink: 0;
            }

            /* Right Column: Embedded 15-Minute Calendar Widget */
            .cal-embed-shell {
              background: #0f0f12;
              border: 1px solid rgba(255, 255, 255, 0.12);
              border-radius: 20px;
              padding: 26px 24px;
              box-shadow: 0 18px 42px rgba(0, 0, 0, 0.65);
            }
            .cal-header {
              display: flex;
              align-items: center;
              justify-content: space-between;
              padding-bottom: 16px;
              border-bottom: 1px solid rgba(255, 255, 255, 0.08);
              margin-bottom: 18px;
            }
            .cal-title {
              font-size: 16.5px;
              font-weight: 600;
              color: #ffffff;
              margin: 0 0 4px 0;
            }
            .cal-meta {
              font-size: 12.5px;
              color: rgba(255, 255, 255, 0.55);
              display: flex;
              align-items: center;
              gap: 12px;
            }
            .cal-duration-pill {
              font-family: monospace;
              font-size: 11px;
              font-weight: 700;
              color: #22c55e;
              background: rgba(34, 197, 94, 0.12);
              border: 1px solid rgba(34, 197, 94, 0.3);
              padding: 4px 10px;
              border-radius: 999px;
              white-space: nowrap;
            }
            .cal-section-label {
              font-size: 11.5px;
              font-weight: 600;
              text-transform: uppercase;
              letter-spacing: 0.06em;
              color: rgba(255, 255, 255, 0.45);
              margin-bottom: 10px;
            }
            .cal-days-grid {
              display: grid;
              grid-template-columns: repeat(4, 1fr);
              gap: 8px;
              margin-bottom: 18px;
            }
            .cal-day-btn {
              background: rgba(255, 255, 255, 0.03);
              border: 1px solid rgba(255, 255, 255, 0.09);
              border-radius: 10px;
              padding: 10px 6px;
              display: flex;
              flex-direction: column;
              align-items: center;
              gap: 2px;
              cursor: pointer;
              color: rgba(255, 255, 255, 0.72);
              transition: all 0.18s ease;
            }
            .cal-day-btn:hover {
              border-color: rgba(255, 255, 255, 0.22);
              color: #ffffff;
            }
            .cal-day-btn.active {
              background: rgba(255, 69, 51, 0.14);
              border-color: #ff4533;
              color: #ffffff;
            }
            .cal-day-name {
              font-size: 11px;
              opacity: 0.7;
            }
            .cal-day-num {
              font-size: 13px;
              font-weight: 600;
            }
            .cal-slots-grid {
              display: grid;
              grid-template-columns: repeat(2, 1fr);
              gap: 8px;
              margin-bottom: 18px;
            }
            .cal-slot-btn {
              background: rgba(255, 255, 255, 0.03);
              border: 1px solid rgba(255, 255, 255, 0.09);
              border-radius: 10px;
              padding: 9px 10px;
              font-size: 13px;
              font-weight: 500;
              color: rgba(255, 255, 255, 0.78);
              cursor: pointer;
              transition: all 0.18s ease;
            }
            .cal-slot-btn:hover {
              border-color: rgba(255, 255, 255, 0.22);
              color: #ffffff;
            }
            .cal-slot-btn.active {
              background: #ff4533;
              border-color: #ff4533;
              color: #ffffff;
              font-weight: 600;
            }
            .cal-form {
              display: flex;
              flex-direction: column;
              gap: 10px;
            }
            .cal-email-input {
              width: 100%;
              background: rgba(255, 255, 255, 0.04);
              border: 1px solid rgba(255, 255, 255, 0.12);
              border-radius: 10px;
              padding: 11px 14px;
              color: #ffffff;
              font-size: 13.5px;
              outline: none;
              transition: border-color 0.2s ease;
            }
            .cal-email-input:focus {
              border-color: #ff4533;
            }
            .cal-submit-btn {
              width: 100%;
              background: #ff4533;
              border: none;
              border-radius: 10px;
              padding: 12px 18px;
              color: #ffffff;
              font-size: 14px;
              font-weight: 600;
              cursor: pointer;
              transition: background 0.2s ease, transform 0.15s ease;
            }
            .cal-submit-btn:hover {
              background: #ff5b4a;
            }
            .cal-confirmed-box {
              text-align: center;
              padding: 28px 14px;
              display: flex;
              flex-direction: column;
              align-items: center;
              gap: 10px;
            }
            .cal-confirmed-icon {
              width: 48px;
              height: 48px;
              border-radius: 50%;
              background: rgba(34, 197, 94, 0.15);
              border: 1px solid rgba(34, 197, 94, 0.35);
              color: #22c55e;
              display: flex;
              align-items: center;
              justify-content: center;
              margin-bottom: 4px;
            }
            .cal-reset-link {
              background: transparent;
              border: none;
              color: #ff4533;
              font-size: 12.5px;
              font-weight: 600;
              cursor: pointer;
              margin-top: 6px;
              text-decoration: underline;
            }

            @media (max-width: 960px) {
              .cta-split-card {
                grid-template-columns: 1fr;
                padding: 36px 28px;
                gap: 32px;
              }
            }
            @media (max-width: 640px) {
              .cta-split-section {
                padding: 44px 0 28px;
              }
              .cta-split-wrap {
                padding: 0 16px;
              }
              .cta-split-card {
                padding: 26px 18px;
                border-radius: 20px;
                gap: 26px;
              }
              .cta-split-h2 {
                font-size: 28px;
              }
              .cta-split-copy {
                font-size: 14px;
              }
              .cal-embed-shell {
                padding: 20px 16px;
                border-radius: 16px;
              }
            }
          `,
        }}
      />

      <div className="cta-split-wrap">
        <div className="cta-split-card">
          {/* Left Column: Personal Note + Founder Sign-off */}
          <div className="cta-left-col">
            <span className="badge">PARTNER INTRO CALL</span>
            <h2 className="cta-split-h2">
              Ready to Clear Your{" "}
              <span className="serif">Fulfillment Backlog?</span>
            </h2>
            <p className="cta-split-copy">
              Whether you have a client project sitting on your desk right now or you want a reliable tech partner in your back pocket before your next sales call, let’s chat for 15 minutes.
            </p>
            <p className="cta-split-copy">
              No hard pitches—we’ll walk you through our live builds, hand over our wholesale rate sheet, and set up your first risk-free test project.
            </p>

            <div className="cta-signoff-box">
              <div className="cta-signoff-label">Founder Sign-off</div>
              <div className="cta-founder-row">
                <span className="cta-founder-dot" />
                <span>
                  <strong>Faizan Khan</strong> — Client Operations &amp; Partnerships
                </span>
              </div>
              <div className="cta-founder-row">
                <span className="cta-founder-dot" />
                <span>
                  <strong>Talha</strong> — Head of Engineering &amp; Systems
                </span>
              </div>
            </div>
          </div>

          {/* Right Column: Embedded 15-Minute "Agency Partner Intro" Calendar */}
          <div className="cal-embed-shell">
            <div className="cal-header">
              <div>
                <h3 className="cal-title">Agency Partner Intro</h3>
                <div className="cal-meta">
                  <span>Google Meet / Zoom</span>
                  <span>•</span>
                  <span>Faizan &amp; Talha</span>
                </div>
              </div>
              <span className="cal-duration-pill">15 Min</span>
            </div>

            {booked ? (
              <div className="cal-confirmed-box">
                <div className="cal-confirmed-icon">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                </div>
                <div style={{ fontSize: "17px", fontWeight: 600, color: "#fff" }}>
                  Partner Intro Requested
                </div>
                <div style={{ fontSize: "13.5px", color: "rgba(255,255,255,0.68)", lineHeight: 1.55 }}>
                  Calendar invite for <strong>{DAYS[selectedDay].label}, {DAYS[selectedDay].date} at {selectedSlot}</strong> will be sent to <strong>{agencyEmail}</strong>.
                </div>
                <button
                  type="button"
                  className="cal-reset-link"
                  onClick={() => setBooked(false)}
                >
                  Pick a different time
                </button>
              </div>
            ) : (
              <form onSubmit={handleBook} className="cal-form">
                <div>
                  <div className="cal-section-label">1. Select a Day</div>
                  <div className="cal-days-grid">
                    {DAYS.map((d, idx) => (
                      <button
                        type="button"
                        key={d.date}
                        className={`cal-day-btn ${selectedDay === idx ? "active" : ""}`}
                        onClick={() => setSelectedDay(idx)}
                      >
                        <span className="cal-day-name">{d.label}</span>
                        <span className="cal-day-num">{d.date}</span>
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <div className="cal-section-label">2. Select a Time (EST)</div>
                  <div className="cal-slots-grid">
                    {SLOTS.map((slot) => (
                      <button
                        type="button"
                        key={slot}
                        className={`cal-slot-btn ${selectedSlot === slot ? "active" : ""}`}
                        onClick={() => setSelectedSlot(slot)}
                      >
                        {slot}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <div className="cal-section-label">3. Your Agency Email</div>
                  <input
                    type="email"
                    required
                    value={agencyEmail}
                    onChange={(e) => setAgencyEmail(e.target.value)}
                    placeholder="founder@youragency.com"
                    className="cal-email-input"
                  />
                </div>

                <button type="submit" className="cal-submit-btn">
                  Confirm 15-Min Intro ({DAYS[selectedDay].date} • {selectedSlot})
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
