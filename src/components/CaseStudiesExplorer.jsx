"use client";

import { useState } from "react";
import Link from "next/link";

const CATEGORIES = [
  "All Builds",
  "Booking & Funnels",
  "SaaS & Platforms",
  "Luxury & Brand",
];

function CaseStudyCard({ study, isFirst }) {
  const [imgIdx, setImgIdx] = useState(0);
  const hasMultiple = study.images.length > 1;

  const prevImg = (e) => {
    e.stopPropagation();
    setImgIdx((prev) => (prev === 0 ? study.images.length - 1 : prev - 1));
  };

  const nextImg = (e) => {
    e.stopPropagation();
    setImgIdx((prev) => (prev === study.images.length - 1 ? 0 : prev + 1));
  };

  return (
    <article className="cs-card">
      <div className="cs-info">
        <div className="cs-kicker-row">
          <span className="cs-num">{study.num}</span>
          <span className="cs-kicker-dot" />
          <span className="cs-kicker-text">{study.kicker}</span>
        </div>

        <h2 className="cs-title">{study.title}</h2>
        <p className="cs-desc">{study.description}</p>

        <div className="cs-tags">
          {study.tags.map((t) => (
            <span key={t} className="cs-tag">
              {t}
            </span>
          ))}
        </div>

        <div className="cs-actions">
          <Link href={study.href} className="cs-view-btn">
            <span>EXPLORE DEEP-DIVE CASE STUDY</span>
            <span className="cs-view-icon-box" aria-hidden="true">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                <line x1="7" y1="17" x2="17" y2="7" />
                <polyline points="7 7 17 7 17 17" />
              </svg>
            </span>
          </Link>
        </div>
      </div>

      <div className="cs-media-frame">
        <img
          src={study.images[imgIdx]}
          alt={`${study.title} screen ${imgIdx + 1}`}
          width={1200}
          height={750}
          loading={isFirst ? "eager" : "lazy"}
          decoding="async"
          className="cs-media-img"
        />

        {hasMultiple && (
          <>
            <button
              type="button"
              className="cs-arrow cs-arrow-left"
              onClick={prevImg}
              aria-label="Previous screenshot"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <polyline points="15 18 9 12 15 6" />
              </svg>
            </button>

            <button
              type="button"
              className="cs-arrow cs-arrow-right"
              onClick={nextImg}
              aria-label="Next screenshot"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <polyline points="9 18 15 12 9 6" />
              </svg>
            </button>

            <div className="cs-dots">
              {study.images.map((src, idx) => (
                <button
                  key={src}
                  type="button"
                  aria-label={`Screenshot ${idx + 1}`}
                  onClick={() => setImgIdx(idx)}
                  className={`cs-dot ${imgIdx === idx ? "active" : ""}`}
                />
              ))}
            </div>
          </>
        )}
      </div>
    </article>
  );
}

export default function CaseStudiesExplorer({ studies }) {
  const [activeCategory, setActiveCategory] = useState("All Builds");

  const filtered =
    activeCategory === "All Builds"
      ? studies
      : studies.filter((s) => s.category === activeCategory);

  return (
    <>
      <div className="cs-filters">
        {CATEGORIES.map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setActiveCategory(cat)}
            className={`cs-filter-btn ${activeCategory === cat ? "active" : ""}`}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="cs-list">
        {filtered.map((study, idx) => (
          <CaseStudyCard key={study.id} study={study} isFirst={idx === 0} />
        ))}
      </div>
    </>
  );
}
