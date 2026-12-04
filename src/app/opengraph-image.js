import { ImageResponse } from "next/og";

export const alt =
  "Sky Ignition Labs — White-Label Next.js Web Engineering, AI Agents & Security Audits for Agencies";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "64px 72px",
          background:
            "radial-gradient(680px 420px at 82% 85%, rgba(255, 69, 51, 0.28) 0%, rgba(255, 69, 51, 0.06) 45%, rgba(0, 0, 0, 0) 75%), radial-gradient(520px 360px at 18% 15%, rgba(99, 102, 241, 0.16) 0%, rgba(0, 0, 0, 0) 70%), #000000",
          color: "#ffffff",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
            <div
              style={{
                width: "48px",
                height: "48px",
                borderRadius: "12px",
                background: "rgba(255, 69, 51, 0.12)",
                border: "1px solid rgba(255, 69, 51, 0.4)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <svg width="26" height="26" viewBox="0 0 24 24" fill="none">
                <path
                  d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z"
                  stroke="#ff4533"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="m12 15-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z"
                  stroke="#ff4533"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M9 12H4s.55-3.03 2-4.5c1.62-1.63 5-2.5 5-2.5"
                  stroke="#ff4533"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M15 15v5s3.03-.55 4.5-2c1.63-1.62 2.5-5 2.5-5"
                  stroke="#ff4533"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <circle cx="15" cy="9" r="1.5" fill="#ff4533" />
              </svg>
            </div>
            <span
              style={{
                fontSize: "26px",
                fontWeight: 700,
                letterSpacing: "-0.02em",
              }}
            >
              Sky Ignition Labs
            </span>
          </div>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              padding: "10px 18px",
              borderRadius: "999px",
              border: "1px solid rgba(255, 255, 255, 0.16)",
              background: "rgba(255, 255, 255, 0.05)",
              fontSize: "16px",
              color: "rgba(255, 255, 255, 0.84)",
              letterSpacing: "0.06em",
              textTransform: "uppercase",
            }}
          >
            White-Label Engineering Partner
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "22px" }}>
          <div
            style={{
              fontSize: "62px",
              fontWeight: 700,
              lineHeight: 1.08,
              letterSpacing: "-0.035em",
              maxWidth: "960px",
            }}
          >
            Next.js Websites, AI Agents &amp; Hardened Systems for Agencies.
          </div>
          <div
            style={{
              fontSize: "24px",
              lineHeight: 1.45,
              color: "rgba(255, 255, 255, 0.68)",
              maxWidth: "860px",
            }}
          >
            NDA-protected full-stack development, 24/7 voice &amp; chat automation, CRM integrations, and 15-point security audits delivered under your brand.
          </div>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderTop: "1px solid rgba(255, 255, 255, 0.12)",
            paddingTop: "24px",
            fontSize: "20px",
            color: "rgba(255, 255, 255, 0.72)",
          }}
        >
          <span>skyignitionlabs.com</span>
          <span style={{ color: "#ff4533", fontWeight: 600 }}>
            US · UK · AU · Global Agencies
          </span>
        </div>
      </div>
    ),
    { ...size }
  );
}
