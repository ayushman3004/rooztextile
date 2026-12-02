"use client";

import { useLayoutEffect, useRef } from "react";

// A return to the homepage during client-side navigation should not replay the intro.
let introPlayed = false;

export default function OpeningIntro() {
  const screenRef = useRef<HTMLDivElement>(null);
  const logoRef = useRef<HTMLDivElement>(null);
  const backdropRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const screen = screenRef.current;
    const logo = logoRef.current;
    const backdrop = backdropRef.current;
    const target = document.querySelector<HTMLElement>(".header-brand");
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (!screen || !logo || !backdrop) return;
    if (introPlayed || motion.matches || !target || typeof logo.animate !== "function") {
      screen.hidden = true;
      return;
    }
    screen.hidden = false;

    let done = false;
    let moveTimer = 0;
    let fallbackTimer = 0;
    const animations: Animation[] = [];
    const root = document.documentElement;
    const oldOverflow = root.style.overflow;
    const regions = Array.from(document.querySelectorAll<HTMLElement>(".site-header, main > :not(.opening-intro), .site-footer, .site-chat, .floating-contact-button"));
    const inertStates = regions.map(region => region.inert);
    root.style.overflow = "hidden";
    root.classList.add("intro-playing");
    regions.forEach(region => { region.inert = true; });

    const release = (completed: boolean) => {
      if (done) return;
      done = true;
      window.clearTimeout(moveTimer);
      window.clearTimeout(fallbackTimer);
      animations.forEach(animation => animation.cancel());
      motion.removeEventListener("change", onMotionChange);
      window.removeEventListener("resize", onResize);
      root.style.overflow = oldOverflow;
      root.classList.remove("intro-playing");
      regions.forEach((region, index) => { region.inert = inertStates[index]; });
      screen.hidden = true;
      if (completed) introPlayed = true;
    };
    const onMotionChange = () => { if (motion.matches) release(true); };
    const onResize = () => release(true);
    motion.addEventListener("change", onMotionChange);
    window.addEventListener("resize", onResize);

    moveTimer = window.setTimeout(() => {
      const destination = target.getBoundingClientRect();
      const width = logo.offsetWidth;
      const height = logo.offsetHeight;
      const scale = 2;
      const startX = (window.innerWidth - width * scale) / 2;
      const startY = (window.innerHeight - height * scale) / 2;
      logo.style.left = "0";
      logo.style.top = "0";
      logo.style.transformOrigin = "top left";
      const movingLogo = logo.animate([
        { transform: `translate3d(${startX}px, ${startY}px, 0) scale(${scale})` },
        { transform: `translate3d(${destination.left}px, ${destination.top}px, 0) scale(1)` },
      ], { duration: 1000, easing: "cubic-bezier(.76, 0, .24, 1)", fill: "forwards" });
      animations.push(movingLogo);
      animations.push(backdrop.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 500, delay: 500, easing: "ease-in-out", fill: "forwards" }));
      void movingLogo.finished.then(() => release(true)).catch(() => {});
    }, 1100);
    fallbackTimer = window.setTimeout(() => release(true), 3500);
    return () => release(false);
  }, []);

  return <div className="opening-intro" ref={screenRef} aria-hidden="true">
    <div className="opening-intro-backdrop" ref={backdropRef} />
    <div className="opening-intro-logo header-brand" ref={logoRef}>
      <span>RoozTextile</span><small>EST. 1994</small>
    </div>
  </div>;
}
