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
    if (!observeViewport || hasError) return;
    const video = videoRef.current;
    if (!video || typeof IntersectionObserver === "undefined") return;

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
      preload={observeViewport ? "none" : "metadata"}
      autoPlay={!observeViewport}
      loop
      muted
      playsInline
      controls
      controlsList="nodownload"
      onError={() => setHasError(true)}
    />
  );
}
