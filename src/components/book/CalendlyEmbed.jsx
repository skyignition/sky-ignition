"use client";

import { useEffect, useRef, useState } from "react";

const BASE_CALENDLY_URL =
  "https://calendly.com/skyignitionx/new-meeting?hide_gdpr_banner=1&primary_color=ff4433";

export default function CalendlyEmbed() {
  const containerRef = useRef(null);
  const [status, setStatus] = useState("loading");

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let isCancelled = false;
    const now = new Date();
    const yearMonth = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}`;
    const fullUrl = `${BASE_CALENDLY_URL}&month=${yearMonth}`;

    const initWidget = () => {
      if (isCancelled || !container || !window.Calendly) return;
      container.innerHTML = "";
      window.Calendly.initInlineWidget({
        url: fullUrl,
        parentElement: container,
      });
      setStatus("ready");
    };

    const handleError = () => {
      if (!isCancelled) setStatus("error");
    };

    if (!document.querySelector('link[href*="assets.calendly.com/assets/external/widget.css"]')) {
      const link = document.createElement("link");
      link.rel = "stylesheet";
      link.href = "https://assets.calendly.com/assets/external/widget.css";
      document.head.appendChild(link);
    }

    let script = null;
    const onLoad = () => {
      if (script) script.dataset.loaded = "1";
      initWidget();
    };

    if (window.Calendly) {
      initWidget();
    } else {
      script = document.querySelector(
        'script[src="https://assets.calendly.com/assets/external/widget.js"]'
      );
      if (!script) {
        script = document.createElement("script");
        script.src = "https://assets.calendly.com/assets/external/widget.js";
        script.async = true;
        document.body.appendChild(script);
      } else if (script.dataset.loaded === "1" && window.Calendly) {
        initWidget();
      }
      script.addEventListener("load", onLoad);
      script.addEventListener("error", handleError);
    }

    return () => {
      isCancelled = true;
      script?.removeEventListener("load", onLoad);
      script?.removeEventListener("error", handleError);
      container.innerHTML = "";
    };
  }, []);

  return (
    <div style={{ position: "relative", width: "100%", minHeight: "700px", background: "#ffffff", borderRadius: "14px", overflow: "hidden" }}>
      {status !== "ready" && (
        <div
          role="status"
          aria-live="polite"
          style={{
            position: "absolute",
            inset: 0,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            gap: "12px",
            background: "#fafafa",
            color: "#52525b",
            fontSize: "14px",
            fontWeight: 500,
            zIndex: 1,
            padding: "24px",
            textAlign: "center",
          }}
        >
          {status === "error" ? (
            <a
              href={BASE_CALENDLY_URL}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                padding: "10px 18px",
                borderRadius: "8px",
                background: "#ff4433",
                color: "#ffffff",
                fontWeight: 600,
                textDecoration: "none",
              }}
            >
              Book directly on Calendly
            </a>
          ) : (
            <>
              <span
                aria-hidden="true"
                style={{
                  width: "26px",
                  height: "26px",
                  borderRadius: "50%",
                  border: "2.5px solid rgba(255, 68, 51, 0.22)",
                  borderTopColor: "#ff4433",
                  animation: "calendlySpin 0.8s linear infinite",
                }}
              />
              <span>Loading live calendar slots...</span>
            </>
          )}
        </div>
      )}
      <div
        ref={containerRef}
        style={{ minWidth: "320px", height: "700px", width: "100%" }}
      />
      <style
        dangerouslySetInnerHTML={{
          __html: `
            @keyframes calendlySpin {
              to { transform: rotate(360deg); }
            }
          `,
        }}
      />
    </div>
  );
}
