"use client";

import { useState } from "react";

export default function ChatWidget() {
  return null;
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    {
      sender: "bot",
      text: "Hey! I'm the Sky Ignition AI agent. Ask me about our 3–5 day  turnarounds, white-label pricing, or try booking a test call right here.",
    },
  ]);
  const [input, setInput] = useState("");

  const handleSend = (e) => {
    e.preventDefault();
    if (!input.trim()) return;

    const userText = input.trim();
    setMessages((prev) => [...prev, { sender: "user", text: userText }]);
    setInput("");

    // Instant realistic response demo
    setTimeout(() => {
      setMessages((prev) => [
        ...prev,
        {
          sender: "bot",
          text: "We deliver full funnels and AI workflows in 3 to 5 business days with flat  rates. Would you like to schedule a 15-minute partner call to test our booking integration?",
        },
      ]);
    }, 600);
  };

  return (
    <>
      <style jsx global>{`
        .chat-widget-trigger {
          position: fixed;
          bottom: 24px;
          right: 24px;
          z-index: 9999;
          width: 58px;
          height: 58px;
          border-radius: 50%;
          background: #ff4533;
          border: 1px solid rgba(255, 255, 255, 0.25);
          box-shadow: 0 12px 32px rgba(255, 69, 51, 0.45), 0 4px 16px rgba(0, 0, 0, 0.6);
          color: #ffffff;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          transition: transform 0.25s cubic-bezier(0.16, 1, 0.3, 1), box-shadow 0.25s ease;
        }
        .chat-widget-trigger:hover {
          transform: scale(1.08);
          box-shadow: 0 16px 40px rgba(255, 69, 51, 0.6);
        }
        .chat-trigger-ping {
          position: absolute;
          top: 2px;
          right: 2px;
          width: 12px;
          height: 12px;
          border-radius: 50%;
          background: #22c55e;
          border: 2px solid #000;
        }
        .chat-widget-modal {
          position: fixed;
          bottom: 94px;
          right: 24px;
          z-index: 9999;
          width: 380px;
          max-width: calc(100vw - 32px);
          height: 490px;
          max-height: calc(100dvh - 120px);
          background: #0d0d0f;
          border: 1px solid rgba(255, 255, 255, 0.12);
          border-radius: 20px;
          box-shadow: 0 24px 60px rgba(0, 0, 0, 0.85), inset 0 1px 0 rgba(255, 255, 255, 0.1);
          display: flex;
          flex-direction: column;
          overflow: hidden;
          font-family: var(--font-main), 'Satoshi', sans-serif;
          animation: chatSlideUp 0.28s cubic-bezier(0.16, 1, 0.3, 1);
        }
        @keyframes chatSlideUp {
          from {
            opacity: 0;
            transform: translateY(14px) scale(0.96);
          }
          to {
            opacity: 1;
            transform: translateY(0) scale(1);
          }
        }
        .chat-modal-header {
          padding: 16px 18px;
          background: rgba(255, 255, 255, 0.03);
          border-bottom: 1px solid rgba(255, 255, 255, 0.08);
          display: flex;
          align-items: center;
          justify-content: space-between;
        }
        .chat-header-info {
          display: flex;
          align-items: center;
          gap: 10px;
        }
        .chat-agent-avatar {
          width: 32px;
          height: 32px;
          border-radius: 50%;
          background: rgba(255, 69, 51, 0.15);
          border: 1px solid rgba(255, 69, 51, 0.35);
          display: flex;
          align-items: center;
          justify-content: center;
          color: #ff4533;
          font-size: 14px;
        }
        .chat-agent-name {
          font-size: 14px;
          font-weight: 600;
          color: #fff;
          line-height: 1.2;
        }
        .chat-agent-status {
          font-size: 11px;
          color: #22c55e;
          display: flex;
          align-items: center;
          gap: 4px;
        }
        .chat-status-dot {
          width: 6px;
          height: 6px;
          border-radius: 50%;
          background: #22c55e;
        }
        .chat-close-btn {
          background: transparent;
          border: none;
          color: rgba(255, 255, 255, 0.6);
          cursor: pointer;
          padding: 4px;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: color 0.15s ease;
        }
        .chat-close-btn:hover {
          color: #ffffff;
        }
        .chat-messages-wrap {
          flex: 1;
          overflow-y: auto;
          padding: 18px;
          display: flex;
          flex-direction: column;
          gap: 12px;
        }
        .chat-msg {
          max-width: 82%;
          padding: 10px 14px;
          border-radius: 14px;
          font-size: 13.5px;
          line-height: 1.45;
        }
        .chat-msg.bot {
          align-self: flex-start;
          background: rgba(255, 255, 255, 0.05);
          border: 1px solid rgba(255, 255, 255, 0.08);
          color: rgba(255, 255, 255, 0.9);
          border-bottom-left-radius: 4px;
        }
        .chat-msg.user {
          align-self: flex-end;
          background: #ff4533;
          color: #ffffff;
          border-bottom-right-radius: 4px;
        }
        .chat-input-bar {
          padding: 12px 14px;
          background: rgba(255, 255, 255, 0.02);
          border-top: 1px solid rgba(255, 255, 255, 0.08);
          display: flex;
          gap: 8px;
        }
        .chat-input-field {
          flex: 1;
          background: rgba(255, 255, 255, 0.05);
          border: 1px solid rgba(255, 255, 255, 0.1);
          border-radius: 10px;
          padding: 8px 12px;
          color: #ffffff;
          font-size: 13px;
          outline: none;
          transition: border-color 0.2s ease;
        }
        .chat-input-field:focus {
          border-color: #ff4533;
        }
        .chat-submit-btn {
          background: #ff4533;
          border: none;
          color: #fff;
          border-radius: 10px;
          padding: 8px 14px;
          font-size: 13px;
          font-weight: 600;
          cursor: pointer;
          transition: background 0.15s ease;
        }
        .chat-submit-btn:hover {
          background: #ff5f4e;
        }
        @media (max-width: 640px) {
          .chat-widget-trigger,
          .chat-widget-panel {
            display: none !important;
          }
        }
      `}</style>

      {/* Floating Trigger Button */}
      <button
        type="button"
        className="chat-widget-trigger"
        onClick={() => setIsOpen(!isOpen)}
        aria-label="Toggle Live AI Chat Demo"
      >
        <span className="chat-trigger-ping" />
        {isOpen ? (
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
            <line x1="18" y1="6" x2="6" y2="18" />
            <line x1="6" y1="6" x2="18" y2="18" />
          </svg>
        ) : (
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
          </svg>
        )}
      </button>

      {/* Modal Chat Dialog */}
      {isOpen && (
        <div className="chat-widget-modal">
          <div className="chat-modal-header">
            <div className="chat-header-info">
              <div className="chat-agent-avatar">AI</div>
              <div>
                <div className="chat-agent-name">Sky Ignition AI Agent</div>
                <div className="chat-agent-status">
                  <span className="chat-status-dot" /> Online &amp; Trained
                </div>
              </div>
            </div>
            <button
              type="button"
              className="chat-close-btn"
              onClick={() => setIsOpen(false)}
              aria-label="Close chat"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <line x1="18" y1="6" x2="6" y2="18" />
                <line x1="6" y1="6" x2="18" y2="18" />
              </svg>
            </button>
          </div>

          <div className="chat-messages-wrap">
            {messages.map((m, i) => (
              <div key={i} className={`chat-msg ${m.sender}`}>
                {m.text}
              </div>
            ))}
          </div>

          <form onSubmit={handleSend} className="chat-input-bar">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask about turnarounds or test booking..."
              className="chat-input-field"
            />
            <button type="submit" className="chat-submit-btn">
              Send
            </button>
          </form>
        </div>
      )}
    </>
  );
}
