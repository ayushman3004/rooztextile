"use client";

import { useEffect, useRef } from "react";

type AmbientVideoProps = {
  src: string;
  poster: string;
  className?: string;
};

export default function AmbientVideo({ src, poster, className }: AmbientVideoProps) {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let visible = !("IntersectionObserver" in window);
    const update = () => {
      if (visible && !motion.matches) void video.play().catch(() => {});
      else video.pause();
    };
    const observer = "IntersectionObserver" in window
      ? new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; update(); }, { threshold: 0.1 })
      : null;
    observer?.observe(video);
    motion.addEventListener("change", update);
    update();
    return () => { observer?.disconnect(); motion.removeEventListener("change", update); video.pause(); };
  }, []);

  return <video ref={ref} className={className} src={src} poster={poster} muted loop playsInline preload="none" aria-hidden="true" />;
}
