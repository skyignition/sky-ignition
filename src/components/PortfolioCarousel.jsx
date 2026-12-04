"use client";

import { useState, useEffect, useCallback, useRef } from "react";
import Link from "next/link";

function getCircularOffset(index, activeIndex, total) {
  let diff = index - activeIndex;
  if (diff > total / 2) diff -= total;
  if (diff < -total / 2) diff += total;
  return diff;
}

function getStackStyle(offset) {
  const abs = Math.abs(offset);

  if (abs === 0) {
    return {
      transform: "translate3d(0%, 0px, 0px) rotate(0deg) scale(1)",
      opacity: 1,
      filter: "brightness(1)",
      zIndex: 20,
      pointerEvents: "auto",
      willChange: "transform, opacity",
    };
  }

  if (abs === 1) {
    const dir = offset > 0 ? 1 : -1;
    return {
      transform: `translate3d(${dir * 16}%, 8px, -60px) rotate(${dir * 4.5}deg) scale(0.92)`,
      opacity: 0.92,
      filter: "brightness(0.68)",
      zIndex: 12,
      pointerEvents: "auto",
      willChange: "transform, opacity",
    };
  }

  if (abs === 2) {
    const dir = offset > 0 ? 1 : -1;
    return {
      transform: `translate3d(${dir * 26}%, 16px, -120px) rotate(${dir * 8}deg) scale(0.84)`,
      opacity: 0.45,
      filter: "brightness(0.45)",
      zIndex: 6,
      pointerEvents: "auto",
      willChange: "transform, opacity",
    };
  }

  const dir = offset > 0 ? 1 : -1;
  return {
    transform: `translate3d(${dir * 32}%, 22px, -180px) rotate(${dir * 10}deg) scale(0.76)`,
    opacity: 0,
    filter: "brightness(0.35)",
    zIndex: 1,
    pointerEvents: "none",
  };
}

export default function PortfolioCarousel({ slides }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const touchStartX = useRef(null);
  const containerRef = useRef(null);
  const inViewRef = useRef(false);
  const total = slides.length;

  const handlePrev = useCallback(() => {
    setActiveIndex((prev) => (prev === 0 ? total - 1 : prev - 1));
  }, [total]);

  const handleNext = useCallback(() => {
    setActiveIndex((prev) => (prev === total - 1 ? 0 : prev + 1));
  }, [total]);

  const handleTouchStart = (e) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e) => {
    if (touchStartX.current === null) return;
    const diff = e.changedTouches[0].clientX - touchStartX.current;
    if (Math.abs(diff) > 36) {
      if (diff > 0) handlePrev();
      else handleNext();
    }
    touchStartX.current = null;
  };

  useEffect(() => {
    const el = containerRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        inViewRef.current = entry.isIntersecting;
      },
      { threshold: 0.2 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (!inViewRef.current) return;
      const tag = e.target?.tagName;
      if (
        tag === "INPUT" ||
        tag === "TEXTAREA" ||
        tag === "SELECT" ||
        e.target?.isContentEditable
      ) {
        return;
      }
      if (e.key === "ArrowLeft") handlePrev();
      if (e.key === "ArrowRight") handleNext();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [handlePrev, handleNext]);

  const current = slides[activeIndex];

  return (
    <div
      ref={containerRef}
      className="pcs-stack-container"
      role="region"
      aria-roledescription="carousel"
      aria-label="Featured client builds"
      style={{ position: "relative", zIndex: 2 }}
    >
      <div className="pcs-big-orb" aria-hidden="true">
        <div className="glow-layer glow-1" />
        <div className="glow-layer glow-2" />
      </div>

      {/* DESKTOP & TABLET: Tilted 3D Stacking Slider */}
      <div className="pcs-desktop-only">
        <div
          className="pcs-stack-stage"
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
        >
          {slides.map((slide, idx) => {
            const offset = getCircularOffset(idx, activeIndex, total);
            const isActive = offset === 0;
            const isNear = Math.abs(offset) <= 2;
            return (
              <div
                key={slide.id}
                className={`pcs-stack-card ${isActive ? "is-active" : ""}`}
                style={getStackStyle(offset)}
                onClick={() => {
                  if (!isActive) setActiveIndex(idx);
                }}
                onKeyDown={(e) => {
                  if (!isActive && (e.key === "Enter" || e.key === " ")) {
                    e.preventDefault();
                    setActiveIndex(idx);
                  }
                }}
                role={!isActive ? "button" : undefined}
                tabIndex={isNear && !isActive ? 0 : -1}
                aria-hidden={!isNear ? "true" : undefined}
                aria-label={!isActive ? `Select ${slide.count} ${slide.project}` : undefined}
              >
                <img
                  src={slide.image}
                  alt={`${slide.project} — ${slide.category} case study preview`}
                  className="pcs-stack-img"
                  width={1200}
                  height={750}
                  loading="lazy"
                  decoding="async"
                  draggable={false}
                />
              </div>
            );
          })}

          <div className="pcs-float-arrows">
            <button
              type="button"
              onClick={handlePrev}
              className="pcs-float-arrow"
              aria-label="Previous project"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <polyline points="15 18 9 12 15 6" />
              </svg>
            </button>

            <button
              type="button"
              onClick={handleNext}
              className="pcs-float-arrow"
              aria-label="Next project"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <polyline points="9 18 15 12 9 6" />
              </svg>
            </button>
          </div>
        </div>

        <div className="pcs-dots-row">
          {slides.map((slide, idx) => (
            <button
              key={slide.id}
              type="button"
              aria-label={`Go to ${slide.count} ${slide.project}`}
              aria-current={activeIndex === idx ? "true" : undefined}
              onClick={() => setActiveIndex(idx)}
              className={`pcs-dot-btn ${activeIndex === idx ? "active" : ""}`}
            />
          ))}
        </div>

        <div className="pcs-bottom-bar">
          <div className="pcs-bottom-text" aria-live="polite">
            <h3 className="pcs-bottom-title">
              <span className="pcs-count-inline">{current.count}.</span>
              {current.project}
            </h3>
            <p className="pcs-bottom-desc">
              {current.category} - {current.description}
            </p>
          </div>

          <div className="pcs-bottom-actions">
            <Link href={current.href} className="pcs-btn-primary">
              <span>{current.cta}</span>
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <line x1="5" y1="12" x2="19" y2="12" />
                <polyline points="12 5 19 12 12 19" />
              </svg>
            </Link>

            <Link href="/case-studies" className="pcs-btn-secondary">
              <span>View All Case Studies</span>
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <line x1="5" y1="12" x2="19" y2="12" />
                <polyline points="12 5 19 12 12 19" />
              </svg>
            </Link>
          </div>
        </div>
      </div>

      {/* MOBILE: Clean Unified Swipe Showcase Card */}
      <div className="pcs-mobile-only">
        <div className="pcs-mob-card">
          <div
            className="pcs-mob-viewport"
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
          >
            <div
              className="pcs-mob-track"
              style={{ transform: `translate3d(-${activeIndex * 100}%, 0, 0)` }}
            >
              {slides.map((slide) => (
                <div key={`mob-${slide.id}`} className="pcs-mob-slide">
                  <img
                    src={slide.image}
                    alt={`${slide.project} — ${slide.category} case study preview`}
                    className="pcs-mob-img"
                    width={800}
                    height={500}
                    loading="lazy"
                    decoding="async"
                    draggable={false}
                  />
                </div>
              ))}
            </div>
          </div>

          <div className="pcs-mob-body">
            <div className="pcs-mob-meta-row" aria-live="polite">
              <span className="pcs-mob-cat">{current.category}</span>
              <span className="pcs-mob-counter">
                {current.count} / {String(total).padStart(2, "0")}
              </span>
            </div>

            <h3 className="pcs-mob-title">{current.project}</h3>

            <div className="pcs-mob-nav-row">
              <div className="pcs-mob-progress-track">
                <div
                  className="pcs-mob-progress-fill"
                  style={{
                    transform: `scaleX(${(activeIndex + 1) / total})`,
                    transformOrigin: "left",
                    width: "100%",
                  }}
                />
              </div>
              <div className="pcs-mob-arrows">
                <button
                  type="button"
                  onClick={handlePrev}
                  className="pcs-mob-arrow-btn"
                  aria-label="Previous project"
                >
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <polyline points="15 18 9 12 15 6" />
                  </svg>
                </button>
                <button
                  type="button"
                  onClick={handleNext}
                  className="pcs-mob-arrow-btn"
                  aria-label="Next project"
                >
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <polyline points="9 18 15 12 9 6" />
                  </svg>
                </button>
              </div>
            </div>

            <div className="pcs-mob-actions">
              <Link href={current.href} className="pcs-mob-cta">
                <span>{current.cta}</span>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <line x1="5" y1="12" x2="19" y2="12" />
                  <polyline points="12 5 19 12 12 19" />
                </svg>
              </Link>
              <Link href="/case-studies" className="pcs-mob-all-link">
                <span>View all {total} case studies</span>
                <span aria-hidden="true">→</span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
