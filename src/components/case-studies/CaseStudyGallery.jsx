"use client";

import { useState } from "react";

export default function CaseStudyGallery({ images, gradientHeading = false }) {
  const [activeIdx, setActiveIdx] = useState(0);
  const current = images[activeIdx] || images[0];
  const hasMultiple = images.length > 1;

  const handlePrev = () => {
    setActiveIdx((prev) => (prev === 0 ? images.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setActiveIdx((prev) => (prev === images.length - 1 ? 0 : prev + 1));
  };

  return (
    <section className="csd-gallery-section">
      <div className="csd-gallery-topbar">
        <div>
          <span className="csd-sec-kicker">VISUAL SHOWCASE</span>
          <h2
            className={`csd-sec-title${gradientHeading ? " csd-grad-heading" : ""}`}
            style={{ margin: 0 }}
          >
            PROJECT GALLERY
          </h2>
        </div>

        {hasMultiple && (
          <div className="csd-gallery-ctrls">
            <button
              type="button"
              className="csd-gallery-btn"
              onClick={handlePrev}
              aria-label="Previous showcase slide"
            >
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.3"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <polyline points="15 18 9 12 15 6" />
              </svg>
            </button>
            <button
              type="button"
              className="csd-gallery-btn"
              onClick={handleNext}
              aria-label="Next showcase slide"
            >
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.3"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <polyline points="9 18 15 12 9 6" />
              </svg>
            </button>
          </div>
        )}
      </div>

      <div className="csd-gallery-stage">
        <div className="csd-gallery-img-frame">
          <img
            src={current.src}
            alt={current.title}
            width={1400}
            height={875}
            loading="lazy"
            decoding="async"
          />
        </div>

        <div className="csd-gallery-caption">
          <div className="csd-gallery-info">
            <h4>{current.title}</h4>
            <p>{current.caption}</p>
          </div>
          <div className="csd-gallery-counter">
            0{activeIdx + 1} / 0{images.length}
          </div>
        </div>
      </div>
    </section>
  );
}
