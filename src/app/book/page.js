"use client";

import Script from "next/script";
import { SvgSprites, Navbar, Footer } from "@/components";

export default function BookCallPage() {
  return (
    <>
      <SvgSprites />
      <Navbar />
      <Script
        src="https://assets.calendly.com/assets/external/widget.js"
        strategy="afterInteractive"
      />
      <main
        style={{
          background: "#000000",
          minHeight: "100vh",
          paddingTop: "124px",
          paddingBottom: "72px",
          fontFamily: "var(--font-main), 'Satoshi', sans-serif",
        }}
      >
        <div className="container" style={{ maxWidth: "1060px" }}>
          <div className="section-header" style={{ marginBottom: "28px" }}>
            <span className="badge">BOOK A PARTNER CALL</span>
            <h1>
              Schedule Your{" "}
              <span className="serif">Intro Call.</span>
            </h1>
            <p className="subtext">
              Pick a time that works for you. We&apos;ll walk through our live builds, share our partner rate sheet, and scope your next client project.
            </p>
          </div>

          <div
            style={{
              background: "#0a0b0e",
              border: "1px solid rgba(255, 255, 255, 0.1)",
              borderRadius: "18px",
              overflow: "hidden",
              padding: "8px",
              boxShadow: "0 24px 64px rgba(0, 0, 0, 0.7)",
            }}
          >
            <div
              className="calendly-inline-widget"
              data-url="https://calendly.com/skyignitionx?primary_color=ff4433"
              style={{ minWidth: "320px", height: "700px" }}
            />
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
