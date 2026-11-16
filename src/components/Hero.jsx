"use client";

import { useEffect, useState } from "react";
import SkyCanvas from "./SkyCanvas";

export default function Hero() {
  const [scrollFactor, setScrollFactor] = useState(0);

  useEffect(() => {
    function handleScroll() {
      // Over the first 400px of scroll, calculate progress from 0 to 1
      const scrollY = window.scrollY || window.pageYOffset;
      const progress = Math.min(Math.max(scrollY / 400, 0), 1);
      setScrollFactor(progress);
    }

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Increase intensity on scroll without changing the colors or animation:
  // Brightness: 1.0 (base) -> 1.35
  // Scale: 1.0 -> 1.15
  const brightness = 1.0 + scrollFactor * 0.35;
  const scale = 1.0 + scrollFactor * 0.15;

  return (
    <section className="hero" id="hero">
      <style
        dangerouslySetInnerHTML={{
          __html: `
            @media (max-width: 860px) {
              .hero {
                min-height: calc(100vh - 130px) !important;
                min-height: calc(100dvh - 130px) !important;
                padding: 110px 20px 48px !important;
                display: flex !important;
                flex-direction: column !important;
                align-items: center !important;
                justify-content: center !important;
              }
              .hero-content {
                gap: 20px !important;
                margin: auto 0 !important;
              }
              .hero h1 {
                font-size: clamp(32px, 8vw, 42px) !important;
                line-height: 1.12 !important;
              }
              .hero .subtext {
                font-size: 15px !important;
                line-height: 1.55 !important;
                max-width: 92% !important;
              }
              .hero-btns {
                display: inline-flex !important;
                flex-direction: row !important;
                align-items: center !important;
                justify-content: center !important;
                gap: 12px !important;
                width: auto !important;
              }
              .hero-btns .btn {
                width: auto !important;
                padding: 10px 18px !important;
                font-size: 14px !important;
              }
            }
          `,
        }}
      />
      <SkyCanvas />

      <div className="hero-content animate-in">
        <h1>
          Ready to <span className="serif">ignite</span> your brand with hyper-speed tech?
        </h1>
        <p className="subtext">
          If you want to achieve ground-breaking growth with increased sales and profitability with paid ads, then you&apos;re in the right place.
        </p>

        <div className="hero-btns">
          <a href="#contact" className="btn btn-primary">
            Book a call
          </a>
          <a href="#clients" className="btn btn-secondary">
            Learn More
          </a>
        </div>
      </div>

      <div
        className="glow-box"
        style={{
          transform: `translateX(-50%) scale(${scale})`,
          filter: `brightness(${brightness})`,
          transition: "transform 0.15s ease-out, filter 0.15s ease-out",
        }}
      >
        <div className="glow-layer glow-1"></div>
        <div className="glow-layer glow-2"></div>
      </div>
    </section>
  );
}
