"use client";

import { useState, useEffect, useRef, useCallback } from "react";

const INITIAL_MESSAGES = [
  {
    id: "m-1",
    sender: "bot",
    time: "Just now",
    forStep: 1,
    text: "Hello! Welcome to Aura Aesthetics & MedSpa. I'm your clinical intake coordinator. Are you exploring preventative skin wellness, or are you looking for corrective resurfacing / injectable treatments?",
    options: [
      { label: "✨ Preventative Skin Wellness", value: "preventative" },
      { label: "💉 Injectables & Fillers", value: "injectables" },
      { label: "🔬 Corrective Laser / Resurfacing", value: "corrective_laser" },
    ],
  },
];

const INITIAL_CRM_DATA = {
  lead_id: "lead_aura_9482x",
  created_at: "2026-03-24T10:14:00.000Z",
  status: "QUALIFYING_IN_PROGRESS",
  lead_name: null,
  phone: null,
  treatment_interest: null,
  consultation_history: null,
  qualification_score: "Evaluating...",
  lead_tier: "UNRATED",
  calendar_sync_status: "AWAITING_SLOT_SELECTION",
  selected_slot: null,
  calendar_event_id: null,
  crm_destination: "GoHighLevel + HIPAA Webhook (Active)",
};

function CallTimer() {
  const [seconds, setSeconds] = useState(0);

  useEffect(() => {
    const id = setInterval(() => {
      setSeconds((s) => s + 1);
    }, 1000);
    return () => clearInterval(id);
  }, []);

  return <span className="sim-call-timer">00:{String(seconds).padStart(2, "0")}</span>;
}

export default function AestheticsDemoClient() {
  const [messages, setMessages] = useState(INITIAL_MESSAGES);
  const [inputVal, setInputVal] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [step, setStep] = useState(1);

  const [crmData, setCrmData] = useState(INITIAL_CRM_DATA);
  const [lastPayloadDiff, setLastPayloadDiff] = useState("lead_id, status");

  const [selectedSlot, setSelectedSlot] = useState(null);
  const [contactName, setContactName] = useState("");
  const [contactPhone, setContactPhone] = useState("");
  const [bookingConfirmed, setBookingConfirmed] = useState(false);

  const [callPhase, setCallPhase] = useState("idle");
  const [callScript, setCallScript] = useState("");

  const ringTimerRef = useRef(null);
  const ringIntervalRef = useRef(null);
  const fallbackEndTimerRef = useRef(null);
  const audioCtxRef = useRef(null);
  const timersRef = useRef(new Set());
  const msgSeqRef = useRef(2);
  const messagesBoxRef = useRef(null);

  const nextId = (prefix) => `${prefix}-${msgSeqRef.current++}`;

  const scheduleTimeout = useCallback((fn, delay) => {
    const id = setTimeout(() => {
      timersRef.current.delete(id);
      fn();
    }, delay);
    timersRef.current.add(id);
    return id;
  }, []);

  const clearScheduledTimeouts = useCallback(() => {
    timersRef.current.forEach((id) => clearTimeout(id));
    timersRef.current.clear();
  }, []);

  useEffect(() => {
    const el = messagesBoxRef.current;
    if (el) {
      el.scrollTo({ top: el.scrollHeight, behavior: "smooth" });
    }
  }, [messages, isTyping]);

  const stopDummyCall = useCallback((nextPhase = "idle") => {
    if (ringTimerRef.current) {
      clearTimeout(ringTimerRef.current);
      ringTimerRef.current = null;
    }
    if (ringIntervalRef.current) {
      clearInterval(ringIntervalRef.current);
      ringIntervalRef.current = null;
    }
    if (fallbackEndTimerRef.current) {
      clearTimeout(fallbackEndTimerRef.current);
      fallbackEndTimerRef.current = null;
    }
    if (audioCtxRef.current) {
      try {
        audioCtxRef.current.close();
      } catch {
        // Ignore close error on already-closed AudioContext
      }
      audioCtxRef.current = null;
    }
    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      window.speechSynthesis.cancel();
    }
    setCallPhase(nextPhase);
  }, []);

  const playRingBurst = useCallback(() => {
    try {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return;
      if (!audioCtxRef.current || audioCtxRef.current.state === "closed") {
        audioCtxRef.current = new AudioCtx();
      }
      const ctx = audioCtxRef.current;
      if (ctx.state === "suspended") ctx.resume();

      const now = ctx.currentTime;
      const gain = ctx.createGain();
      gain.gain.setValueAtTime(0.001, now);
      gain.gain.exponentialRampToValueAtTime(0.06, now + 0.04);
      gain.gain.setValueAtTime(0.06, now + 0.85);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.92);
      gain.connect(ctx.destination);

      [440, 480].forEach((freq) => {
        const osc = ctx.createOscillator();
        osc.type = "sine";
        osc.frequency.setValueAtTime(freq, now);
        osc.connect(gain);
        osc.start(now);
        osc.stop(now + 0.95);
      });
    } catch {
      // Audio playback blocked by browser policy
    }
  }, []);

  const pickBestVoice = () => {
    if (typeof window === "undefined" || !("speechSynthesis" in window)) return null;
    const all = window.speechSynthesis.getVoices();
    const preferred = [
      "Google US English",
      "Microsoft Aria Online (Natural)",
      "Microsoft Jenny Online (Natural)",
      "Samantha",
      "Daniel",
    ];
    for (const name of preferred) {
      const found = all.find((v) => v.name.includes(name));
      if (found) return found;
    }
    return all.find((v) => v.lang && v.lang.startsWith("en")) || all[0] || null;
  };

  const connectDummyCall = useCallback((scriptText) => {
    if (ringTimerRef.current) {
      clearTimeout(ringTimerRef.current);
      ringTimerRef.current = null;
    }
    if (ringIntervalRef.current) {
      clearInterval(ringIntervalRef.current);
      ringIntervalRef.current = null;
    }
    if (audioCtxRef.current) {
      try {
        audioCtxRef.current.close();
      } catch {
        // Ignore close error
      }
      audioCtxRef.current = null;
    }

    setCallPhase("connected");

    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      const synth = window.speechSynthesis;
      synth.cancel();

      const speakNow = () => {
        const utterance = new SpeechSynthesisUtterance(scriptText);
        const voice = pickBestVoice();
        if (voice) utterance.voice = voice;
        utterance.rate = 1.03;
        utterance.pitch = 1.0;
        utterance.onend = () => setCallPhase("ended");
        utterance.onerror = () => setCallPhase("ended");
        synth.speak(utterance);
      };

      if (synth.getVoices().length > 0) {
        speakNow();
      } else {
        const onVoices = () => {
          synth.removeEventListener("voiceschanged", onVoices);
          speakNow();
        };
        synth.addEventListener("voiceschanged", onVoices);
        fallbackEndTimerRef.current = setTimeout(() => {
          synth.removeEventListener("voiceschanged", onVoices);
          speakNow();
        }, 350);
      }
    } else {
      fallbackEndTimerRef.current = setTimeout(() => {
        setCallPhase("ended");
      }, 6000);
    }
  }, []);

  const startDummyConfirmationCall = useCallback(
    (name, treatment, slot) => {
      stopDummyCall("ringing");
      const script = `Hello ${name}. This is Aesthetics and Clinic calling to confirm your ${treatment || "aesthetic consultation"} appointment on ${slot?.day || "your selected day"} at ${slot?.time || "your selected time"} with ${slot?.provider || "Dr. Aris"}. Your calendar invite has been synced. We look forward to seeing you. Goodbye!`;
      setCallScript(script);

      playRingBurst();
      ringIntervalRef.current = setInterval(playRingBurst, 1400);
      ringTimerRef.current = setTimeout(() => {
        connectDummyCall(script);
      }, 2600);
    },
    [stopDummyCall, playRingBurst, connectDummyCall]
  );

  useEffect(() => {
    const onVisibility = () => {
      if (document.hidden) stopDummyCall("idle");
    };
    document.addEventListener("visibilitychange", onVisibility);
    return () => {
      document.removeEventListener("visibilitychange", onVisibility);
      clearScheduledTimeouts();
      stopDummyCall("idle");
    };
  }, [clearScheduledTimeouts, stopDummyCall]);

  useEffect(() => {
    if (callPhase === "idle") return;
    const onKeyDown = (e) => {
      if (e.key === "Escape") stopDummyCall("idle");
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [callPhase, stopDummyCall]);

  const handleSelectOption = (option) => {
    if (isTyping) return;

    if (step === 1) {
      const userMsg = {
        id: nextId("u"),
        sender: "user",
        time: "Just now",
        text: option.label,
      };
      setMessages((prev) => [...prev, userMsg]);
      setIsTyping(true);

      setCrmData((prev) => ({
        ...prev,
        created_at: new Date().toISOString(),
        status: "INTAKE_STAGE_1_COMPLETE",
        treatment_interest: option.label.replace(/^[^\w]+/, "").trim(),
        qualification_score: "78 / 100 (High-Ticket Candidate)",
        lead_tier: "TIER_A_AESTHETICS",
      }));
      setLastPayloadDiff("treatment_interest, qualification_score, lead_tier");

      scheduleTimeout(() => {
        setIsTyping(false);
        setStep(2);
        setMessages((prev) => [
          ...prev,
          {
            id: nextId("b"),
            sender: "bot",
            time: "Just now",
            forStep: 2,
            text: "Got it! That helps our clinical team tailor the protocol. Have you had a private aesthetic consultation or treatment with us in the past 6 months?",
            options: [
              { label: "No, this is my first time visiting", value: "new_client" },
              { label: "Yes, returning patient (under 6 mos)", value: "returning_recent" },
              { label: "Yes, but it's been over a year", value: "returning_lapsed" },
            ],
          },
        ]);
      }, 700);
    } else if (step === 2) {
      const userMsg = {
        id: nextId("u"),
        sender: "user",
        time: "Just now",
        text: option.label,
      };
      setMessages((prev) => [...prev, userMsg]);
      setIsTyping(true);

      setCrmData((prev) => ({
        ...prev,
        status: "QUALIFIED_READY_TO_BOOK",
        consultation_history: option.label,
        qualification_score: "94 / 100 (Instant Triage Priority)",
        calendar_sync_status: "LIVE_SLOTS_PULLED",
      }));
      setLastPayloadDiff("consultation_history, qualification_score, calendar_sync_status");

      scheduleTimeout(() => {
        setIsTyping(false);
        setStep(3);
        setMessages((prev) => [
          ...prev,
          {
            id: nextId("b"),
            sender: "bot",
            time: "Just now",
            text: "Perfect. I just queried Dr. Aris's live clinical calendar. Here are the 3 priority evaluation slots available this week, pick whichever works best for you:",
            isSlots: true,
            slots: [
              { id: "slot-1", day: "Tomorrow (Tuesday)", time: "10:30 AM EST", provider: "Dr. Aris (Suite 3)" },
              { id: "slot-2", day: "Wednesday", time: "2:15 PM EST", provider: "Dr. Aris (Suite 3)" },
              { id: "slot-3", day: "Thursday", time: "4:00 PM EST", provider: "Dr. Aris (Suite 3)" },
            ],
          },
        ]);
      }, 750);
    }
  };

  const handleSlotPick = (slot) => {
    if (isTyping || selectedSlot) return;
    setSelectedSlot(slot);
    setStep(4);

    const userMsg = {
      id: nextId("u"),
      sender: "user",
      time: "Just now",
      text: `Selected: ${slot.day} at ${slot.time}`,
    };
    setMessages((prev) => [...prev, userMsg]);
    setIsTyping(true);

    const eventId = `cal_evt_${(104820 + msgSeqRef.current++).toString(36)}`;
    setCrmData((prev) => ({
      ...prev,
      selected_slot: `${slot.day} - ${slot.time}`,
      calendar_event_id: eventId,
      calendar_sync_status: "SLOT_HELD_10_MIN_RESERVATION",
    }));
    setLastPayloadDiff("selected_slot, calendar_event_id, calendar_sync_status");

    scheduleTimeout(() => {
      setIsTyping(false);
      setMessages((prev) => [
        ...prev,
        {
          id: nextId("b"),
          sender: "bot",
          time: "Just now",
          text: `Awesome, that slot is reserved for 10 minutes. What's the best full name and mobile number to dispatch the instant calendar invite and SMS confirmation to?`,
          isContactForm: true,
        },
      ]);
    }, 650);
  };

  const handleConfirmBooking = (e) => {
    e.preventDefault();
    if (isTyping || bookingConfirmed || !contactName.trim() || !contactPhone.trim()) return;

    const trimmedName = contactName.trim();
    const trimmedPhone = contactPhone.trim();
    const treatmentInterest = crmData.treatment_interest;
    const slotSnapshot = selectedSlot;

    setBookingConfirmed(true);
    setStep(5);

    const userMsg = {
      id: nextId("u"),
      sender: "user",
      time: "Just now",
      text: `${trimmedName} (${trimmedPhone})`,
    };
    setMessages((prev) => [...prev, userMsg]);
    setIsTyping(true);

    const confirmedEventId = crmData.calendar_event_id || `cal_evt_${(104820 + msgSeqRef.current++).toString(36)}`;
    setCrmData((prev) => ({
      ...prev,
      status: "APPOINTMENT_CONFIRMED_GHL_SYNCED",
      lead_name: trimmedName,
      phone: trimmedPhone,
      calendar_event_id: confirmedEventId,
      calendar_sync_status: "SYNCED_2WAY_CALENDAR_ACTIVE",
      qualification_score: "98 / 100 (Booked Patient)",
    }));
    setLastPayloadDiff("status, lead_name, phone, calendar_sync_status, qualification_score");

    scheduleTimeout(() => {
      setIsTyping(false);
      setMessages((prev) => [
        ...prev,
        {
          id: nextId("b"),
          sender: "bot",
          time: "Just now",
          text: `🎉 You're all set, ${trimmedName}! Your appointment with Dr. Aris is confirmed for ${slotSnapshot?.day} at ${slotSnapshot?.time}. An SMS confirmation has been dispatched with digital clinic intake instructions.`,
          isSuccessCard: true,
        },
      ]);
      startDummyConfirmationCall(trimmedName, treatmentInterest, slotSnapshot);
    }, 800);
  };

  const handleCustomSend = (e) => {
    e.preventDefault();
    if (isTyping || !inputVal.trim()) return;

    const userText = inputVal.trim();
    setInputVal("");
    setMessages((prev) => [
      ...prev,
      { id: nextId("u"), sender: "user", time: "Just now", text: userText },
    ]);
    setIsTyping(true);

    scheduleTimeout(() => {
      setIsTyping(false);
      setMessages((prev) => [
        ...prev,
        {
          id: nextId("b"),
          sender: "bot",
          time: "Just now",
          text: "I've logged that clinical note directly into your triage profile. Please select an option above or pick a time slot below to lock in your consultation.",
        },
      ]);
    }, 600);
  };

  const handleReset = () => {
    clearScheduledTimeouts();
    stopDummyCall("idle");
    setStep(1);
    setSelectedSlot(null);
    setContactName("");
    setContactPhone("");
    setBookingConfirmed(false);
    setIsTyping(false);
    setCrmData({
      ...INITIAL_CRM_DATA,
      lead_id: `lead_aura_${Math.floor(1000 + Math.random() * 9000)}x`,
      created_at: new Date().toISOString(),
    });
    setLastPayloadDiff("lead_id, status");
    setMessages(INITIAL_MESSAGES);
  };

  return (
    <>
      <div className="demo-split-stage">
        <div className="chat-sim-container">
          <div className="chat-sim-header">
            <div className="chat-clinic-info">
              <div className="clinic-avatar" aria-hidden="true">A</div>
              <div className="clinic-text">
                <h2>Aura Aesthetics &amp; MedSpa</h2>
                <div className="clinic-status">
                  <span className="clinic-dot" aria-hidden="true" />
                  <span>Live Clinical Intake AI • Online</span>
                </div>
              </div>
            </div>
            <div className="chat-header-actions">
              <button
                type="button"
                className="chat-reset-btn"
                onClick={handleReset}
                title="Reset demo back to beginning"
              >
                <span aria-hidden="true">↻</span> Reset Demo
              </button>
            </div>
          </div>

          <div
            ref={messagesBoxRef}
            className="chat-sim-messages"
            role="log"
            aria-live="polite"
            aria-label="Clinical intake chat messages"
          >
            {messages.map((m) => (
              <div key={m.id} className={`msg-row ${m.sender}`}>
                <span className="msg-meta">
                  {m.sender === "bot" ? "Clinical Coordinator" : "Visitor"} • {m.time}
                </span>
                <div className="msg-bubble">{m.text}</div>

                {m.options && m.forStep === step && !isTyping && (
                  <div className="chat-options-group">
                    {m.options.map((opt) => (
                      <button
                        key={opt.value}
                        type="button"
                        className="chat-option-btn"
                        onClick={() => handleSelectOption(opt)}
                      >
                        <span>{opt.label}</span>
                        <span style={{ color: "#ff4533" }} aria-hidden="true">→</span>
                      </button>
                    ))}
                  </div>
                )}

                {m.isSlots && !selectedSlot && (
                  <div className="slots-card-wrap">
                    {m.slots.map((s) => (
                      <button
                        key={s.id}
                        type="button"
                        className="slot-chip"
                        onClick={() => handleSlotPick(s)}
                      >
                        <div className="slot-left">
                          <span className="slot-day">{s.day}</span>
                          <span className="slot-provider">{s.provider}</span>
                        </div>
                        <span className="slot-time-badge">{s.time}</span>
                      </button>
                    ))}
                  </div>
                )}

                {m.isContactForm && !bookingConfirmed && (
                  <form onSubmit={handleConfirmBooking} className="inline-booking-form">
                    <input
                      type="text"
                      aria-label="Your Full Name"
                      placeholder="Your Full Name (e.g. Sarah Jenkins)"
                      value={contactName}
                      maxLength={50}
                      onChange={(e) => setContactName(e.target.value.slice(0, 50))}
                      required
                    />
                    <input
                      type="tel"
                      aria-label="Mobile Phone"
                      placeholder="Mobile Phone (for SMS calendar invite)"
                      value={contactPhone}
                      onChange={(e) => setContactPhone(e.target.value)}
                      required
                    />
                    <button type="submit" className="inline-confirm-btn">
                      Lock In Appointment &amp; Sync to Calendar →
                    </button>
                  </form>
                )}

                {m.isSuccessCard && (
                  <div className="success-card">
                    <div className="success-title">
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true">
                        <polyline points="20 6 9 17 4 12" />
                      </svg>
                      <span>Calendar Synced • 2-Way GHL Sync Complete</span>
                    </div>
                    <div className="success-sub">
                      Event ID <strong>{crmData.calendar_event_id}</strong> pushed to Dr. Aris&apos;s active scheduling buffer.
                    </div>
                  </div>
                )}
              </div>
            ))}

            {isTyping && (
              <div className="typing-indicator" role="status" aria-live="polite" aria-label="Clinical coordinator is typing">
                <div className="typing-dot" aria-hidden="true" />
                <div className="typing-dot" aria-hidden="true" />
                <div className="typing-dot" aria-hidden="true" />
              </div>
            )}
          </div>

          <form onSubmit={handleCustomSend} className="chat-sim-input-row">
            <input
              type="text"
              className="chat-sim-input"
              aria-label="Type a clinical question or reply"
              placeholder="Type a clinical question or reply..."
              value={inputVal}
              onChange={(e) => setInputVal(e.target.value)}
            />
            <button type="submit" className="chat-sim-send-btn">
              Send
            </button>
          </form>
        </div>

        <div className="crm-debugger-container">
          <div className="crm-debugger-header">
            <div className="crm-header-left">
              <div className="crm-window-dots" aria-hidden="true">
                <span className="crm-wdot" style={{ background: "#ff5f56" }} />
                <span className="crm-wdot" style={{ background: "#ffbd2e" }} />
                <span className="crm-wdot" style={{ background: "#27c93f" }} />
              </div>
              <span className="crm-title">Split-Screen CRM Telemetry &amp; Sync</span>
            </div>
          </div>

          <div className="crm-metrics-strip" aria-live="polite">
            <div className="crm-metric-col">
              <span className="crm-m-label">Qualification Score</span>
              <span className="crm-m-value" style={{ color: "#22c55e" }}>
                {crmData.qualification_score}
              </span>
            </div>
            <div className="crm-metric-col">
              <span className="crm-m-label">Lead Tier</span>
              <span className="crm-m-value" style={{ color: "#38bdf8" }}>
                {crmData.lead_tier}
              </span>
            </div>
            <div className="crm-metric-col">
              <span className="crm-m-label">Updated Fields</span>
              <span className="crm-m-value" style={{ color: "#ff4533", fontSize: "11px", fontFamily: "monospace" }}>
                {lastPayloadDiff}
              </span>
            </div>
          </div>

          <div className="crm-json-body">
            <pre style={{ margin: 0 }}>
              {`{\n`}
              {`  `}<span className="json-key">&quot;system_event&quot;</span>: <span className="json-string">&quot;CRM_REALTIME_INGEST&quot;</span>,{`\n`}
              {`  `}<span className="json-key">&quot;lead_id&quot;</span>: <span className="json-string">&quot;{crmData.lead_id}&quot;</span>,{`\n`}
              {`  `}<span className="json-key">&quot;created_at&quot;</span>: <span className="json-string">&quot;{crmData.created_at}&quot;</span>,{`\n`}
              {`  `}<span className="json-key">&quot;status&quot;</span>: <span className="json-string" style={{ color: crmData.status.includes("CONFIRMED") ? "#34d399" : "#ffbd2e" }}>&quot;{crmData.status}&quot;</span>,{`\n`}
              {`  `}<span className="json-key">&quot;lead_name&quot;</span>: {crmData.lead_name ? <span className="json-string">&quot;{crmData.lead_name}&quot;</span> : <span className="json-null">null</span>},{`\n`}
              {`  `}<span className="json-key">&quot;phone&quot;</span>: {crmData.phone ? <span className="json-string">&quot;{crmData.phone}&quot;</span> : <span className="json-null">null</span>},{`\n`}
              {`  `}<span className="json-key">&quot;treatment_interest&quot;</span>: {crmData.treatment_interest ? <span className="json-string">&quot;{crmData.treatment_interest}&quot;</span> : <span className="json-null">null</span>},{`\n`}
              {`  `}<span className="json-key">&quot;consultation_history&quot;</span>: {crmData.consultation_history ? <span className="json-string">&quot;{crmData.consultation_history}&quot;</span> : <span className="json-null">null</span>},{`\n`}
              {`  `}<span className="json-key">&quot;qualification_score&quot;</span>: <span className="json-string">&quot;{crmData.qualification_score}&quot;</span>,{`\n`}
              {`  `}<span className="json-key">&quot;lead_tier&quot;</span>: <span className="json-string">&quot;{crmData.lead_tier}&quot;</span>,{`\n`}
              {`  `}<span className="json-key">&quot;calendar_sync_status&quot;</span>: <span className="json-string">&quot;{crmData.calendar_sync_status}&quot;</span>,{`\n`}
              {`  `}<span className="json-key">&quot;selected_slot&quot;</span>: {crmData.selected_slot ? <span className="json-string">&quot;{crmData.selected_slot}&quot;</span> : <span className="json-null">null</span>},{`\n`}
              {`  `}<span className="json-key">&quot;calendar_event_id&quot;</span>: {crmData.calendar_event_id ? <span className="json-string">&quot;{crmData.calendar_event_id}&quot;</span> : <span className="json-null">null</span>},{`\n`}
              {`  `}<span className="json-key">&quot;crm_destination&quot;</span>: <span className="json-string">&quot;{crmData.crm_destination}&quot;</span>,{`\n`}
              {`  `}<span className="json-key">&quot;zero_click_booking&quot;</span>: <span style={{ color: "#38bdf8" }}>true</span>{`\n`}
              {`}`}
            </pre>
          </div>
        </div>
      </div>

      {callPhase !== "idle" && (
        <div
          className="sim-call-card"
          role="dialog"
          aria-modal="false"
          aria-labelledby="sim-call-heading"
        >
          <div className="sim-call-top">
            <div className="sim-call-id">
              <div className={`sim-call-icon ${callPhase === "ringing" ? "ringing" : ""}`}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                </svg>
              </div>
              <div>
                <div id="sim-call-heading" className="sim-call-name">Aesthetics &amp; Clinic AI</div>
                <div className="sim-call-sub" role="status" aria-live="polite">
                  {callPhase === "ringing"
                    ? `Ringing ${contactPhone}...`
                    : callPhase === "connected"
                      ? "Connected • Reading Confirmation"
                      : "Confirmation Call Completed"}
                </div>
              </div>
            </div>
            {callPhase === "connected" && <CallTimer />}
          </div>

          {callPhase === "connected" && callScript && (
            <div className="sim-call-caption" aria-live="polite">{callScript}</div>
          )}

          <div className="sim-call-actions">
            {callPhase === "ringing" && (
              <>
                <button
                  type="button"
                  className="sim-call-btn primary"
                  onClick={() => connectDummyCall(callScript)}
                >
                  Answer Now
                </button>
                <button
                  type="button"
                  className="sim-call-btn danger"
                  onClick={() => stopDummyCall("idle")}
                >
                  Decline
                </button>
              </>
            )}
            {callPhase === "connected" && (
              <button
                type="button"
                className="sim-call-btn danger"
                onClick={() => stopDummyCall("ended")}
              >
                End Call
              </button>
            )}
            {callPhase === "ended" && (
              <>
                <button
                  type="button"
                  className="sim-call-btn primary"
                  onClick={() =>
                    startDummyConfirmationCall(
                      contactName,
                      crmData.treatment_interest,
                      selectedSlot
                    )
                  }
                >
                  Replay Call
                </button>
                <button
                  type="button"
                  className="sim-call-btn"
                  onClick={() => stopDummyCall("idle")}
                >
                  Dismiss
                </button>
              </>
            )}
          </div>
        </div>
      )}
    </>
  );
}
