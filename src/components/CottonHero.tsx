"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";

export default function CottonHero() {
  const sectionRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const video = videoRef.current;
    if (!section || !video) return;

    const motion = window.matchMedia("(prefers-reduced-motion: no-preference)");
    let frame = 0;
    let visible = true;
    let desiredTime = 0;
    const slides = Array.from(section.querySelectorAll<HTMLElement>(".cotton-slide"));

    const seek = () => {
      if (video.readyState >= 1 && Number.isFinite(video.duration) && video.duration > 0 && !video.seeking) {
        const target = Math.min(desiredTime, video.duration - 0.04);
        if (Math.abs(video.currentTime - target) > 0.02) video.currentTime = target;
      }
    };
    const update = () => {
      frame = 0;
      if (!motion.matches || !visible) return;
      const rect = section.getBoundingClientRect();
      const distance = Math.max(1, section.offsetHeight - window.innerHeight);
      const progress = Math.max(0, Math.min(1, -rect.top / distance));
      section.style.setProperty("--growth-progress", String(progress));
      const position = progress * (slides.length - 1);
      const active = Math.round(position);
      slides.forEach((slide, index) => {
        const distance = Math.abs(position - index);
        slide.style.opacity = String(Math.max(0, 1 - distance * 2));
        slide.style.transform = `translate3d(0, ${Math.max(-1, Math.min(1, index - position)) * 24}px, 0)`;
        slide.inert = index !== active;
      });
      section.querySelectorAll<HTMLElement>(".cotton-indicator span").forEach((dot, index) => {
        dot.classList.toggle("is-active", index === active);
      });
      if (Number.isFinite(video.duration)) desiredTime = progress * video.duration;
      seek();
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    const configure = () => {
      section.classList.toggle("growth-enhanced", motion.matches);
      if (motion.matches) schedule();
      else {
        section.style.removeProperty("--growth-progress");
        slides.forEach(slide => { slide.removeAttribute("style"); slide.inert = false; });
      }
    };
    const observer = "IntersectionObserver" in window
      ? new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; if (visible) schedule(); }, { rootMargin: "100px" })
      : null;
    observer?.observe(section);
    video.addEventListener("loadedmetadata", schedule);
    video.addEventListener("seeked", seek);
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    motion.addEventListener("change", configure);
    configure();
    return () => {
      observer?.disconnect();
      video.removeEventListener("loadedmetadata", schedule);
      video.removeEventListener("seeked", seek);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      motion.removeEventListener("change", configure);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <section ref={sectionRef} className="cotton-journey" aria-labelledby="cotton-title">
      <div className="cotton-sticky">
        <div className="cotton-art" aria-hidden="true">
          <Image src="/media/hero/craft-poster.webp" alt="" width={960} height={540} priority sizes="(max-width: 768px) 100vw, 60vw" className="cotton-still" />
          <video ref={videoRef} className="cotton-video" muted playsInline preload="metadata" poster="/media/hero/craft-poster.webp">
            <source src="/media/hero/craft.mp4" type="video/mp4" />
          </video>
        </div>
        <div className="cotton-slides">
          <div className="cotton-copy cotton-slide">
            <p className="cinematic-eyebrow light">ROOZTEXTILE / EST. 1994</p>
            <h1 id="cotton-title">Clothing with<br /><em>purpose.</em></h1>
            <p>Thoughtful fabrics and everyday essentials for the people you dress.</p>
          </div>
          <div className="cotton-copy cotton-slide">
            <p className="cinematic-eyebrow light">FABRIC & FORM</p>
            <h2>Details make<br /><em>the difference.</em></h2>
            <p>From the cut of the fabric to the final stitch, every detail shapes how clothing feels.</p>
          </div>
          <div className="cotton-copy cotton-slide">
            <p className="cinematic-eyebrow light">THE EVERYDAY COLLECTION</p>
            <h2>Made for<br /><em>every day.</em></h2>
            <p>Explore textiles and clothing made for the moments that bring us together.</p>
            <div className="cinematic-actions">
              <a href="#the-collection" className="cinematic-button light-button">Explore the collection <span>↗</span></a>
              <Link href="/bulk-orders" className="cinematic-text-link light-link">For wholesale enquiries <span>↗</span></Link>
            </div>
          </div>
        </div>
        <div className="cotton-bottom">
          <span>THOUGHTFULLY MADE</span>
          <div className="cotton-indicator" aria-hidden="true"><span className="is-active" /><span /><span /></div>
          <span>SCROLL TO DISCOVER ↓</span>
        </div>
      </div>
    </section>
  );
}
