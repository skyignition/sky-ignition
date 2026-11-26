"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function AuraAestheticsDemoPage() {
  const [messages, setMessages] = useState([
    {
      id: "m-1",
      sender: "bot",
      time: "Just now",
      text: "Hello! Welcome to Aura Aesthetics & MedSpa. I'm your clinical intake coordinator. Are you exploring preventative skin wellness, or are you looking for corrective resurfacing / injectable treatments?",
      options: [
        { label: "✨ Preventative Skin Wellness", value: "preventative" },
        { label: "💉 Injectables & Fillers", value: "injectables" },
        { label: "🔬 Corrective Laser / Resurfacing", value: "corrective_laser" },
      ],
    },
  ]);

  const [inputVal, setInputVal] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [step, setStep] = useState(1); // 1: goal, 2: past consult history, 3: select time slot, 4: contact details, 5: confirmed

  // Live CRM State for Split-Screen Debugger
  const [crmData, setCrmData] = useState({
    lead_id: "lead_aura_9482x",
    created_at: "2026-03-24T10:14:00.000Z",
    status: "QUALIFYING_IN_PROGRESS",
    lead_name: null,
    phone: null,
    treatment_interest: null,
    consultation_history: null,
    qualification_score: "Evaluating...",
    lead_tier: "UNRATED",
    urgency_window: "Within 72 Hours",
    calendar_sync_status: "AWAITING_SLOT_SELECTION",
    selected_slot: null,
    calendar_event_id: null,
    crm_destination: "GoHighLevel + HIPAA Webhook (Active)",
    latency_ms: "24ms",
  });

  const [lastPayloadDiff, setLastPayloadDiff] = useState("lead_id, status");

  const [selectedSlot, setSelectedSlot] = useState(null);
  const [contactName, setContactName] = useState("");
  const [contactPhone, setContactPhone] = useState("");
  const [bookingConfirmed, setBookingConfirmed] = useState(false);

  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping]);

  useEffect(() => {
    setCrmData((prev) => ({
      ...prev,
      created_at: new Date().toISOString(),
    }));
  }, []);

  // Handle Option selection
  const handleSelectOption = (option) => {
    if (step === 1) {
      // User picked treatment goal
      const userMsg = {
        id: `u-${Date.now()}`,
        sender: "user",
        time: "Just now",
        text: option.label,
      };
      setMessages((prev) => [...prev, userMsg]);
      setIsTyping(true);

      setCrmData((prev) => ({
        ...prev,
        status: "INTAKE_STAGE_1_COMPLETE",
        treatment_interest: option.label.replace(/^[^\w]+/, "").trim(),
        qualification_score: "78 / 100 (High-Ticket Candidate)",
        lead_tier: "TIER_A_AESTHETICS",
      }));
      setLastPayloadDiff("treatment_interest, qualification_score, lead_tier");

      setTimeout(() => {
        setIsTyping(false);
        setStep(2);
        setMessages((prev) => [
          ...prev,
          {
            id: `b-${Date.now()}`,
            sender: "bot",
            time: "Just now",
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
      // User picked consult history
      const userMsg = {
        id: `u-${Date.now()}`,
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

      setTimeout(() => {
        setIsTyping(false);
        setStep(3);
        setMessages((prev) => [
          ...prev,
          {
            id: `b-${Date.now()}`,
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

  // Handle Slot Click
  const handleSlotPick = (slot) => {
    setSelectedSlot(slot);
    setStep(4);

    const userMsg = {
      id: `u-${Date.now()}`,
      sender: "user",
      time: "Just now",
      text: `Selected: ${slot.day} at ${slot.time}`,
    };
    setMessages((prev) => [...prev, userMsg]);
    setIsTyping(true);

    const eventId = `cal_evt_${Math.random().toString(36).substring(2, 9)}`;
    setCrmData((prev) => ({
      ...prev,
      selected_slot: `${slot.day} - ${slot.time}`,
      calendar_event_id: eventId,
      calendar_sync_status: "SLOT_HELD_10_MIN_RESERVATION",
    }));
    setLastPayloadDiff("selected_slot, calendar_event_id, calendar_sync_status");

    setTimeout(() => {
      setIsTyping(false);
      setMessages((prev) => [
        ...prev,
        {
          id: `b-${Date.now()}`,
          sender: "bot",
          time: "Just now",
          text: `Awesome, that slot is reserved for 10 minutes. What's the best full name and mobile number to dispatch the instant calendar invite and SMS confirmation to?`,
          isContactForm: true,
        },
      ]);
    }, 650);
  };

  // Submit Contact Form
  const handleConfirmBooking = (e) => {
    e.preventDefault();
    if (!contactName.trim() || !contactPhone.trim()) return;

    setBookingConfirmed(true);
    setStep(5);

    const userMsg = {
      id: `u-${Date.now()}`,
      sender: "user",
      time: "Just now",
      text: `${contactName} (${contactPhone})`,
    };
    setMessages((prev) => [...prev, userMsg]);
    setIsTyping(true);

    const confirmedEventId = crmData.calendar_event_id || `cal_evt_${Math.random().toString(36).substring(2, 9)}`;
    setCrmData((prev) => ({
      ...prev,
      status: "APPOINTMENT_CONFIRMED_GHL_SYNCED",
      lead_name: contactName,
      phone: contactPhone,
      calendar_event_id: confirmedEventId,
      calendar_sync_status: "SYNCED_2WAY_CALENDAR_ACTIVE",
      qualification_score: "98 / 100 (Booked Patient)",
    }));
    setLastPayloadDiff("status, lead_name, phone, calendar_sync_status, qualification_score");

    setTimeout(() => {
      setIsTyping(false);
      setMessages((prev) => [
        ...prev,
        {
          id: `b-${Date.now()}`,
          sender: "bot",
          time: "Just now",
          text: `🎉 You're all set, ${contactName}! Your appointment with Dr. Aris is confirmed for ${selectedSlot?.day} at ${selectedSlot?.time}. An SMS confirmation has been dispatched with digital clinic intake instructions.`,
          isSuccessCard: true,
        },
      ]);
    }, 800);
  };

  // Freeform user text input
  const handleCustomSend = (e) => {
    e.preventDefault();
    if (!inputVal.trim()) return;

    const userText = inputVal.trim();
    setInputVal("");
    setMessages((prev) => [
      ...prev,
      { id: `u-${Date.now()}`, sender: "user", time: "Just now", text: userText },
    ]);
    setIsTyping(true);

    setTimeout(() => {
      setIsTyping(false);
      setMessages((prev) => [
        ...prev,
        {
          id: `b-${Date.now()}`,
          sender: "bot",
          time: "Just now",
          text: "I've logged that clinical note directly into your triage profile. Please select an option above or pick a time slot below to lock in your consultation.",
        },
      ]);
    }, 600);
  };

  // Reset Demo Function
  const handleReset = () => {
    setStep(1);
    setSelectedSlot(null);
    setContactName("");
    setContactPhone("");
    setBookingConfirmed(false);
    setIsTyping(false);
    setCrmData({
      lead_id: `lead_aura_${Math.floor(1000 + Math.random() * 9000)}x`,
      created_at: new Date().toISOString(),
      status: "QUALIFYING_IN_PROGRESS",
      lead_name: null,
      phone: null,
      treatment_interest: null,
      consultation_history: null,
      qualification_score: "Evaluating...",
      lead_tier: "UNRATED",
      urgency_window: "Within 72 Hours",
      calendar_sync_status: "AWAITING_SLOT_SELECTION",
      selected_slot: null,
      calendar_event_id: null,
      crm_destination: "GoHighLevel + HIPAA Webhook (Active)",
      latency_ms: "24ms",
    });
    setLastPayloadDiff("lead_id, status");
    setMessages([
      {
        id: "m-1",
        sender: "bot",
        time: "Just now",
        text: "Hello! Welcome to Aura Aesthetics & MedSpa. I'm your clinical intake coordinator. Are you exploring preventative skin wellness, or are you looking for corrective resurfacing / injectable treatments?",
        options: [
          { label: "✨ Preventative Skin Wellness", value: "preventative" },
          { label: "💉 Injectables & Fillers", value: "injectables" },
          { label: "🔬 Corrective Laser / Resurfacing", value: "corrective_laser" },
        ],
      },
    ]);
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
              overflow-x: hidden;
            }
            .demo-hero-banner {
              max-width: 1260px;
              margin: 0 auto 36px;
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
              background: rgba(56, 189, 248, 0.1);
              border: 1px solid rgba(56, 189, 248, 0.3);
              color: #38bdf8;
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
            .clinic-text h4 {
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
              transition: all 0.2s ease;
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

            /* Option Pills in Chat */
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
              transition: all 0.2s ease;
              display: flex;
              align-items: center;
              justify-content: space-between;
            }
            .chat-option-btn:hover {
              background: rgba(255, 69, 51, 0.15);
              border-color: #ff4533;
              transform: translateX(4px);
            }

            /* Interactive Time-Slot Chips */
            .slots-card-wrap {
              display: flex;
              flex-direction: column;
              gap: 8px;
              margin-top: 10px;
            }
            .slot-chip {
              background: rgba(56, 189, 248, 0.06);
              border: 1px solid rgba(56, 189, 248, 0.25);
              padding: 10px 14px;
              border-radius: 10px;
              cursor: pointer;
              transition: all 0.2s ease;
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

            /* Inline Contact Form inside Chat */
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
            .inline-booking-form input:focus {
              border-color: #ff4533;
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
              transition: all 0.2s ease;
            }
            .inline-confirm-btn:hover {
              background: #ff5f4e;
            }

            /* Success Card in Chat */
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

            /* Typing indicator */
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
            .crm-sync-tag {
              display: inline-flex;
              align-items: center;
              gap: 5px;
              background: rgba(34, 197, 94, 0.12);
              border: 1px solid rgba(34, 197, 94, 0.3);
              color: #22c55e;
              font-family: monospace;
              font-size: 10.5px;
              padding: 3px 8px;
              border-radius: 6px;
            }
            .crm-sync-dot {
              width: 6px;
              height: 6px;
              border-radius: 50%;
              background: #22c55e;
              animation: blink 1.2s infinite;
            }
            @keyframes blink {
              0%, 100% { opacity: 1; }
              50% { opacity: 0.3; }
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
            .json-highlight {
              background: rgba(255, 69, 51, 0.16);
              padding: 2px 4px;
              border-radius: 4px;
              border-left: 2px solid #ff4533;
            }

            .crm-footer-notice {
              padding: 12px 18px;
              background: #0f0f14;
              border-top: 1px solid rgba(255, 255, 255, 0.08);
              display: flex;
              align-items: center;
              justify-content: space-between;
              font-size: 11.5px;
              color: rgba(255, 255, 255, 0.6);
            }
            .crm-footer-notice strong {
              color: #ff4533;
            }

            /* Explanatory Selling Points Underneath */
            .demo-agency-pitch-grid {
              max-width: 1260px;
              margin: 48px auto 0;
              padding: 0 24px;
              display: grid;
              grid-template-columns: repeat(3, 1fr);
              gap: 22px;
            }
            @media (max-width: 860px) {
              .demo-agency-pitch-grid {
                grid-template-columns: 1fr;
              }
            }
            .pitch-card {
              background: #0b0b0e;
              border: 1px solid rgba(255, 255, 255, 0.09);
              border-radius: 16px;
              padding: 24px;
              display: flex;
              flex-direction: column;
              gap: 12px;
            }
            .pitch-icon {
              width: 36px;
              height: 36px;
              border-radius: 10px;
              background: rgba(255, 69, 51, 0.14);
              color: #ff4533;
              display: flex;
              align-items: center;
              justify-content: center;
              font-size: 17px;
            }
            .pitch-card h3 {
              font-size: 17px;
              font-weight: 600;
              margin: 0;
              color: #ffffff;
            }
            .pitch-card p {
              font-size: 13.5px;
              line-height: 1.55;
              color: rgba(255, 255, 255, 0.65);
              margin: 0;
            }
            .pitch-card .pitch-metric {
              margin-top: auto;
              font-family: monospace;
              font-size: 11.5px;
              color: #38bdf8;
              font-weight: 600;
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
            <span style={{ color: "#ffffff" }}>Live Demo 01: Zero-Click Triage Engine</span>
          </div>

          <div className="demo-badge-row">
            <span className="agency-pill">Agency White-Label Proof</span>
            <span className="tech-pill">Persona: High-Ticket MedSpa / Dental Clinic</span>
            <span className="tech-pill">Native GoHighLevel (GHL) + Calendar Sync</span>
          </div>

          <h1 className="demo-title">
            The "Zero-Click" Conversational <br />
            <span style={{ color: "#ff4533" }}>Triage &amp; Booking Engine</span>
          </h1>

          <p className="demo-subtext">
            Test the live client-facing agent on the left. Watch the live CRM telemetry and calendar synchronization
            payload construct in real-time on the right with zero third-party Zapier duct tape.
          </p>

          <div className="agency-retention-callout">
            <strong>The Agency Retention Problem Solved:</strong> "We generate dozens of qualified leads for our local ad clients, but the front desk takes 6 hours to call them back and blames our campaigns." This system turns ad traffic into instant confirmed calendar appointments within 45 seconds of first contact.
          </div>
        </div>

        {/* Live Interactive Split Screen */}
        <div className="demo-split-stage">
          {/* Left Side: Chat Window */}
          <div className="chat-sim-container">
            <div className="chat-sim-header">
              <div className="chat-clinic-info">
                <div className="clinic-avatar">A</div>
                <div className="clinic-text">
                  <h4>Aura Aesthetics &amp; MedSpa</h4>
                  <div className="clinic-status">
                    <span className="clinic-dot" />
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
                  ↻ Reset Demo
                </button>
              </div>
            </div>

            <div className="chat-sim-messages">
              {messages.map((m) => (
                <div key={m.id} className={`msg-row ${m.sender}`}>
                  <span className="msg-meta">
                    {m.sender === "bot" ? "Clinical Coordinator" : "Visitor"} • {m.time}
                  </span>
                  <div className="msg-bubble">{m.text}</div>

                  {/* Multi-Choice Option Buttons */}
                  {m.options && step <= 2 && (
                    <div className="chat-options-group">
                      {m.options.map((opt, i) => (
                        <button
                          key={i}
                          type="button"
                          className="chat-option-btn"
                          onClick={() => handleSelectOption(opt)}
                        >
                          <span>{opt.label}</span>
                          <span style={{ color: "#ff4533" }}>→</span>
                        </button>
                      ))}
                    </div>
                  )}

                  {/* Interactive Time-Slot Chips */}
                  {m.isSlots && !selectedSlot && (
                    <div className="slots-card-wrap">
                      {m.slots.map((s) => (
                        <div
                          key={s.id}
                          className="slot-chip"
                          onClick={() => handleSlotPick(s)}
                        >
                          <div className="slot-left">
                            <span className="slot-day">{s.day}</span>
                            <span className="slot-provider">{s.provider}</span>
                          </div>
                          <span className="slot-time-badge">{s.time}</span>
                        </div>
                      ))}
                    </div>
                  )}

                  {/* Contact Form */}
                  {m.isContactForm && !bookingConfirmed && (
                    <form onSubmit={handleConfirmBooking} className="inline-booking-form">
                      <input
                        type="text"
                        placeholder="Your Full Name (e.g. Sarah Jenkins)"
                        value={contactName}
                        onChange={(e) => setContactName(e.target.value)}
                        required
                      />
                      <input
                        type="tel"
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

                  {/* Success Confirmation Card */}
                  {m.isSuccessCard && (
                    <div className="success-card">
                      <div className="success-title">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                          <polyline points="20 6 9 17 4 12" />
                        </svg>
                        <span>Calendar Synced • 2-Way GHL Sync Complete</span>
                      </div>
                      <div className="success-sub">
                        Event ID <strong>{crmData.calendar_event_id}</strong> pushed to Dr. Aris's active scheduling buffer.
                      </div>
                    </div>
                  )}
                </div>
              ))}

              {isTyping && (
                <div className="typing-indicator">
                  <div className="typing-dot" />
                  <div className="typing-dot" />
                  <div className="typing-dot" />
                </div>
              )}

              <div ref={messagesEndRef} />
            </div>

            <form onSubmit={handleCustomSend} className="chat-sim-input-row">
              <input
                type="text"
                className="chat-sim-input"
                placeholder="Type a clinical question or reply..."
                value={inputVal}
                onChange={(e) => setInputVal(e.target.value)}
              />
              <button type="submit" className="chat-sim-send-btn">
                Send
              </button>
            </form>
          </div>

          {/* Right Side: Split-Screen CRM Debugger */}
          <div className="crm-debugger-container">
            <div className="crm-debugger-header">
              <div className="crm-header-left">
                <div className="crm-window-dots">
                  <span className="crm-wdot" style={{ background: "#ff5f56" }} />
                  <span className="crm-wdot" style={{ background: "#ffbd2e" }} />
                  <span className="crm-wdot" style={{ background: "#27c93f" }} />
                </div>
                <span className="crm-title">Split-Screen CRM Telemetry &amp; Sync</span>
              </div>
              <div className="crm-sync-tag">
                <span className="crm-sync-dot" />
                <span>Live Socket • {crmData.latency_ms}</span>
              </div>
            </div>

            <div className="crm-metrics-strip">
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
                {`  `}<span className="json-key">"system_event"</span>: <span className="json-string">"CRM_REALTIME_INGEST"</span>,{`\n`}
                {`  `}<span className="json-key">"lead_id"</span>: <span className="json-string">"{crmData.lead_id}"</span>,{`\n`}
                {`  `}<span className="json-key">"created_at"</span>: <span className="json-string">"{crmData.created_at}"</span>,{`\n`}
                {`  `}<span className="json-key">"status"</span>: <span className="json-string" style={{ color: crmData.status.includes("CONFIRMED") ? "#34d399" : "#ffbd2e" }}>"{crmData.status}"</span>,{`\n`}
                {`  `}<span className="json-key">"lead_name"</span>: {crmData.lead_name ? <span className="json-string">"{crmData.lead_name}"</span> : <span className="json-null">null</span>},{`\n`}
                {`  `}<span className="json-key">"phone"</span>: {crmData.phone ? <span className="json-string">"{crmData.phone}"</span> : <span className="json-null">null</span>},{`\n`}
                {`  `}<span className="json-key">"treatment_interest"</span>: {crmData.treatment_interest ? <span className="json-string">"{crmData.treatment_interest}"</span> : <span className="json-null">null</span>},{`\n`}
                {`  `}<span className="json-key">"consultation_history"</span>: {crmData.consultation_history ? <span className="json-string">"{crmData.consultation_history}"</span> : <span className="json-null">null</span>},{`\n`}
                {`  `}<span className="json-key">"qualification_score"</span>: <span className="json-string">"{crmData.qualification_score}"</span>,{`\n`}
                {`  `}<span className="json-key">"lead_tier"</span>: <span className="json-string">"{crmData.lead_tier}"</span>,{`\n`}
                {`  `}<span className="json-key">"calendar_sync_status"</span>: <span className="json-string">"{crmData.calendar_sync_status}"</span>,{`\n`}
                {`  `}<span className="json-key">"selected_slot"</span>: {crmData.selected_slot ? <span className="json-string">"{crmData.selected_slot}"</span> : <span className="json-null">null</span>},{`\n`}
                {`  `}<span className="json-key">"calendar_event_id"</span>: {crmData.calendar_event_id ? <span className="json-string">"{crmData.calendar_event_id}"</span> : <span className="json-null">null</span>},{`\n`}
                {`  `}<span className="json-key">"crm_destination"</span>: <span className="json-string">"{crmData.crm_destination}"</span>,{`\n`}
                {`  `}<span className="json-key">"zero_click_booking"</span>: <span style={{ color: "#38bdf8" }}>true</span>{`\n`}
                {`}`}
              </pre>
            </div>

            <div className="crm-footer-notice">
              <span><strong>No Zapier / Make:</strong> Direct Node edge webhooks into agency CRMs</span>
              <span style={{ fontFamily: "monospace" }}>256-bit HIPAA Guard</span>
            </div>
          </div>
        </div>

        {/* Value Proposition Cards For Agency Owners */}
        <div className="demo-agency-pitch-grid">
          <div className="pitch-card">
            <div className="pitch-icon">⚡</div>
            <h3>Zero Drop-Off Friction</h3>
            <p>
              Traditional Calendly links cause a 60% drop in lead completion because they force patients into an external tab. We render interactive slots right in the conversation.
            </p>
            <span className="pitch-metric">+3.8x Conversion Rate vs Static Forms</span>
          </div>

          <div className="pitch-card">
            <div className="pitch-icon">🛡️</div>
            <h3>Production-Grade CRM Sync</h3>
            <p>
              Every conversation field populates GoHighLevel (GHL), HubSpot, or custom clinic software instantly. If an API rate limit triggers, built-in queue retries prevent lost leads.
            </p>
            <span className="pitch-metric">&lt; 30ms Event Dispatch Latency</span>
          </div>

          <div className="pitch-card">
            <div className="pitch-icon">💰</div>
            <h3>The High-Ticket Upsell</h3>
            <p>
              Offer this as a $1,500–$3,000 "Speed-to-Lead Conversion Engine" to your agency clients. We fulfill the entire build behind the scenes in 3–5 days under your agency brand.
            </p>
            <span className="pitch-metric">100% White-Label Fulfillment</span>
          </div>
        </div>
      </main>

      <Footer />
    </>
  );
}
