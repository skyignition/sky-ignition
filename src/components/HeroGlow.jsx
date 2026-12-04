"use client";

import { useEffect, useRef } from "react";

export default function HeroGlow() {
  const glowRef = useRef(null);

  useEffect(() => {
    const el = glowRef.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let rafId = null;
    const update = () => {
      rafId = null;
      const scrollY = window.scrollY || window.pageYOffset;
      const progress = Math.min(Math.max(scrollY / 400, 0), 1);
      const scale = 1.0 + progress * 0.15;
      const opacity = 0.88 + progress * 0.12;
      el.style.transform = `translate3d(-50%, 0, 0) scale(${scale})`;
      el.style.opacity = String(opacity);
    };

    const onScroll = () => {
      if (rafId === null) {
        rafId = window.requestAnimationFrame(update);
      }
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (rafId !== null) window.cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <div
      ref={glowRef}
      className="glow-box"
      aria-hidden="true"
      style={{
        transform: "translate3d(-50%, 0, 0) scale(1)",
        transition: "transform 0.15s ease-out, opacity 0.15s ease-out",
      }}
    >
      <div className="glow-layer glow-1" />
      <div className="glow-layer glow-2" />
    </div>
  );
}
