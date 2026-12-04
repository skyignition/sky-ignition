"use client";

import { useState, useRef, useEffect } from "react";

export default function CaseStudyVideo({
  src,
  fallbackImage,
  alt,
  observeViewport = false,
}) {
  const [hasError, setHasError] = useState(false);
  const videoRef = useRef(null);

  useEffect(() => {
    if (hasError) return;
    const video = videoRef.current;
    if (!video) return;

    const prefersReducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;

    if (prefersReducedMotion) {
      video.pause();
      return;
    }

    if (!observeViewport) {
      video.play().catch(() => {});
      return;
    }

    if (typeof IntersectionObserver === "undefined") return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          video.play().catch(() => {});
        } else {
          video.pause();
        }
      },
      { threshold: 0.2 }
    );
    observer.observe(video);
    return () => observer.disconnect();
  }, [observeViewport, hasError]);

  if (hasError) {
    return (
      <img
        src={fallbackImage}
        alt={alt}
        width={1280}
        height={720}
        decoding="async"
      />
    );
  }

  return (
    <video
      ref={videoRef}
      src={src}
      poster={fallbackImage}
      aria-label={alt}
      preload={observeViewport ? "none" : "metadata"}
      loop
      muted
      playsInline
      controls
      controlsList="nodownload"
      onError={() => setHasError(true)}
    />
  );
}
