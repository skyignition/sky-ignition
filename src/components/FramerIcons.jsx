"use client";

import React from "react";

/**
 * 1. User Search / Audits Icon
 */
export function FunnelAuditIcon({ className = "w-20 h-20" }) {
  return (
    <div className={`relative flex items-center justify-center ${className}`}>
      <svg
        viewBox="0 0 100 100"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-full"
      >
        <style>{`
          @keyframes head-tilt {
            0%, 100% {
              transform: rotate(-8deg) translateY(0px);
            }
            50% {
              transform: rotate(6deg) translateY(-2px);
            }
          }
          @keyframes glass-move {
            0%, 100% {
              transform: translate(0px, 0px) rotate(0deg);
            }
            50% {
              transform: translate(-4px, -3px) rotate(-10deg);
            }
          }
        `}</style>

        {/* Shoulders / Body (White) */}
        <path
          d="M52 78H26C21.5817 78 18 74.4183 18 70V67C18 59.8203 23.8203 54 31 54H35.5C38.5 57.5 46.5 57.5 49.5 54H54C56.5 54 58.8 54.7 60.8 55.9"
          stroke="#FFFFFF"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {/* Animated Head & Hair */}
        <g style={{ transformOrigin: "45px 45px", animation: "head-tilt 3s ease-in-out infinite" }}>
          {/* Face (White) */}
          <path
            d="M32 34V40C32 46.0751 36.9249 51 43 51C49.0751 51 54 46.0751 54 40V33"
            stroke="#FFFFFF"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {/* Hair (Red/Orange) */}
          <path
            d="M31 36C29.5 32 29 26 32 23C34.5 20.5 39 22 43 19C46.5 16.5 52 17 54.5 21C57 25 56 31 54 35C51 32 46 31 41 32C36 33 33 35 31 36Z"
            stroke="#FF3B1D"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </g>

        {/* Animated Magnifying Glass (Red/Orange) */}
        <g style={{ transformOrigin: "65px 65px", animation: "glass-move 3s ease-in-out infinite" }}>
          <circle
            cx="65"
            cy="65"
            r="11"
            fill="#000000"
            stroke="#FF3B1D"
            strokeWidth="2.5"
          />
          <path
            d="M73 73L82 82"
            stroke="#FF3B1D"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
        </g>
      </svg>
    </div>
  );
}

/**
 * 2. Browser Window & Gear Icon
 */
export function CampaignSetupIcon({ className = "w-20 h-20" }) {
  return (
    <div className={`relative flex items-center justify-center ${className}`}>
      <svg
        viewBox="0 0 100 100"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-full"
      >
        <style>{`
          @keyframes gear-spin {
            0% {
              transform: rotate(0deg);
            }
            50% {
              transform: rotate(180deg);
            }
            100% {
              transform: rotate(360deg);
            }
          }
        `}</style>

        {/* Browser Frame (White) */}
        <rect
          x="20"
          y="20"
          width="60"
          height="60"
          rx="6"
          stroke="#FFFFFF"
          strokeWidth="2.5"
        />
        {/* Top Bar Divider (White) */}
        <line
          x1="20"
          y1="31"
          x2="80"
          y2="31"
          stroke="#FFFFFF"
          strokeWidth="2.5"
        />
        {/* Window Dots (Red/Orange) */}
        <circle cx="27" cy="25.5" r="1.5" fill="#FF3B1D" />
        <circle cx="33" cy="25.5" r="1.5" fill="#FF3B1D" />
        <circle cx="39" cy="25.5" r="1.5" fill="#FF3B1D" />

        {/* Animated Gear (Red/Orange) */}
        <g style={{ transformOrigin: "50px 56px", animation: "gear-spin 6s linear infinite" }}>
          <path
            d="M50 47C45.0294 47 41 51.0294 41 56C41 60.9706 45.0294 65 50 65C54.9706 65 59 60.9706 59 56C59 51.0294 54.9706 47 50 47Z"
            stroke="#FF3B1D"
            strokeWidth="2.5"
          />
          <path
            d="M47.5 39H52.5L53.5 42.5L56.8 43.9L59.8 41.8L63.3 45.3L61.2 48.3L62.6 51.6L66 52.6V57.6L62.6 58.6L61.2 61.9L63.3 64.9L59.8 68.4L56.8 66.3L53.5 67.7L52.5 71.2H47.5L46.5 67.7L43.2 66.3L40.2 68.4L36.7 64.9L38.8 61.9L37.4 58.6L34 57.6V52.6L37.4 51.6L38.8 48.3L36.7 45.3L40.2 41.8L43.2 43.9L46.5 42.5L47.5 39Z"
            stroke="#FF3B1D"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </g>
      </svg>
    </div>
  );
}

/**
 * 3. Money Bag Icon
 */
export function MaximizeProfitIcon({ className = "w-20 h-20" }) {
  return (
    <div className={`relative flex items-center justify-center ${className}`}>
      <svg
        viewBox="0 0 100 100"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-full"
      >
        <style>{`
          @keyframes bag-squash {
            0%, 100% {
              transform: scale(1, 1) translateY(0);
            }
            50% {
              transform: scale(0.92, 1.06) translateY(-3px);
            }
          }
          @keyframes dollar-pulse {
            0%, 100% {
              transform: scale(1);
            }
            50% {
              transform: scale(1.12);
            }
          }
        `}</style>

        <g style={{ transformOrigin: "50px 80px", animation: "bag-squash 3s ease-in-out infinite" }}>
          {/* Bag Top Crest (White) */}
          <path
            d="M41 33L36 22C39 20.5 43 23 47 23C50 23 52 21 55 21C58 21 61 23 64 22L59 33"
            stroke="#FFFFFF"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          {/* Bag Body (White) */}
          <path
            d="M41 33C30 39 23 51 23 63C23 73.5 32 79 50 79C68 79 77 73.5 77 63C77 51 70 39 59 33"
            stroke="#FFFFFF"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          {/* Tie / Ribbon (Red/Orange) */}
          <path
            d="M39 33H61"
            stroke="#FF3B1D"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
          <path
            d="M58 33C63 33 67 36 69 40"
            stroke="#FF3B1D"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
          <path
            d="M57 33C60 36 62 39 62 43"
            stroke="#FF3B1D"
            strokeWidth="2.5"
            strokeLinecap="round"
          />

          {/* Dollar Sign (Red/Orange) */}
          <g style={{ transformOrigin: "50px 62px", animation: "dollar-pulse 3s ease-in-out infinite" }}>
            <path
              d="M54.5 52.5C54.5 49.5 52.5 48 49.5 48C46.5 48 44.5 49.8 44.5 52.2C44.5 57 55 55.5 55 60.8C55 63.5 52.8 65.2 49.5 65.2C46.2 65.2 44 63.5 44 60.5"
              stroke="#FF3B1D"
              strokeWidth="2.5"
              strokeLinecap="round"
            />
            <line
              x1="49.5"
              y1="44.5"
              x2="49.5"
              y2="68.5"
              stroke="#FF3B1D"
              strokeWidth="2.5"
              strokeLinecap="round"
            />
          </g>
        </g>
      </svg>
    </div>
  );
}

/**
 * 4. Technical Architecture / Cloud Server & Terminal Sync
 * Styled in the exact 100x100 line weight & motion grammar
 */
export function CustomSoftwareIcon({ className = "w-20 h-20" }) {
  return (
    <div className={`relative flex items-center justify-center ${className}`}>
      <svg
        viewBox="0 0 100 100"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-full"
      >
        <style>{`
          @keyframes server-bracket {
            0%, 100% { transform: translateX(0); opacity: 0.6; }
            50% { transform: translateX(3px); opacity: 1; }
          }
          @keyframes server-led {
            0%, 100% { opacity: 0.3; }
            50% { opacity: 1; }
          }
        `}</style>

        {/* Server Discs (White) */}
        <rect x="20" y="26" width="60" height="20" rx="5" stroke="#FFFFFF" strokeWidth="2.5" />
        <rect x="20" y="54" width="60" height="20" rx="5" stroke="#FFFFFF" strokeWidth="2.5" />

        {/* Server LEDs (Red/Orange) */}
        <circle cx="32" cy="36" r="1.8" fill="#FF3B1D" style={{ animation: "server-led 1.4s infinite" }} />
        <circle cx="40" cy="36" r="1.8" fill="#FF3B1D" style={{ animation: "server-led 1.4s infinite 0.4s" }} />
        <circle cx="32" cy="64" r="1.8" fill="#FF3B1D" style={{ animation: "server-led 1.4s infinite 0.2s" }} />
        <circle cx="40" cy="64" r="1.8" fill="#FF3B1D" style={{ animation: "server-led 1.4s infinite 0.6s" }} />

        {/* Code Sync Brackets (Red/Orange) */}
        <g style={{ animation: "server-bracket 1.8s ease-in-out infinite" }}>
          <path d="M64 32L69 36L64 40" stroke="#FF3B1D" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M64 60L69 64L64 68" stroke="#FF3B1D" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
        </g>
      </svg>
    </div>
  );
}
