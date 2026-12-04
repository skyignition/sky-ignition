"use client";

import { useState, useEffect, useRef, useCallback } from "react";

function LazyGridVideo({ src, paused }) {
  const videoRef = useRef(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = videoRef.current;
    if (!el) return;
    if (typeof IntersectionObserver === "undefined") {
      el.src = src;
      return;
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        setInView(entry.isIntersecting);
      },
      { rootMargin: "150px 0px" }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [src]);

  useEffect(() => {
    const el = videoRef.current;
    if (!el) return;
    const prefersReducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    if (inView && !paused && !prefersReducedMotion) {
      el.play().catch(() => {});
    } else {
      el.pause();
    }
  }, [inView, paused]);

  return (
    <video
      ref={videoRef}
      src={inView ? src : undefined}
      loop
      muted
      playsInline
      preload="none"
      controlsList="nodownload"
      disablePictureInPicture
      onContextMenu={(e) => e.preventDefault()}
      className="labs-video"
    />
  );
}

export default function LabsBuildsGallery({ videos }) {
  const [activeVideo, setActiveVideo] = useState(null);
  const thumbRefs = useRef({});

  const goPrev = useCallback(() => {
    setActiveVideo((curr) => {
      if (!curr) return null;
      const prevIdx = (curr.id - 2 + videos.length) % videos.length;
      return videos[prevIdx];
    });
  }, [videos]);

  const goNext = useCallback(() => {
    setActiveVideo((curr) => {
      if (!curr) return null;
      const nextIdx = curr.id % videos.length;
      return videos[nextIdx];
    });
  }, [videos]);

  const closeBtnRef = useRef(null);
  const lastFocusedRef = useRef(null);

  const openVideo = (item, triggerEl) => {
    lastFocusedRef.current = triggerEl || document.activeElement;
    setActiveVideo(item);
  };

  const closeLightbox = useCallback(() => {
    setActiveVideo(null);
    lastFocusedRef.current?.focus?.();
  }, []);

  useEffect(() => {
    if (!activeVideo) return;
    const onKeyDown = (e) => {
      if (e.key === "Escape") {
        closeLightbox();
      } else if (e.key === "ArrowRight") {
        goNext();
      } else if (e.key === "ArrowLeft") {
        goPrev();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activeVideo, goNext, goPrev, closeLightbox]);

  useEffect(() => {
    if (!activeVideo) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeBtnRef.current?.focus();
    const thumb = thumbRefs.current[activeVideo.id];
    if (thumb) {
      thumb.scrollIntoView({
        behavior: "smooth",
        block: "nearest",
        inline: "center",
      });
    }
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [activeVideo]);

  return (
    <>
      <div id="labs-builds-grid" className="labs-grid">
        {videos.map((item) => (
          <article
            key={item.id}
            className="labs-card"
            role="button"
            tabIndex={0}
            aria-label={`Open ${item.title}`}
            onClick={(e) => openVideo(item, e.currentTarget)}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                openVideo(item, e.currentTarget);
              }
            }}
          >
            <div className="labs-video-wrap" aria-hidden="true">
              <LazyGridVideo src={item.src} paused={Boolean(activeVideo)} />
            </div>
          </article>
        ))}
      </div>

      {activeVideo && (
        <div
          className="labs-gallery-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="labs-lightbox-title"
          onClick={closeLightbox}
        >
          <div
            className="labs-gallery-top"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="labs-gallery-meta" aria-live="polite">
              <h2 id="labs-lightbox-title" className="sr-only">
                {activeVideo.title}
              </h2>
              <span
                className="labs-gallery-counter"
                aria-label={`Build ${activeVideo.id} of ${videos.length}`}
              >
                {activeVideo.code} / {String(videos.length).padStart(2, "0")}
              </span>
            </div>

            <button
              ref={closeBtnRef}
              type="button"
              className="labs-gallery-close"
              onClick={closeLightbox}
              aria-label="Close gallery"
            >
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <line x1="18" y1="6" x2="6" y2="18" />
                <line x1="6" y1="6" x2="18" y2="18" />
              </svg>
            </button>
          </div>

          <div
            className="labs-gallery-stage"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="labs-gallery-frame">
              <button
                type="button"
                className="labs-gallery-nav prev"
                onClick={goPrev}
                aria-label="Previous project"
              >
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <polyline points="15 18 9 12 15 6" />
                </svg>
              </button>

              <video
                key={activeVideo.src}
                src={activeVideo.src}
                aria-label={activeVideo.title}
                autoPlay
                loop
                muted
                controls
                controlsList="nodownload"
                disablePictureInPicture
                onContextMenu={(e) => e.preventDefault()}
                playsInline
                className="labs-gallery-video"
              />

              <button
                type="button"
                className="labs-gallery-nav next"
                onClick={goNext}
                aria-label="Next project"
              >
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <polyline points="9 18 15 12 9 6" />
                </svg>
              </button>
            </div>
          </div>

          <div
            className="labs-gallery-strip-wrap"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="labs-gallery-strip">
              {videos.map((item) => {
                const isActive = item.id === activeVideo.id;
                return (
                  <button
                    key={item.id}
                    ref={(el) => {
                      thumbRefs.current[item.id] = el;
                    }}
                    type="button"
                    onClick={() => setActiveVideo(item)}
                    className={`labs-thumb ${isActive ? "active" : ""}`}
                    aria-label={`View ${item.title}`}
                    aria-current={isActive ? "true" : undefined}
                  >
                    <video
                      src={item.src}
                      aria-hidden="true"
                      tabIndex={-1}
                      muted
                      playsInline
                      preload="metadata"
                      controlsList="nodownload"
                      disablePictureInPicture
                      onContextMenu={(e) => e.preventDefault()}
                      className="labs-thumb-video"
                    />
                    <span className="labs-thumb-badge">{item.code}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
