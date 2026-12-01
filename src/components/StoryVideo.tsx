"use client";

import { useEffect, useRef } from "react";

export default function StoryVideo() {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video || !("IntersectionObserver" in window)) return;

    const motion = window.matchMedia("(prefers-reduced-motion: no-preference)");
    const threshold = 0.5;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.intersectionRatio < threshold) return;

      observer.disconnect();
      if (motion.matches && video.paused && video.currentTime === 0) {
        void video.play().catch(() => {
          // The native controls remain available if autoplay is blocked.
        });
      }
    }, { threshold });

    observer.observe(video);
    return () => observer.disconnect();
  }, []);

  return (
    <video
      ref={videoRef}
      className="story-video"
      src="/media/story/fabric.mp4"
      poster="/media/story/fabric-poster.webp"
      width={960}
      height={540}
      controls
      muted
      playsInline
      preload="none"
      aria-label="Fabric being folded on a tailoring table"
    />
  );
}
