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
 * 4. Custom Software, Portals & Mobile Frontends (Browser Window + Rotating Cog)
 */
export function CustomSoftwareIcon({ className = "w-20 h-20" }) {
  return (
    <div className={`relative flex items-center justify-center ${className}`}>
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 430 430"
        width="430"
        height="430"
        preserveAspectRatio="xMidYMid slice"
        className="w-full h-full"
        style={{ width: "100%", height: "100%", transform: "translate3d(0px, 0px, 0px)" }}
      >
        <style>{`
          :root { --accent-color: #ff4533; --anim-speed: 1; }
          svg .secondary { stroke: var(--accent-color) !important; }
          svg .secondary-fill { fill: var(--accent-color) !important; }
          @keyframes campaignGearSpin { 0% { transform: rotate(0deg); } 100% { transform: rotate(360deg); } }
          @keyframes campaignWindowFloat { 0%, 100% { transform: translateY(0px); } 50% { transform: translateY(-6px); } }
          @keyframes browserDotPulse { 0%, 100% { transform: scale(1); opacity: 0.65; } 50% { transform: scale(1.55); opacity: 1; } }
          .anim-campaign-gear { animation: campaignGearSpin calc(6.5s / var(--anim-speed, 1)) linear infinite; }
          .anim-campaign-window { animation: campaignWindowFloat calc(4s / var(--anim-speed, 1)) ease-in-out infinite; }
          .anim-dot-1 { animation: browserDotPulse 1.8s ease-in-out infinite 0s; }
          .anim-dot-2 { animation: browserDotPulse 1.8s ease-in-out infinite 0.3s; }
          .anim-dot-3 { animation: browserDotPulse 1.8s ease-in-out infinite 0.6s; }
          .lottie-anim { transform-box: fill-box; transform-origin: center; }
        `}</style>
        <defs>
          <clipPath id="custom_software_clip_main">
            <rect width="430" height="430" x="0" y="0" />
          </clipPath>
          <clipPath id="custom_software_clip_inner" style={{ display: "block" }}>
            <path d="M0,0 L430,0 L430,430 L0,430z" />
          </clipPath>
        </defs>
        <g clipPath="url(#custom_software_clip_main)">
          <g clipPath="url(#custom_software_clip_inner)" transform="matrix(1,0,0,1,0,0)" opacity="1" style={{ display: "block" }}>
            <g className="lottie-anim anim-campaign-window">
              <g transform="matrix(1,0,0,1,-35,-23.18994140625)" opacity="1" style={{ display: "block" }}>
                <g opacity="1" transform="matrix(1,0,0,1,250,250)">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    fillOpacity="0"
                    className="primary"
                    stroke="rgb(255,255,255)"
                    strokeOpacity="1"
                    strokeWidth="12"
                    d=" M137.71200561523438,160.11900329589844 C137.71200561523438,160.11900329589844 -137.71200561523438,160.11900329589844 -137.71200561523438,160.11900329589844 C-150.08700561523438,160.11900329589844 -160.11900329589844,150.08700561523438 -160.11900329589844,137.71200561523438 C-160.11900329589844,137.71200561523438 -160.11900329589844,-137.71200561523438 -160.11900329589844,-137.71200561523438 C-160.11900329589844,-150.08700561523438 -150.08700561523438,-160.11900329589844 -137.71200561523438,-160.11900329589844 C-137.71200561523438,-160.11900329589844 137.71200561523438,-160.11900329589844 137.71200561523438,-160.11900329589844 C150.08700561523438,-160.11900329589844 160.11900329589844,-150.08700561523438 160.11900329589844,-137.71200561523438 C160.11900329589844,-137.71200561523438 160.11900329589844,137.71200561523438 160.11900329589844,137.71200561523438 C160.11900329589844,150.08700561523438 150.08700561523438,160.11900329589844 137.71200561523438,160.11900329589844z"
                  />
                </g>
                <g opacity="1" transform="matrix(1,0,0,1,249,141.25399780273438)">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    fillOpacity="0"
                    className="primary"
                    stroke="rgb(255,255,255)"
                    strokeOpacity="1"
                    strokeWidth="12"
                    d=" M159.11900329589844,0 C159.11900329589844,0 -159.11900329589844,0 -159.11900329589844,0"
                  />
                </g>
                <g opacity="1" transform="matrix(1,0,0,1,121.63600158691406,115.56700134277344)">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    fillOpacity="0"
                    className="secondary lottie-anim anim-dot-1"
                    stroke="rgb(255,69,51)"
                    strokeOpacity="1"
                    strokeWidth="15"
                    d=" M-0.06800000369548798,0 C-0.06800000369548798,0 0.06800000369548798,0 0.06800000369548798,0"
                  />
                </g>
                <g opacity="1" transform="matrix(1,0,0,1,149.78399658203125,115.56700134277344)">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    fillOpacity="0"
                    className="secondary lottie-anim anim-dot-2"
                    stroke="rgb(255,69,51)"
                    strokeOpacity="1"
                    strokeWidth="15"
                    d=" M-0.06800000369548798,0 C-0.06800000369548798,0 0.06800000369548798,0 0.06800000369548798,0"
                  />
                </g>
                <g opacity="1" transform="matrix(1,0,0,1,177.9320068359375,115.56700134277344)">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    fillOpacity="0"
                    className="secondary lottie-anim anim-dot-3"
                    stroke="rgb(255,69,51)"
                    strokeOpacity="1"
                    strokeWidth="15"
                    d=" M-0.06800000369548798,0 C-0.06800000369548798,0 0.06800000369548798,0 0.06800000369548798,0"
                  />
                </g>
              </g>
            </g>
            <g
              transform="matrix(0.8567503094673157,0.5157313942909241,-0.5157313942909241,0.8567503094673157,215.0050048828125,253.99005126953125)"
              opacity="1"
              style={{ display: "block" }}
            >
              <g className="lottie-anim anim-campaign-gear">
                <g opacity="1" transform="matrix(1,0,0,1,0,0)">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    fillOpacity="0"
                    className="secondary"
                    stroke="rgb(255,69,51)"
                    strokeOpacity="1"
                    strokeWidth="12"
                    d=" M61.154998779296875,8.579999923706055 C61.154998779296875,8.579999923706055 71.18499755859375,14.369999885559082 71.18499755859375,14.369999885559082 C76.24500274658203,17.290000915527344 77.9749984741211,23.760000228881836 75.05500030517578,28.81999969482422 C75.05500030517578,28.81999969482422 62.48500061035156,50.599998474121094 62.48500061035156,50.599998474121094 C59.564998626708984,55.65999984741211 53.095001220703125,57.38999938964844 48.03499984741211,54.470001220703125 C48.03499984741211,54.470001220703125 38.005001068115234,48.68000030517578 38.005001068115234,48.68000030517578 C33.51499938964844,52.189998626708984 28.524999618530273,55.099998474121094 23.155000686645508,57.27000045776367 C23.155000686645508,57.27000045776367 23.155000686645508,68.83999633789062 23.155000686645508,68.83999633789062 C23.155000686645508,74.68000030517578 18.415000915527344,79.41999816894531 12.574999809265137,79.41999816894531 C12.574999809265137,79.41999816894531 -12.574999809265137,79.41999816894531 -12.574999809265137,79.41999816894531 C-18.415000915527344,79.41999816894531 -23.155000686645508,74.68000030517578 -23.155000686645508,68.83999633789062 C-23.155000686645508,68.83999633789062 -23.155000686645508,57.27000045776367 -23.155000686645508,57.27000045776367 C-28.524999618530273,55.099998474121094 -33.51499938964844,52.189998626708984 -38.005001068115234,48.68000030517578 C-38.005001068115234,48.68000030517578 -48.03499984741211,54.470001220703125 -48.03499984741211,54.470001220703125 C-53.095001220703125,57.400001525878906 -59.564998626708984,55.65999984741211 -62.48500061035156,50.599998474121094 C-62.48500061035156,50.599998474121094 -75.05500030517578,28.81999969482422 -75.05500030517578,28.81999969482422 C-77.98500061035156,23.760000228881836 -76.24500274658203,17.290000915527344 -71.18499755859375,14.369999885559082 C-71.18499755859375,14.369999885559082 -61.154998779296875,8.579999923706055 -61.154998779296875,8.579999923706055 C-61.54499816894531,5.769999980926514 -61.76499938964844,2.9100000858306885 -61.76499938964844,0 C-61.76499938964844,-2.9100000858306885 -61.54499816894531,-5.78000020980835 -61.154998779296875,-8.579999923706055 C-61.154998779296875,-8.579999923706055 -71.18499755859375,-14.369999885559082 -71.18499755859375,-14.369999885559082 C-76.24500274658203,-17.290000915527344 -77.9749984741211,-23.760000228881836 -75.05500030517578,-28.81999969482422 C-75.05500030517578,-28.81999969482422 -62.48500061035156,-50.599998474121094 -62.48500061035156,-50.599998474121094 C-59.564998626708984,-55.65999984741211 -53.095001220703125,-57.38999938964844 -48.03499984741211,-54.470001220703125 C-48.03499984741211,-54.470001220703125 -38.005001068115234,-48.68000030517578 -38.005001068115234,-48.68000030517578 C-33.51499938964844,-52.189998626708984 -28.524999618530273,-55.099998474121094 -23.155000686645508,-57.27000045776367 C-23.155000686645508,-57.27000045776367 -23.155000686645508,-68.83999633789062 -23.155000686645508,-68.83999633789062 C-23.155000686645508,-74.68000030517578 -18.415000915527344,-79.41999816894531 -12.574999809265137,-79.41999816894531 C-12.574999809265137,-79.41999816894531 12.574999809265137,-79.41999816894531 12.574999809265137,-79.41999816894531 C18.415000915527344,-79.41999816894531 23.155000686645508,-74.68000030517578 23.155000686645508,-68.83999633789062 C23.155000686645508,-68.83999633789062 23.155000686645508,-57.27000045776367 23.155000686645508,-57.27000045776367 C28.524999618530273,-55.099998474121094 33.51499938964844,-52.189998626708984 38.005001068115234,-48.68000030517578 C38.005001068115234,-48.68000030517578 48.03499984741211,-54.470001220703125 48.03499984741211,-54.470001220703125 C53.095001220703125,-57.38999938964844 59.564998626708984,-55.65999984741211 62.48500061035156,-50.599998474121094 C62.48500061035156,-50.599998474121094 75.05500030517578,-28.81999969482422 75.05500030517578,-28.81999969482422 C77.98500061035156,-23.760000228881836 76.24500274658203,-17.290000915527344 71.18499755859375,-14.369999885559082 C71.18499755859375,-14.369999885559082 61.154998779296875,-8.579999923706055 61.154998779296875,-8.579999923706055 C61.54499816894531,-5.769999980926514 61.76499938964844,-2.9100000858306885 61.76499938964844,0 C61.76499938964844,2.9100000858306885 61.54499816894531,5.78000020980835 61.154998779296875,8.579999923706055z M31.594999313354492,0 C31.594999313354492,-17.450000762939453 17.44499969482422,-31.600000381469727 -0.004999999888241291,-31.600000381469727 C-17.454999923706055,-31.600000381469727 -31.604999542236328,-17.450000762939453 -31.604999542236328,0 C-31.604999542236328,17.450000762939453 -17.454999923706055,31.600000381469727 -0.004999999888241291,31.600000381469727 C17.44499969482422,31.600000381469727 31.594999313354492,17.450000762939453 31.594999313354492,0z"
                  />
                </g>
              </g>
            </g>
          </g>
        </g>
      </svg>
    </div>
  );
}
