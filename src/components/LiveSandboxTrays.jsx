"use client";

import { useState, useRef, useEffect } from "react";

const WAVE_BARS = [
  { h: "10px", d: "0.00s" },
  { h: "18px", d: "0.12s" },
  { h: "28px", d: "0.24s" },
  { h: "16px", d: "0.08s" },
  { h: "32px", d: "0.30s" },
  { h: "22px", d: "0.18s" },
  { h: "34px", d: "0.05s" },
  { h: "20px", d: "0.28s" },
  { h: "26px", d: "0.14s" },
  { h: "14px", d: "0.22s" },
  { h: "10px", d: "0.10s" },
];

const SLOTS = ["10:30 AM", "2:00 PM", "4:15 PM"];

export function VoiceTray() {
  const [voiceActive, setVoiceActive] = useState(true);
  return (
    <div className="ls-tray">
      <button
        type="button"
        className={`ls-voice-stage ${voiceActive ? "is-active" : ""}`}
        aria-label="Toggle live voice waveform"
        aria-pressed={voiceActive}
        onClick={() => setVoiceActive((v) => !v)}
        style={{ background: "transparent", border: "none", padding: 0, width: "100%" }}
      >
        {WAVE_BARS.map((bar, idx) => (
          <span
            key={idx}
            className="ls-wave-bar"
            aria-hidden="true"
            style={{ "--h": bar.h, "--d": bar.d }}
          />
        ))}
      </button>
    </div>
  );
}

export function SolarTray() {
  const [solarKw, setSolarKw] = useState(8.4);
  const solarPrice = Math.round((solarKw * 2952.38) / 100) * 100;
  const solarPct = ((solarKw - 4) / (16 - 4)) * 100;

  return (
    <div className="ls-tray">
      <div className="ls-solar-panel">
        <div className="ls-solar-readout">
          <span className="ls-solar-lbl">Est. System Output</span>
          <span className="ls-solar-val">
            {solarKw.toFixed(1)} kW Array · ${solarPrice.toLocaleString("en-US")}
          </span>
        </div>
        <input
          type="range"
          className="ls-solar-slider"
          min="4.0"
          max="16.0"
          step="0.2"
          value={solarKw}
          onChange={(e) => setSolarKw(parseFloat(e.target.value))}
          aria-label="Estimated solar array output in kilowatts"
          aria-valuetext={`${solarKw.toFixed(1)} kilowatt array, $${solarPrice.toLocaleString("en-US")}`}
          style={{
            background: `linear-gradient(to right, var(--accent) 0%, var(--accent) ${solarPct}%, rgba(255,255,255,0.12) ${solarPct}%, rgba(255,255,255,0.12) 100%)`,
          }}
        />
      </div>
    </div>
  );
}

export function AestheticsTray() {
  const [selectedSlot, setSelectedSlot] = useState("2:00 PM");

  return (
    <div className="ls-tray">
      <div className="ls-slot-grid" role="group" aria-label="Available appointment slots">
        {SLOTS.map((slot) => (
          <button
            key={slot}
            type="button"
            onClick={() => setSelectedSlot(slot)}
            className={`ls-slot-btn ${selectedSlot === slot ? "is-selected" : ""}`}
            aria-pressed={selectedSlot === slot}
          >
            {slot}
          </button>
        ))}
      </div>
    </div>
  );
}

export function GuardrailTray() {
  const [guardrailPhase, setGuardrailPhase] = useState("idle");
  const timersRef = useRef([]);

  useEffect(() => {
    return () => {
      timersRef.current.forEach((id) => window.clearTimeout(id));
      timersRef.current = [];
    };
  }, []);

  const runGuardrailTest = () => {
    if (guardrailPhase === "inspecting") return;
    timersRef.current.forEach((id) => window.clearTimeout(id));
    timersRef.current = [];
    setGuardrailPhase("inspecting");
    const t1 = window.setTimeout(() => {
      setGuardrailPhase("blocked");
      const t2 = window.setTimeout(() => setGuardrailPhase("idle"), 1800);
      timersRef.current.push(t2);
    }, 650);
    timersRef.current.push(t1);
  };

  return (
    <div className="ls-tray">
      <button
        type="button"
        className="ls-guard-bar"
        aria-label="Run prompt injection test"
        onClick={runGuardrailTest}
        style={{ width: "100%", fontFamily: "inherit" }}
      >
        <div className="ls-guard-left">
          <svg
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="var(--accent)"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
            focusable="false"
          >
            <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
            <path d="m9 12 2 2 4-4" />
          </svg>
          <span>
            {guardrailPhase === "inspecting"
              ? "Testing prompt payload..."
              : "Injection Filter"}
          </span>
        </div>
        <span className="ls-guard-state" role="status" aria-live="polite">
          {guardrailPhase === "inspecting"
            ? "Inspecting"
            : guardrailPhase === "blocked"
            ? "Blocked · 0 Leaks"
            : "Sandboxed"}
        </span>
      </button>
    </div>
  );
}
