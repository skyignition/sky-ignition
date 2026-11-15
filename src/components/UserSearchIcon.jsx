"use client";

import React from "react";

export default function UserSearchIcon({ className = "w-28 h-28" }) {
  return (
    <div className={`relative flex items-center justify-center ${className}`}>
      <style jsx>{`
        @keyframes user-head-tilt {
          0%, 100% {
            transform: rotate(-18deg);
          }
          50% {
            transform: rotate(0deg);
          }
        }

        @keyframes user-glass-pan {
          0%, 100% {
            transform: translate(2px, 1px) rotate(-6deg);
          }
          50% {
            transform: translate(-3px, -2px) rotate(8deg);
          }
        }

        .animate-user-head {
          transform-origin: 43.5px 51px;
          animation: user-head-tilt 3s ease-in-out infinite;
        }

        .animate-user-glass {
          transform-origin: 65px 66px;
          animation: user-glass-pan 3s ease-in-out infinite;
        }
      `}</style>

      <svg
        viewBox="0 0 100 100"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-full overflow-visible"
      >
        {/* White Shoulders & Deep U-Collar */}
        <path
          d="M 55 79 H 26 C 21.5 79 19 76.5 19 72 V 68 C 19 60.5 25 55.5 33.5 55.5 C 35.5 63 51.5 63 53.5 55.5 C 58 55.5 62 57 65 59.5"
          stroke="#FFFFFF"
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {/* Animated Head & Hair Group */}
        <g className="animate-user-head">
          {/* White Lower Face / Jawline */}
          <path
            d="M 33 34.5 V 40.5 C 33 46.5 37.7 51 43.5 51 C 49.3 51 54 46.5 54 40.5 V 34.5"
            stroke="#FFFFFF"
            strokeWidth="2.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          {/* Red-Orange Hair Cap */}
          <path
            d="M 32 35.5 C 30.5 31 30 24.5 33 22 C 35.2 20.2 37.8 21.8 40.5 20.5 C 43.5 19 46 16.2 49.5 16.8 C 54 17.5 56.5 22 56 28.5 C 55.7 31.5 55.2 33.8 54.5 35.5 C 53.2 32.5 51.5 30 49.5 30 C 45.5 30.8 41.5 30.8 37.5 30 C 35.5 30 33.5 32.5 32 35.5 Z"
            fill="#000000"
            stroke="#FF3B1D"
            strokeWidth="2.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </g>

        {/* Animated Magnifying Glass */}
        <g className="animate-user-glass">
          <circle
            cx="65"
            cy="66"
            r="11.5"
            fill="#000000"
            stroke="#FF3B1D"
            strokeWidth="2.4"
          />
          <path
            d="M 73.2 74.2 L 82 83"
            stroke="#FF3B1D"
            strokeWidth="2.4"
            strokeLinecap="round"
          />
        </g>
      </svg>
    </div>
  );
}
