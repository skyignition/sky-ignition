"use client";

import React from "react";

// Reusable SVG styles & animations provided by the user
const FramerSvgStyles = () => (
  <style>{`
    :root { --accent-color: #ff4533; --anim-speed: 1; }
    svg .secondary { stroke: var(--accent-color) !important; }
    svg .secondary-fill { fill: var(--accent-color) !important; }
    @keyframes aiBotFloat { 0%, 100% { transform: translateY(0px) rotate(0deg); } 50% { transform: translateY(-9px) rotate(1deg); } }
    @keyframes aiEyesScanBlink { 0%, 100% { transform: translateX(0px) scaleY(1); } 18% { transform: translateX(-16px) scaleY(1); } 22% { transform: translateX(-16px) scaleY(0.1); } 26% { transform: translateX(-16px) scaleY(1); } 55% { transform: translateX(16px) scaleY(1); } 82% { transform: translateX(0px) scaleY(0.08); } 86% { transform: translateX(0px) scaleY(1); } }
    @keyframes aiWaveRipple { 0%, 100% { transform: scale(0.75); opacity: 1; } 70% { transform: scale(1.3); opacity: 0.15; } }
    @keyframes aiVoiceEqualizer { 0%, 100% { transform: scaleY(0.45); } 50% { transform: scaleY(1.35); } }
    @keyframes mobileParallaxFloat { 0%, 100% { transform: translate(0px, 0px); } 50% { transform: translate(-8px, -12px); } }
    @keyframes codeBracketLeft { 0%, 100% { transform: translateX(0px); } 50% { transform: translateX(-10px); } }
    @keyframes codeBracketRight { 0%, 100% { transform: translateX(0px); } 50% { transform: translateX(10px); } }
    @keyframes codeSlashSpin { 0%, 100% { transform: rotate(0deg) scale(1); } 50% { transform: rotate(12deg) scale(1.1); } }
    @keyframes securityLaserScan { 0%, 100% { transform: translateY(-78px); opacity: 0.35; } 50% { transform: translateY(82px); opacity: 1; } }
    @keyframes securityShieldPulse { 0%, 100% { transform: scale(1); } 50% { transform: scale(1.03); } }
    @keyframes securityCheckPop { 0%, 100% { transform: scale(1); } 40% { transform: scale(1.12); } }
    @keyframes securityBracketsLock { 0%, 100% { transform: scale(1); } 50% { transform: scale(1.06); } }

    .anim-ai-head { animation: aiBotFloat calc(3.8s / var(--anim-speed, 1)) ease-in-out infinite; transform-origin: 215px 225px; }
    .anim-ai-eyes { animation: aiEyesScanBlink calc(4.5s / var(--anim-speed, 1)) ease-in-out infinite; transform-origin: 215px 215px; }
    .anim-ai-signal-1 { animation: aiWaveRipple 2.4s ease-out infinite; transform-origin: 215px 84px; }
    .anim-ai-signal-2 { animation: aiWaveRipple 2.4s ease-out infinite 0.6s; transform-origin: 215px 84px; }
    .anim-ai-bar-1 { animation: aiVoiceEqualizer 1.1s ease-in-out infinite 0.1s; transform-origin: 175px 362px; }
    .anim-ai-bar-2 { animation: aiVoiceEqualizer 1.1s ease-in-out infinite 0.35s; transform-origin: 215px 362px; }
    .anim-ai-bar-3 { animation: aiVoiceEqualizer 1.1s ease-in-out infinite 0.2s; transform-origin: 255px 362px; }
    .anim-mobile-device { animation: mobileParallaxFloat 3.6s ease-in-out infinite; }
    .anim-code-left { animation: codeBracketLeft 2.6s ease-in-out infinite; }
    .anim-code-right { animation: codeBracketRight 2.6s ease-in-out infinite; }
    .anim-code-slash { animation: codeSlashSpin 2.6s ease-in-out infinite; transform-origin: 165px 228px; }
    .anim-security-shield { animation: securityShieldPulse 4s ease-in-out infinite; transform-origin: 215px 215px; }
    .anim-security-laser { animation: securityLaserScan 3.2s ease-in-out infinite; }
    .anim-security-check { animation: securityCheckPop 3.2s ease-in-out infinite; transform-origin: 215px 215px; }
    .anim-security-corners { animation: securityBracketsLock 3.2s ease-in-out infinite; transform-origin: 215px 215px; }
  `}</style>
);

/**
 * High-Converting Web Experiences & UI/UX (Variant 01 — Click & Convert with Precision Cursor & CTA Burst)
 */
export function WebExperiencesIcon({ className = "w-20 h-20" }) {
  return (
    <div className={`relative flex items-center justify-center ${className}`}>
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 430 430"
        preserveAspectRatio="xMidYMid slice"
        className="w-full h-full"
      >
        <defs>
          <style>{`
            @keyframes ux1-cursor {
              0%, 100% { transform: translate(295px, 315px) scale(1); }
              35% { transform: translate(235px, 268px) scale(1); }
              45% { transform: translate(230px, 263px) scale(0.86); }
              58% { transform: translate(235px, 268px) scale(1); }
            }
            @keyframes ux1-btn {
              0%, 38%, 62%, 100% { transform: translate(215px, 255px) scale(1); }
              46% { transform: translate(215px, 255px) scale(0.92); }
              54% { transform: translate(215px, 255px) scale(1.04); }
            }
            @keyframes ux1-ripple {
              0%, 40% { transform: translate(215px, 255px) scale(0.75); opacity: 0; }
              48% { opacity: 0.95; }
              78%, 100% { transform: translate(215px, 255px) scale(1.45); opacity: 0; }
            }
            @keyframes ux1-badge {
              0%, 44%, 100% { transform: translate(332px, 108px) scale(1); }
              54% { transform: translate(332px, 100px) scale(1.14); }
            }
            .ux1-cursor-g { animation: ux1-cursor 3.4s cubic-bezier(0.22, 1, 0.36, 1) infinite; }
            .ux1-btn-g { animation: ux1-btn 3.4s cubic-bezier(0.22, 1, 0.36, 1) infinite; }
            .ux1-ripple-g { animation: ux1-ripple 3.4s ease-out infinite; }
            .ux1-badge-g { animation: ux1-badge 3.4s cubic-bezier(0.34, 1.56, 0.64, 1) infinite; }
          `}</style>
        </defs>

        {/* Browser Frame */}
        <g transform="translate(215, 215)">
          <rect
            x="-155"
            y="-135"
            width="310"
            height="270"
            rx="24"
            fill="none"
            stroke="rgb(255,255,255)"
            strokeWidth="12"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <line
            x1="-155"
            y1="-82"
            x2="155"
            y2="-82"
            stroke="rgb(255,255,255)"
            strokeWidth="12"
            strokeLinecap="round"
          />
          {/* Browser Dots */}
          <circle cx="-118" cy="-108" r="6" fill="rgb(255,69,51)" />
          <circle cx="-94" cy="-108" r="6" fill="rgb(255,69,51)" />
          <circle cx="-70" cy="-108" r="6" fill="rgb(255,69,51)" />
          {/* Wireframe Hero Lines */}
          <line
            x1="-105"
            y1="-36"
            x2="45"
            y2="-36"
            stroke="rgb(255,255,255)"
            strokeWidth="12"
            strokeLinecap="round"
          />
          <line
            x1="-105"
            y1="-4"
            x2="105"
            y2="-4"
            stroke="rgb(255,255,255)"
            strokeOpacity="0.45"
            strokeWidth="12"
            strokeLinecap="round"
          />
        </g>

        {/* Expanding Click Ripple */}
        <g className="ux1-ripple-g">
          <rect
            x="-76"
            y="-28"
            width="152"
            height="56"
            rx="28"
            fill="none"
            stroke="rgb(255,69,51)"
            strokeWidth="8"
          />
        </g>

        {/* Interactive Coral CTA Button */}
        <g className="ux1-btn-g">
          <rect
            x="-72"
            y="-26"
            width="144"
            height="52"
            rx="26"
            fill="rgb(8,8,10)"
            stroke="rgb(255,69,51)"
            strokeWidth="12"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <line
            x1="-32"
            y1="0"
            x2="32"
            y2="0"
            stroke="rgb(255,255,255)"
            strokeWidth="10"
            strokeLinecap="round"
          />
        </g>

        {/* Conversion Check Badge */}
        <g className="ux1-badge-g">
          <circle
            cx="0"
            cy="0"
            r="28"
            fill="rgb(8,8,10)"
            stroke="rgb(255,69,51)"
            strokeWidth="10"
          />
          <path
            d="M-10,1 L-3,8 L11,-7"
            fill="none"
            stroke="rgb(255,255,255)"
            strokeWidth="9"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </g>

        {/* Precision Pointer Cursor */}
        <g className="ux1-cursor-g">
          <path
            d="M0,0 L0,64 L18,48 L33,76 L47,69 L32,41 L56,41 Z"
            fill="rgb(8,8,10)"
            stroke="rgb(255,69,51)"
            strokeWidth="11"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </g>
      </svg>
    </div>
  );
}

/**
 * AI Agents, Voice Systems & CRM Automation (Autonomous AI Bot with Waveform & Scanning Eyes)
 */
export function AiBotIcon({ className = "w-20 h-20" }) {
  return (
    <div className={`relative flex items-center justify-center ${className}`}>
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 430 430"
        preserveAspectRatio="xMidYMid slice"
        className="w-full h-full"
      >
        <FramerSvgStyles />
        <g className="lottie-anim anim-ai-head">
          <g className="lottie-anim anim-ai-signal-1">
            <path
              className="secondary"
              fill="none"
              stroke="rgb(255,69,51)"
              strokeWidth="10"
              strokeLinecap="round"
              d="M178,66 C198,46 232,46 252,66"
            ></path>
          </g>
          <g className="lottie-anim anim-ai-signal-2">
            <path
              className="secondary"
              fill="none"
              stroke="rgb(255,69,51)"
              strokeWidth="8"
              strokeLinecap="round"
              d="M158,48 C189,18 241,18 272,48"
            ></path>
          </g>

          <path
            className="primary"
            fill="none"
            stroke="rgb(255,255,255)"
            strokeWidth="12"
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M215,126 L215,92"
          ></path>
          <circle
            className="secondary"
            fill="none"
            stroke="rgb(255,69,51)"
            strokeWidth="12"
            cx="215"
            cy="78"
            r="12"
          ></circle>

          <path
            className="primary"
            fill="none"
            stroke="rgb(255,255,255)"
            strokeWidth="12"
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M88,188 L68,188 C58,188 50,196 50,206 L50,238 C50,248 58,256 68,256 L88,256"
          ></path>
          <path
            className="primary"
            fill="none"
            stroke="rgb(255,255,255)"
            strokeWidth="12"
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M342,188 L362,188 C372,188 380,196 380,206 L380,238 C380,248 372,256 362,256 L342,256"
          ></path>

          <rect
            className="primary"
            fill="none"
            stroke="rgb(255,255,255)"
            strokeWidth="12"
            strokeLinecap="round"
            strokeLinejoin="round"
            x="88"
            y="126"
            width="254"
            height="186"
            rx="64"
          ></rect>

          <rect
            className="primary"
            fill="none"
            stroke="rgb(255,255,255)"
            strokeWidth="10"
            strokeLinecap="round"
            strokeLinejoin="round"
            x="122"
            y="164"
            width="186"
            height="102"
            rx="36"
          ></rect>

          <g className="lottie-anim anim-ai-eyes">
            <line
              className="secondary"
              stroke="rgb(255,69,51)"
              strokeWidth="16"
              strokeLinecap="round"
              x1="172"
              y1="202"
              x2="172"
              y2="228"
            ></line>
            <line
              className="secondary"
              stroke="rgb(255,69,51)"
              strokeWidth="16"
              strokeLinecap="round"
              x1="258"
              y1="202"
              x2="258"
              y2="228"
            ></line>
          </g>

          <line
            className="secondary lottie-anim anim-ai-bar-1"
            stroke="rgb(255,69,51)"
            strokeWidth="12"
            strokeLinecap="round"
            x1="175"
            y1="348"
            x2="175"
            y2="376"
          ></line>
          <line
            className="secondary lottie-anim anim-ai-bar-2"
            stroke="rgb(255,69,51)"
            strokeWidth="12"
            strokeLinecap="round"
            x1="215"
            y1="342"
            x2="215"
            y2="382"
          ></line>
          <line
            className="secondary lottie-anim anim-ai-bar-3"
            stroke="rgb(255,69,51)"
            strokeWidth="12"
            strokeLinecap="round"
            x1="255"
            y1="348"
            x2="255"
            y2="376"
          ></line>
        </g>
      </svg>
    </div>
  );
}

/**
 * Audits, Security & White-Glove Deployment (Hardened Cyber Shield with Sweeping Laser & Verification)
 */
export function SecurityShieldIcon({ className = "w-20 h-20" }) {
  return (
    <div className={`relative flex items-center justify-center ${className}`}>
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 430 430"
        preserveAspectRatio="xMidYMid slice"
        className="w-full h-full"
      >
        <FramerSvgStyles />
        <defs>
          <clipPath id="shield_scan_clip">
            <path d="M215,64 L340,114 L340,218 C340,302 284,354 215,380 C146,354 90,302 90,218 L90,114 Z"></path>
          </clipPath>
        </defs>

        <g className="lottie-anim anim-security-corners">
          <path
            className="primary"
            fill="none"
            stroke="rgb(255,255,255)"
            strokeWidth="10"
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M58,108 L58,72 L94,72"
          ></path>
          <path
            className="primary"
            fill="none"
            stroke="rgb(255,255,255)"
            strokeWidth="10"
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M372,108 L372,72 L336,72"
          ></path>
          <path
            className="primary"
            fill="none"
            stroke="rgb(255,255,255)"
            strokeWidth="10"
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M58,322 L58,358 L94,358"
          ></path>
          <path
            className="primary"
            fill="none"
            stroke="rgb(255,255,255)"
            strokeWidth="10"
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M372,322 L372,358 L336,358"
          ></path>
        </g>

        <g className="lottie-anim anim-security-shield">
          <path
            className="primary"
            fill="none"
            stroke="rgb(255,255,255)"
            strokeWidth="12"
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M215,58 L344,110 L344,216 C344,304 286,358 215,384 C144,358 86,304 86,216 L86,110 Z"
          ></path>

          <g clipPath="url(#shield_scan_clip)">
            <g className="lottie-anim anim-security-laser">
              <line
                className="secondary"
                stroke="rgb(255,69,51)"
                strokeWidth="10"
                strokeLinecap="round"
                x1="70"
                y1="215"
                x2="360"
                y2="215"
              ></line>
            </g>
          </g>

          <g className="lottie-anim anim-security-check">
            <circle
              className="secondary"
              fill="none"
              stroke="rgb(255,69,51)"
              strokeWidth="12"
              cx="215"
              cy="216"
              r="56"
            ></circle>
            <path
              className="secondary"
              fill="none"
              stroke="rgb(255,69,51)"
              strokeWidth="12"
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M190,216 L208,234 L244,196"
            ></path>
          </g>
        </g>
      </svg>
    </div>
  );
}
