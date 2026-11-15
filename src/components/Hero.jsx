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
