"use client";

import { useState, useEffect, useRef, useCallback } from "react";

const INITIAL_ORDERS = [
  {
    id: "8492",
    customer: "Marcus Vance",
    phone: "+1 (512) 890-3312",
    item: "AeroChrono Carbon Watch (Matte Black)",
    total: "$349.00",
    status: "Out for Delivery",
    badgeType: "emerald",
    carrier: "FedEx Priority Overnight (FX-992817420)",
    eta: "Today by 4:30 PM",
    shippingTo: "410 Congress Ave, Apt 12B, Austin, TX 78701",
    addressEditable: false,
    smsSent: false,
    addressUpdated: false,
    returnIssued: false,
    cancelled: false,
  },
  {
    id: "9104",
    customer: "Elena Rostova",
    phone: "+1 (310) 644-8910",
    item: "Sky Pro Studio Headphones + DAC",
    total: "$480.00",
    status: "Processing (Pre-Dispatch)",
    badgeType: "amber",
    carrier: "UPS 2nd Day Air (1Z999AA10123456784)",
    eta: "Thursday, Dec 3",
    shippingTo: "1820 Sunset Blvd, Los Angeles, CA 90026",
    addressEditable: true,
    smsSent: false,
    addressUpdated: false,
    returnIssued: false,
    cancelled: false,
  },
  {
    id: "7731",
    customer: "Devon Brooks",
    phone: "+1 (212) 509-7741",
    item: "Nomad Modular Tech Backpack (32L)",
    total: "$215.00",
    status: "Delivered",
    badgeType: "cyan",
    carrier: "DHL Express (DHL-44819203)",
    eta: "Delivered Nov 29 at 1:18 PM",
    shippingTo: "88 Crosby St, Floor 4, New York, NY 10012",
    addressEditable: false,
    smsSent: false,
    addressUpdated: false,
    returnIssued: false,
    cancelled: false,
  },
];

const PROACTIVE_GREETING =
  "Welcome to Sky Commerce support. Ask me about an existing order - for example 8492, 9104, or 7731 - or click a test prompt above.";
const SESSION_MAX_SECONDS = 120;
const BASE_HEIGHTS = [8, 14, 22, 16, 26, 16, 22, 14, 8];

const BADGE_COLORS = {
  emerald: {
    bg: "rgba(16, 185, 129, 0.1)",
    text: "#10B981",
    border: "rgba(16, 185, 129, 0.35)",
  },
  amber: {
    bg: "rgba(245, 158, 11, 0.1)",
    text: "#F59E0B",
    border: "rgba(245, 158, 11, 0.35)",
  },
  cyan: {
    bg: "rgba(56, 189, 248, 0.1)",
    text: "#38BDF8",
    border: "rgba(56, 189, 248, 0.35)",
  },
  rose: {
    bg: "rgba(244, 63, 94, 0.1)",
    text: "#FB7185",
    border: "rgba(244, 63, 94, 0.35)",
  },
};

function cloneOrders() {
  return INITIAL_ORDERS.map((o) => ({ ...o }));
}

function formatElapsed(startTs) {
  const elapsedSec = Math.max(0, (Date.now() - startTs) / 1000);
  const mins = String(Math.floor(elapsedSec / 60)).padStart(2, "0");
  const secs = (elapsedSec % 60).toFixed(2).padStart(5, "0");
  return `[${mins}:${secs}]`;
}

function formatOrderHighlight(text) {
  const parts = text.split(/\b(8492|9104|7731)\b/g);
  return parts.map((part, i) =>
    /^(8492|9104|7731)$/.test(part) ? (
      <span
        key={`${part}-${i}`}
        style={{
          color: "#ff4433",
          fontFamily: "'JetBrains Mono', ui-monospace, monospace",
          fontWeight: 600,
        }}
      >
        {part}
      </span>
    ) : (
      part
    )
  );
}

const BASE_SCALES = BASE_HEIGHTS.map((h) => h / 26);

const INITIAL_TERMINAL_LOGS = [
  {
    id: "seed-1",
    ts: "[00:00.00]",
    tag: "SYSTEM",
    message: "Webhook listener initialized on wss://api.skyignitionlabs.com/v1/voice-crm",
    tagColor: "#10B981",
    jsonPayload: null,
  },
  {
    id: "seed-2",
    ts: "[00:00.01]",
    tag: "INDEX",
    message: "Loaded 3 active customer orders (8492, 9104, 7731) into context window",
    tagColor: "#F59E0B",
    jsonPayload: null,
  },
];

function VoiceEqualizer({ isCallActive, agentState }) {
  const [scales, setScales] = useState(BASE_SCALES);
  const agentStateRef = useRef(agentState);

  useEffect(() => {
    agentStateRef.current = agentState;
  }, [agentState]);

  useEffect(() => {
    if (!isCallActive) return;
    const eqTimer = setInterval(() => {
      const st = agentStateRef.current;
      setScales(
        BASE_HEIGHTS.map((base, idx) => {
          const centerWeight = 1 - Math.abs(idx - 4) * 0.14;
          let height = base;
          if (st === "speaking") {
            height = Math.max(6, Math.round((8 + Math.random() * 24) * centerWeight));
          } else if (st === "thinking") {
            const wave = Math.sin(Date.now() / 110 + idx * 0.7) * 8 + 14;
            height = Math.max(6, Math.round(wave * centerWeight));
          } else if (st === "listening") {
            height = Math.max(6, Math.round((7 + Math.random() * 14) * centerWeight));
          }
          return Math.min(1.23, height / 26);
        })
      );
    }, 90);
    return () => clearInterval(eqTimer);
  }, [isCallActive]);

  const activeScales = isCallActive ? scales : BASE_SCALES;

  const eqColor =
    agentState === "thinking"
      ? "#F59E0B"
      : agentState === "listening"
      ? "#38BDF8"
      : "#ff4433";

  return (
    <div className="vc-eq-wrap" aria-hidden="true">
      {activeScales.map((scale, i) => (
        <div
          key={i}
          className="vc-eq-bar"
          style={{
            transform: `scaleY(${scale})`,
            backgroundColor: eqColor,
          }}
        />
      ))}
    </div>
  );
}

export default function EcommerceDemoClient() {
  const [orders, setOrders] = useState(cloneOrders);
  const [activeOrderId, setActiveOrderId] = useState(null);
  const [transcript, setTranscript] = useState([
    { id: "init-1", speaker: "agent", text: PROACTIVE_GREETING },
  ]);
  const [terminalLogs, setTerminalLogs] = useState(INITIAL_TERMINAL_LOGS);
  const [textInput, setTextInput] = useState("");
  const [statusBanner, setStatusBanner] = useState("");

  const [isCallActive, setIsCallActive] = useState(false);
  const [agentState, setAgentState] = useState("standby");
  const [audioEnabled, setAudioEnabled] = useState(true);

  const ordersRef = useRef(orders);
  const activeOrderIdRef = useRef(activeOrderId);
  const isCallActiveRef = useRef(isCallActive);
  const audioEnabledRef = useRef(audioEnabled);
  const agentStateRef = useRef(agentState);
  const sessionStartRef = useRef(0);
  const recognitionRef = useRef(null);
  const recRestartTimerRef = useRef(null);
  const utteranceRef = useRef(null);
  const thinkingTimerRef = useRef(null);
  const speechTokenRef = useRef(0);
  const idSeqRef = useRef(1);
  const handleUserUtteranceRef = useRef(null);
  const transcriptBoxRef = useRef(null);
  const webhookLogBoxRef = useRef(null);

  useEffect(() => {
    ordersRef.current = orders;
  }, [orders]);

  useEffect(() => {
    activeOrderIdRef.current = activeOrderId;
  }, [activeOrderId]);

  useEffect(() => {
    isCallActiveRef.current = isCallActive;
  }, [isCallActive]);

  useEffect(() => {
    audioEnabledRef.current = audioEnabled;
  }, [audioEnabled]);

  useEffect(() => {
    agentStateRef.current = agentState;
  }, [agentState]);

  const nextId = (prefix) => `${prefix}-${idSeqRef.current++}`;

  const appendTerminalLog = useCallback((tag, message, tagColor = "#10B981", jsonPayload = null) => {
    setTerminalLogs((prev) => [
      ...prev,
      {
        id: `log-${idSeqRef.current++}`,
        ts: formatElapsed(sessionStartRef.current),
        tag,
        message,
        tagColor,
        jsonPayload,
      },
    ]);
  }, []);

  const seedInitialLogs = useCallback(() => {
    sessionStartRef.current = Date.now();
    setTerminalLogs(INITIAL_TERMINAL_LOGS);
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

  const stopSpeech = useCallback(() => {
    speechTokenRef.current += 1;
    if (utteranceRef.current) {
      utteranceRef.current.onstart = null;
      utteranceRef.current.onend = null;
      utteranceRef.current.onerror = null;
      utteranceRef.current = null;
    }
    if (typeof window !== "undefined" && window.speechSynthesis) {
      if (window.speechSynthesis.paused) {
        window.speechSynthesis.resume();
      }
      if (window.speechSynthesis.speaking || window.speechSynthesis.pending) {
        window.speechSynthesis.cancel();
      }
    }
  }, []);

  const endCallSession = useCallback(() => {
    if (thinkingTimerRef.current) {
      clearTimeout(thinkingTimerRef.current);
      thinkingTimerRef.current = null;
    }
    if (recRestartTimerRef.current) {
      clearTimeout(recRestartTimerRef.current);
      recRestartTimerRef.current = null;
    }
    setIsCallActive(false);
    isCallActiveRef.current = false;
    stopSpeech();
    if (recognitionRef.current) {
      try {
        recognitionRef.current.abort();
      } catch {
        try {
          recognitionRef.current.stop();
        } catch {
          // Ignore stop errors
        }
      }
    }
    setAgentState("standby");
  }, [stopSpeech]);

  useEffect(() => {
    sessionStartRef.current = Date.now();

    const synth =
      typeof window !== "undefined" && "speechSynthesis" in window
        ? window.speechSynthesis
        : null;
    const handleVoicesChanged = () => {
      synth?.getVoices();
    };
    if (synth) {
      synth.getVoices();
      synth.addEventListener?.("voiceschanged", handleVoicesChanged);
    }

    const handleVisibilityOrLeave = () => {
      if (typeof document !== "undefined" && document.hidden) {
        endCallSession();
      }
    };

    const handlePageHide = () => {
      endCallSession();
    };

    document.addEventListener("visibilitychange", handleVisibilityOrLeave);
    window.addEventListener("pagehide", handlePageHide);

    return () => {
      document.removeEventListener("visibilitychange", handleVisibilityOrLeave);
      window.removeEventListener("pagehide", handlePageHide);
      if (synth) {
        synth.removeEventListener?.("voiceschanged", handleVoicesChanged);
      }
      endCallSession();
    };
  }, [endCallSession]);

  useEffect(() => {
    if (transcriptBoxRef.current) {
      transcriptBoxRef.current.scrollTop = transcriptBoxRef.current.scrollHeight;
    }
  }, [transcript]);

  useEffect(() => {
    if (webhookLogBoxRef.current) {
      webhookLogBoxRef.current.scrollTop = webhookLogBoxRef.current.scrollHeight;
    }
  }, [terminalLogs]);

  useEffect(() => {
    if (!isCallActive) return;
    const capTimer = setTimeout(() => {
      appendTerminalLog(
        "SESSION_CAP",
        "02:00 sandbox session cap reached - terminating WebRTC stream",
        "#F59E0B"
      );
      endCallSession();
    }, SESSION_MAX_SECONDS * 1000);
    return () => clearTimeout(capTimer);
  }, [isCallActive, appendTerminalLog, endCallSession]);

  const startListening = () => {
    if (typeof window === "undefined") return;
    const SpeechRecognition =
      window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) return;

    if (!recognitionRef.current) {
      const rec = new SpeechRecognition();
      rec.lang = "en-US";
      rec.interimResults = false;
      rec.maxAlternatives = 1;

      rec.onstart = () => {
        if (agentStateRef.current !== "speaking" && agentStateRef.current !== "thinking") {
          setAgentState("listening");
        }
      };

      rec.onresult = (event) => {
        const spokenText = event.results?.[0]?.[0]?.transcript;
        if (spokenText && spokenText.trim()) {
          handleUserUtteranceRef.current?.(spokenText.trim());
        }
      };

      rec.onerror = (event) => {
        if (event.error === "not-allowed" || event.error === "service-not-allowed") {
          setStatusBanner(
            "Microphone access is blocked in this browser preview. Use any one-click simulation or type below - spoken voice replies remain active!"
          );
        }
      };

      rec.onend = () => {
        if (
          isCallActiveRef.current &&
          agentStateRef.current !== "speaking" &&
          agentStateRef.current !== "thinking"
        ) {
          if (recRestartTimerRef.current) {
            clearTimeout(recRestartTimerRef.current);
          }
          recRestartTimerRef.current = setTimeout(() => {
            recRestartTimerRef.current = null;
            if (
              isCallActiveRef.current &&
              agentStateRef.current !== "speaking" &&
              agentStateRef.current !== "thinking"
            ) {
              try {
                rec.start();
              } catch {
                // Recognition already active
              }
            }
          }, 300);
        }
      };

      recognitionRef.current = rec;
    }

    try {
      recognitionRef.current.start();
    } catch {
      // Recognition already active
    }
  };

  const speakResponse = (text, isInitialGreeting = false) => {
    if (!isInitialGreeting) {
      setTranscript((prev) => [
        ...prev,
        { id: nextId("ag"), speaker: "agent", text },
      ]);
    }

    stopSpeech();
    const myToken = speechTokenRef.current;

    if (
      !isCallActiveRef.current ||
      !audioEnabledRef.current ||
      typeof window === "undefined" ||
      (typeof document !== "undefined" && document.hidden) ||
      !("speechSynthesis" in window)
    ) {
      setAgentState(
        isCallActiveRef.current && (typeof document === "undefined" || !document.hidden)
          ? "listening"
          : "standby"
      );
      return;
    }

    setAgentState("speaking");
    const utterance = new SpeechSynthesisUtterance(text);
    utteranceRef.current = utterance;
    const voice = pickBestVoice();
    if (voice) utterance.voice = voice;
    utterance.rate = 1.03;
    utterance.pitch = 1.0;

    utterance.onstart = () => {
      if (myToken !== speechTokenRef.current || !isCallActiveRef.current || document.hidden) {
        window.speechSynthesis.cancel();
        return;
      }
      setAgentState("speaking");
      if (recognitionRef.current) {
        try {
          recognitionRef.current.stop();
        } catch {
          // Ignore stop errors
        }
      }
    };

    utterance.onend = () => {
      if (myToken !== speechTokenRef.current) return;
      utteranceRef.current = null;
      setAgentState(isCallActiveRef.current ? "listening" : "standby");
      if (isCallActiveRef.current && !document.hidden) startListening();
    };

    utterance.onerror = () => {
      if (myToken !== speechTokenRef.current) return;
      utteranceRef.current = null;
      setAgentState(isCallActiveRef.current ? "listening" : "standby");
      if (isCallActiveRef.current && !document.hidden) startListening();
    };

    window.speechSynthesis.speak(utterance);
  };

  const startCallSession = (playGreeting = true) => {
    if (isCallActiveRef.current) return;
    setIsCallActive(true);
    isCallActiveRef.current = true;

    if (playGreeting) {
      appendTerminalLog(
        "SESSION_START",
        "WebRTC voice session established • Agent Sky Commerce AI active",
        "#10B981"
      );
      speakResponse(PROACTIVE_GREETING, true);
    }
  };

  const toggleVoiceCall = () => {
    if (isCallActiveRef.current) {
      endCallSession();
    } else {
      startCallSession(true);
    }
  };

  const triggerPushToTalk = () => {
    if (!isCallActiveRef.current) {
      startCallSession(false);
    }
    stopSpeech();
    setAgentState("listening");
    startListening();
    appendTerminalLog(
      "MIC_TRIGGER",
      "Push-to-talk listening stream opened (16kHz PCM)",
      "#38BDF8"
    );
  };

  const findOrderFlexible = (queryStr) => {
    const list = ordersRef.current;
    if (!queryStr) {
      return activeOrderIdRef.current
        ? list.find((o) => o.id === activeOrderIdRef.current)
        : null;
    }
    const q = String(queryStr).toLowerCase();
    return (
      list.find(
        (o) =>
          q.includes(o.id.toLowerCase()) ||
          q.includes(o.customer.toLowerCase()) ||
          o.customer
            .toLowerCase()
            .split(" ")
            .some((part) => part.length > 3 && q.includes(part)) ||
          o.item
            .toLowerCase()
            .split(" ")
            .some((word) => word.length > 4 && q.includes(word))
      ) ||
      (activeOrderIdRef.current
        ? list.find((o) => o.id === activeOrderIdRef.current)
        : null)
    );
  };

  const inspectOrderCard = (orderId) => {
    const order = ordersRef.current.find((o) => o.id === orderId);
    if (!order) return;
    setActiveOrderId(orderId);
    appendTerminalLog(
      "INSPECT",
      `GET /api/v1/crm/orders/${order.id} -> 200 OK (${order.customer} • ${order.status})`,
      "#38BDF8"
    );
  };

  const handleUserUtterance = (userText) => {
    if (!isCallActiveRef.current) {
      startCallSession(false);
    }

    setTranscript((prev) => [
      ...prev,
      { id: nextId("usr"), speaker: "user", text: userText },
    ]);
    setAgentState("thinking");

    if (thinkingTimerRef.current) {
      clearTimeout(thinkingTimerRef.current);
    }

    thinkingTimerRef.current = setTimeout(() => {
      thinkingTimerRef.current = null;
      if (!isCallActiveRef.current) return;
      const q = userText.toLowerCase();
      const matched = findOrderFlexible(userText);
      const list = ordersRef.current;

      if (q.includes("return") || q.includes("label") || q.includes("rma")) {
        const target = matched || list[2];
        const rmaId = `RMA-${Math.floor(10000 + Math.random() * 90000)}`;
        setActiveOrderId(target.id);
        setOrders((prev) =>
          prev.map((o) =>
            o.id === target.id ? { ...o, returnIssued: true } : o
          )
        );
        appendTerminalLog(
          "WEBHOOK_200",
          `POST /ghl/workflows/return_label -> ${rmaId} SENT`,
          "#38BDF8",
          {
            order_id: target.id,
            rma_id: rmaId,
            customer_phone: target.phone,
            reason: "Customer requested return label",
          }
        );
        speakResponse(
          `I've generated prepaid return label ${rmaId} for your ${target.item} on order ${target.id} and texted it to your phone. Once scanned, your ${target.total} refund will process automatically.`
        );
        return;
      }

      if (q.includes("address") || q.includes("change") || q.includes("shipping")) {
        const target = matched || list[1];
        const addrMatch = userText.match(/to\s+(.+)/i);
        const newAddr = addrMatch
          ? addrMatch[1].replace(/[?.!]+$/, "")
          : "950 Wilshire Blvd, Beverly Hills, CA 90212";
        setActiveOrderId(target.id);

        if (!target.addressEditable || target.status !== "Processing (Pre-Dispatch)") {
          appendTerminalLog(
            "WEBHOOK_409",
            `PATCH /shopify/orders/${target.id}/shipping -> LOCKED (${target.status})`,
            "#F59E0B"
          );
          speakResponse(
            `I checked order ${target.id}, and because it is already ${target.status.toLowerCase()}, the carrier address is locked.`
          );
          return;
        }

        setOrders((prev) =>
          prev.map((o) =>
            o.id === target.id
              ? { ...o, shippingTo: newAddr, addressUpdated: true }
              : o
          )
        );
        appendTerminalLog(
          "WEBHOOK_200",
          `PATCH /shopify/orders/${target.id}/shipping -> SYNCED`,
          "#10B981",
          {
            order_id: target.id,
            customer: target.customer,
            updated_shipping_to: newAddr,
          }
        );
        speakResponse(
          `Done! Since order ${target.id} is still in pre-dispatch processing, I've updated the shipping address in Shopify and GoHighLevel to ${newAddr}.`
        );
        return;
      }

      if (q.includes("cancel")) {
        const target = matched || list[1];
        setActiveOrderId(target.id);
        if (target.status === "Processing (Pre-Dispatch)") {
          setOrders((prev) =>
            prev.map((o) =>
              o.id === target.id
                ? {
                    ...o,
                    status: "Cancelled & Refunded",
                    badgeType: "rose",
                    eta: "Refund issued to card",
                    addressEditable: false,
                    cancelled: true,
                  }
                : o
            )
          );
          appendTerminalLog(
            "WEBHOOK_200",
            `POST /shopify/orders/${target.id}/cancel -> REFUNDED ${target.total}`,
            "#10B981"
          );
          speakResponse(
            `I've cancelled order ${target.id} prior to dispatch and initiated a full refund of ${target.total}.`
          );
        } else {
          speakResponse(
            `Order ${target.id} is already ${target.status}. I can issue a prepaid return label instead if you'd like.`
          );
        }
        return;
      }

      if (q.includes("text") || q.includes("sms") || q.includes("tracking")) {
        const target = matched || list[0];
        setActiveOrderId(target.id);
        setOrders((prev) =>
          prev.map((o) => (o.id === target.id ? { ...o, smsSent: true } : o))
        );
        appendTerminalLog(
          "WEBHOOK_200",
          `POST /ghl/sms/tracking -> DELIVERED to ${target.phone}`,
          "#10B981",
          {
            order_id: target.id,
            carrier: target.carrier,
          }
        );
        speakResponse(
          `I just sent the live ${target.carrier} tracking link for order ${target.id} to your number ending in ${target.phone.slice(-4)}.`
        );
        return;
      }

      if (
        q.includes("how are you") ||
        q.includes("how's it going") ||
        q.includes("how r u") ||
        q.includes("how are u") ||
        q.includes("what's up") ||
        q.includes("whats up")
      ) {
        appendTerminalLog("CONVERSATION", "Responded to caller greeting", "#10B981");
        speakResponse(
          "I'm doing great, thanks for asking! I'm Sky Commerce AI, connected live to our order CRM. How can I help you today? You can ask me about order 8492, 9104, or 7731."
        );
        return;
      }

      if (
        q.includes("who are you") ||
        q.includes("what are you") ||
        q.includes("what can you do") ||
        q.includes("tell me about yourself") ||
        q.includes("your name") ||
        q === "help"
      ) {
        appendTerminalLog("IDENTITY", "Shared AI concierge capabilities", "#38BDF8");
        speakResponse(
          "I'm Sky Commerce AI, your real-time e-commerce voice concierge built by Sky Ignition Labs. I can check live delivery statuses for orders like 8492, 9104, or 7731, update pre-dispatch shipping addresses, send SMS tracking links, and issue prepaid return labels."
        );
        return;
      }

      if (/^(hi|hello|hey|yo|good morning|good afternoon|good evening|salam|assalam)\b/i.test(q)) {
        appendTerminalLog("GREETING", "Welcomed caller to support session", "#10B981");
        speakResponse(
          "Hello! Welcome to Sky Commerce support. Ask me about an order like 8492, 9104, or 7731, or let me know if you need an address update or return label."
        );
        return;
      }

      if (/\b(thank|thanks|thank you|appreciate|awesome|perfect|great)\b/i.test(q)) {
        appendTerminalLog("CONVERSATION", "Acknowledged caller appreciation", "#10B981");
        speakResponse(
          "You're very welcome! Is there anything else I can help you with on your orders today?"
        );
        return;
      }

      if (/\b(bye|goodbye|see you|that's all|nothing else)\b/i.test(q)) {
        appendTerminalLog("SESSION_NOTE", "Caller wrapped up conversation", "#10B981");
        speakResponse(
          "Thanks for reaching out to Sky Commerce support! Have a wonderful day."
        );
        return;
      }

      if (matched) {
        setActiveOrderId(matched.id);
        appendTerminalLog(
          "TOOL_CALL",
          `lookup_order("${matched.id}") -> 200 OK`,
          "#ff4433",
          {
            order_id: matched.id,
            customer: matched.customer,
            status: matched.status,
            eta: matched.eta,
          }
        );
        speakResponse(
          `Hi ${matched.customer.split(" ")[0]}, your ${matched.item} on order ${matched.id} is currently ${matched.status.toLowerCase()} with ${matched.carrier}, with an estimated arrival of ${matched.eta.toLowerCase()}. Would you like me to send a tracking link via SMS?`
        );
        return;
      }

      appendTerminalLog("CONVERSATION", `Handled general inquiry: "${userText}"`, "#38BDF8");
      speakResponse(
        "I'm here to help with anything related to your orders, shipping, or returns. Share an order number like 8492, 9104, or 7731, or tell me what you'd like to do!"
      );
    }, 40);
  };

  useEffect(() => {
    handleUserUtteranceRef.current = handleUserUtterance;
  });

  const handleSubmitText = (e) => {
    e.preventDefault();
    const val = textInput.trim();
    if (!val) return;
    setTextInput("");
    handleUserUtterance(val);
  };

  const toggleAudioOutput = () => {
    const next = !audioEnabledRef.current;
    audioEnabledRef.current = next;
    setAudioEnabled(next);
    if (!next) {
      stopSpeech();
      setAgentState(isCallActiveRef.current ? "listening" : "standby");
    } else if (isCallActiveRef.current) {
      const lastAgentMsg = [...transcript].reverse().find((m) => m.speaker === "agent");
      if (lastAgentMsg) {
        speakResponse(lastAgentMsg.text, true);
      }
    }
  };

  const resetDemoState = () => {
    endCallSession();
    setOrders(cloneOrders());
    setActiveOrderId(null);
    setStatusBanner("");
    setTranscript([{ id: nextId("init"), speaker: "agent", text: PROACTIVE_GREETING }]);
    seedInitialLogs();
  };

  return (
    <>
      {statusBanner && (
        <div className="vc-banner" role="status" aria-live="polite">
          <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
            <span
              aria-hidden="true"
              style={{
                width: "8px",
                height: "8px",
                borderRadius: "50%",
                background: "#ff4433",
                flexShrink: 0,
              }}
            />
            <span>{statusBanner}</span>
          </div>
          <button
            type="button"
            onClick={() => setStatusBanner("")}
            style={{
              background: "transparent",
              border: "none",
              fontFamily: "monospace",
              fontSize: "11px",
              color: "#ff4433",
              cursor: "pointer",
            }}
          >
            DISMISS
          </button>
        </div>
      )}

      <div className="vc-top-controls">
        <button
          type="button"
          onClick={toggleAudioOutput}
          aria-pressed={audioEnabled}
          className="vc-ctrl-pill"
        >
          {audioEnabled ? (
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#10B981" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
              <path d="M15.54 8.46a5 5 0 0 1 0 7.07" />
              <path d="M19.07 4.93a10 10 0 0 1 0 14.14" />
            </svg>
          ) : (
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#71717A" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
              <line x1="23" y1="9" x2="17" y2="15" />
              <line x1="17" y1="9" x2="23" y2="15" />
            </svg>
          )}
          <span>
            Voice Output:{" "}
            <span style={{ color: audioEnabled ? "#10B981" : "#71717A" }}>
              {audioEnabled ? "ON" : "OFF"}
            </span>
          </span>
        </button>

        <button
          type="button"
          onClick={resetDemoState}
          className="vc-ctrl-pill"
          style={{ color: "#A1A1AA" }}
        >
          Reset DB
        </button>
      </div>

      <div className="vc-grid">
        <section className="vc-panel vc-left-panel">
          <div className="vc-stage">
            <button
              type="button"
              onClick={toggleVoiceCall}
              aria-label="Toggle Voice Call"
              aria-pressed={isCallActive}
              className={`vc-orb ${agentState}`}
            >
              <VoiceEqualizer isCallActive={isCallActive} agentState={agentState} />
            </button>

            <div className="vc-call-actions">
              <button
                type="button"
                onClick={toggleVoiceCall}
                aria-pressed={isCallActive}
                className={`vc-btn-call ${isCallActive ? "end" : "start"}`}
              >
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                </svg>
                <span>{isCallActive ? "End Call" : "Start Live Voice Call"}</span>
              </button>

              <button
                type="button"
                onClick={triggerPushToTalk}
                className="vc-btn-speak"
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#ff4433" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3Z" />
                  <path d="M19 10v2a7 7 0 0 1-14 0v-2" />
                  <line x1="12" x2="12" y1="19" y2="22" />
                </svg>
                <span>Speak</span>
              </button>
            </div>
          </div>

          <div className="vc-sims-wrap">
            <div
              style={{
                fontFamily: "monospace",
                fontSize: "10px",
                letterSpacing: "0.06em",
                textTransform: "uppercase",
                color: "#71717A",
                marginBottom: "8px",
              }}
            >
              ONE-CLICK VOICE SIMULATIONS (NO MIC NEEDED)
            </div>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
              <button
                type="button"
                onClick={() => handleUserUtterance("Where is order 8492?")}
                className="vc-sim-btn"
              >
                &ldquo;Where is order{" "}
                <span style={{ color: "#ff4433", fontFamily: "monospace" }}>8492</span>
                ?&rdquo;
              </button>
              <button
                type="button"
                onClick={() =>
                  handleUserUtterance(
                    "Change address on 9104 to 950 Wilshire Blvd, Beverly Hills, CA 90212"
                  )
                }
                className="vc-sim-btn"
              >
                &ldquo;Change address on{" "}
                <span style={{ color: "#ff4433", fontFamily: "monospace" }}>9104</span>
                &rdquo;
              </button>
              <button
                type="button"
                onClick={() => handleUserUtterance("Return label for 7731")}
                className="vc-sim-btn"
              >
                &ldquo;Return label for{" "}
                <span style={{ color: "#ff4433", fontFamily: "monospace" }}>7731</span>
                &rdquo;
              </button>
            </div>
          </div>

          <div className="vc-feed-wrap">
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                marginBottom: "8px",
                fontFamily: "monospace",
                fontSize: "10px",
                letterSpacing: "0.06em",
                textTransform: "uppercase",
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                <span style={{ color: "#ff4433", fontWeight: 600 }}>AGENT</span>
                <span
                  role="status"
                  aria-live="polite"
                  style={{
                    color:
                      agentState === "speaking"
                        ? "#ff4433"
                        : agentState === "thinking"
                        ? "#F59E0B"
                        : agentState === "listening"
                        ? "#38BDF8"
                        : "#71717A",
                    fontWeight: agentState === "standby" ? 400 : 600,
                  }}
                >
                  {agentState === "speaking"
                    ? "SPEAKING"
                    : agentState === "thinking"
                    ? "TOOL_EXEC"
                    : agentState === "listening"
                    ? "LISTENING"
                    : "READY"}
                </span>
              </div>
            </div>

            <div
              ref={transcriptBoxRef}
              className="vc-feed-box"
              role="log"
              aria-live="polite"
              aria-label="Voice concierge transcript"
            >
              {transcript.map((item) => (
                <div
                  key={item.id}
                  className={
                    item.speaker === "agent" ? "vc-bubble-agent" : "vc-bubble-user"
                  }
                >
                  {item.speaker === "user" && (
                    <div
                      style={{
                        fontFamily: "monospace",
                        fontSize: "10px",
                        textTransform: "uppercase",
                        color: "#ff4433",
                        marginBottom: "3px",
                      }}
                    >
                      CALLER
                    </div>
                  )}
                  {formatOrderHighlight(item.text)}
                </div>
              ))}
            </div>

            <form onSubmit={handleSubmitText} className="vc-input-form">
              <input
                type="text"
                aria-label="Ask an order question"
                value={textInput}
                onChange={(e) => setTextInput(e.target.value)}
                placeholder="Type any order question & press Enter (no mic needed)..."
                className="vc-input"
              />
              <button type="submit" className="vc-send-btn">
                Send
              </button>
            </form>
          </div>
        </section>

        <section className="vc-right-col">
          <div className="vc-panel">
            <div style={{ paddingBottom: "14px", borderBottom: "1px solid #232329" }}>
              <div style={{ display: "flex", alignItems: "center", gap: "8px", flexWrap: "wrap" }}>
                <span
                  aria-hidden="true"
                  style={{
                    width: "8px",
                    height: "8px",
                    borderRadius: "50%",
                    background: "#10B981",
                  }}
                />
                <h2 style={{ fontSize: "14px", fontWeight: 600, color: "#fff", margin: 0 }}>
                  Live E-Commerce CRM &amp; Webhook Sync
                </h2>
                <span style={{ fontSize: "12px", color: "#71717A" }}>
                  • Connected to GoHighLevel / Shopify API
                </span>
              </div>
            </div>

            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                margin: "14px 0 10px",
              }}
            >
              <span
                style={{
                  fontFamily: "monospace",
                  fontSize: "10px",
                  letterSpacing: "0.06em",
                  textTransform: "uppercase",
                  color: "#71717A",
                }}
              >
                ACTIVE CUSTOMER ORDER RECORDS
              </span>
              <span style={{ fontSize: "11px", color: "#71717A" }}>
                Click any order card to inspect
              </span>
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
              {orders.map((order) => {
                const isHighlighted = order.id === activeOrderId;
                const badgeColors = BADGE_COLORS[order.badgeType];

                return (
                  <div
                    key={order.id}
                    role="button"
                    tabIndex={0}
                    aria-pressed={isHighlighted}
                    onClick={() => inspectOrderCard(order.id)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        inspectOrderCard(order.id);
                      }
                    }}
                    className={`vc-crm-card ${isHighlighted ? "active" : ""}`}
                  >
                    <div
                      style={{
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                        flexWrap: "wrap",
                        gap: "8px",
                      }}
                    >
                      <div style={{ display: "flex", alignItems: "center", gap: "10px", flexWrap: "wrap" }}>
                        <span
                          style={{
                            padding: "2px 8px",
                            borderRadius: "4px",
                            background: "#222229",
                            border: "1px solid #2F2F39",
                            fontFamily: "monospace",
                            fontSize: "12px",
                            fontWeight: 600,
                            color: "#ffffff",
                          }}
                        >
                          {order.id}
                        </span>
                        <span style={{ fontSize: "13px", fontWeight: 600, color: "#fff" }}>
                          {order.customer}
                        </span>
                        <span style={{ fontFamily: "monospace", fontSize: "12px", color: "#71717A" }}>
                          {order.total}
                        </span>
                      </div>

                      <span
                        style={{
                          padding: "2px 10px",
                          borderRadius: "999px",
                          fontSize: "11px",
                          fontWeight: 500,
                          background: badgeColors.bg,
                          color: badgeColors.text,
                          border: `1px solid ${badgeColors.border}`,
                        }}
                      >
                        {order.status}
                      </span>
                    </div>

                    <div style={{ fontSize: "12.5px", color: "#D4D4D8", marginTop: "6px", fontWeight: 500 }}>
                      {order.item}
                    </div>

                    <div
                      style={{
                        marginTop: "10px",
                        paddingTop: "10px",
                        borderTop: "1px solid #22222A",
                        fontFamily: "monospace",
                        fontSize: "11px",
                        display: "flex",
                        flexDirection: "column",
                        gap: "4px",
                      }}
                    >
                      <div
                        style={{
                          display: "flex",
                          justifyContent: "space-between",
                          flexWrap: "wrap",
                          gap: "8px",
                        }}
                      >
                        <div>
                          <span style={{ color: "#71717A" }}>CARRIER:</span>{" "}
                          <span style={{ color: "#A1A1AA" }}>{order.carrier}</span>
                        </div>
                        <div>
                          <span style={{ color: "#71717A" }}>ETA:</span>{" "}
                          <span style={{ color: "#E4E4E7" }}>{order.eta}</span>
                        </div>
                      </div>
                      <div>
                        <span style={{ color: "#71717A" }}>SHIPPING TO:</span>{" "}
                        <span style={{ color: "#A1A1AA" }}>{order.shippingTo}</span>
                      </div>
                    </div>

                    {(order.addressUpdated ||
                      order.returnIssued ||
                      order.smsSent ||
                      order.cancelled) && (
                      <div
                        style={{
                          marginTop: "10px",
                          display: "flex",
                          flexWrap: "wrap",
                          gap: "6px",
                          fontFamily: "monospace",
                          fontSize: "10px",
                        }}
                      >
                        {order.addressUpdated && (
                          <span
                            style={{
                              padding: "2px 8px",
                              borderRadius: "4px",
                              background: "rgba(255, 68, 51, 0.15)",
                              border: "1px solid rgba(255, 68, 51, 0.35)",
                              color: "#ff7a6b",
                            }}
                          >
                            UPDATED_ADDRESS_SYNCED
                          </span>
                        )}
                        {order.returnIssued && (
                          <span
                            style={{
                              padding: "2px 8px",
                              borderRadius: "4px",
                              background: "rgba(56, 189, 248, 0.15)",
                              border: "1px solid rgba(56, 189, 248, 0.35)",
                              color: "#38BDF8",
                            }}
                          >
                            RMA_RETURN_LABEL_DISPATCHED
                          </span>
                        )}
                        {order.smsSent && (
                          <span
                            style={{
                              padding: "2px 8px",
                              borderRadius: "4px",
                              background: "rgba(16, 185, 129, 0.15)",
                              border: "1px solid rgba(16, 185, 129, 0.35)",
                              color: "#10B981",
                            }}
                          >
                            SMS_TRACKING_SENT
                          </span>
                        )}
                        {order.cancelled && (
                          <span
                            style={{
                              padding: "2px 8px",
                              borderRadius: "4px",
                              background: "rgba(244, 63, 94, 0.15)",
                              border: "1px solid rgba(244, 63, 94, 0.35)",
                              color: "#FB7185",
                            }}
                          >
                            ORDER_CANCELLED_REFUNDED
                          </span>
                        )}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          <div className="vc-panel" style={{ flex: 1, minHeight: "195px" }}>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                marginBottom: "10px",
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                <span aria-hidden="true" style={{ fontFamily: "monospace", fontSize: "12px", fontWeight: 700, color: "#ff4433" }}>
                  &gt;_
                </span>
                <h3
                  style={{
                    fontFamily: "monospace",
                    fontSize: "11px",
                    fontWeight: 600,
                    letterSpacing: "0.06em",
                    textTransform: "uppercase",
                    color: "#E4E4E7",
                    margin: 0,
                  }}
                >
                  AGENT TOOL-CALL &amp; WEBHOOK STREAM
                </h3>
              </div>
            </div>

            <div
              ref={webhookLogBoxRef}
              className="vc-terminal"
              role="log"
              aria-live="polite"
              aria-label="Agent tool-call and webhook log stream"
            >
              {terminalLogs.map((log) => (
                <div key={log.id} style={{ color: "#A1A1AA" }}>
                  <span style={{ color: "#52525B" }}>{log.ts}</span>{" "}
                  <span style={{ color: log.tagColor, fontWeight: 600 }}>{log.tag}</span>{" "}
                  <span style={{ color: "#D4D4D8" }}>{log.message}</span>
                  {log.jsonPayload && (
                    <pre
                      style={{
                        margin: "4px 0 0 16px",
                        padding: "8px",
                        borderRadius: "6px",
                        background: "#0E0E12",
                        border: "1px solid #1C1C22",
                        fontSize: "10px",
                        color: "#8E8E9A",
                        overflowX: "auto",
                      }}
                    >
                      {JSON.stringify(log.jsonPayload, null, 2)}
                    </pre>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>
      </div>
    </>
  );
}
