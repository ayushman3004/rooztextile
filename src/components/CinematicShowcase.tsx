"use client";

import Image from "next/image";
import CottonHero from "./CottonHero";
import StoryVideo from "./StoryVideo";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";

// Temporary studio illustrations. Replace these paths with licensed product renders
// (or a model-backed renderer) when RoozTextile garment assets are available.
const collections = [
  {
    name: "T-Shirts", number: "01", title: "Comfort in Every Thread.",
    description: "Compare cotton yarns, plant-based fibers, performance blends and jersey knits for your T-shirt collection.",
    image: "/images/showcase/tshirt.webp", href: "/products?category=t-shirts", detail: "Soft feel / Everyday ease",
  },
  {
    name: "Shirts", number: "02", title: "Precision in Every Stitch.",
    description: "A considered collar, a clean line, and details that make getting dressed feel effortless. Explore shirting by brand.",
    image: "/images/showcase/shirt.webp", href: "/products?category=shirts", detail: "Clean lines / Considered details",
  },
  {
    name: "Pants", number: "03", title: "Built for Everyday Performance.",
    description: "Explore trouser fabrics by brand and request a shade card for your next order.",
    image: "/images/showcase/pants.webp", href: "/products?category=pants", detail: "Easy movement / Everyday wear",
  },
];

export default function CinematicShowcase() {
  const stageRef = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);
  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;
    const media = window.matchMedia("(min-width: 900px) and (prefers-reduced-motion: no-preference)");
    let frame = 0;
    let lastActive = -1;
    let stageInView = true;
    const panels = Array.from(stage.querySelectorAll<HTMLElement>(".showcase-panel"));
    const update = () => {
      frame = 0;
      if (!media.matches) {
        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
        panels.forEach(panel => {
          const rect = panel.getBoundingClientRect();
          const progress = Math.max(-1, Math.min(1, (rect.top + rect.height / 2 - window.innerHeight / 2) / (window.innerHeight / 2)));
          panel.style.setProperty("--garment-rotate", `${progress * 3}deg`);
          panel.style.setProperty("--garment-turn", `${progress * 8}deg`);
          panel.style.setProperty("--garment-scale", String(1 - Math.abs(progress) * 0.05));
        });
        return;
      }
      const rect = stage.getBoundingClientRect();
      const distance = Math.max(1, stage.offsetHeight - window.innerHeight);
      const progress = Math.max(0, Math.min(1, -rect.top / distance));
      const position = progress * 2;
      const current = Math.max(0, Math.min(2, Math.round(position)));
      if (current !== lastActive) { lastActive = current; setActive(current); }
      panels.forEach((panel, index) => {
        const delta = position - index;
        const visibility = Math.max(0, 1 - Math.abs(delta));
        panel.style.setProperty("--panel-opacity", String(visibility));
        panel.style.setProperty("--panel-shift", `${Math.max(-1, Math.min(1, -delta)) * 28}%`);
        panel.style.setProperty("--garment-rotate", `${Math.max(-1, Math.min(1, delta)) * -8}deg`);
        panel.style.setProperty("--garment-turn", `${Math.max(-1, Math.min(1, delta)) * -18}deg`);
        panel.style.setProperty("--garment-scale", String(1 - Math.min(1, Math.abs(delta)) * 0.12));
        panel.style.pointerEvents = current === index ? "auto" : "none";
        panel.inert = current !== index;
      });
    };
    const schedule = () => { if (stageInView && !frame) frame = requestAnimationFrame(update); };
    const observer = "IntersectionObserver" in window ? new IntersectionObserver(([entry]) => {
      stageInView = entry.isIntersecting;
      if (stageInView) schedule();
    }, { rootMargin: "100px" }) : null;
    observer?.observe(stage);
    const configure = () => {
      stage.classList.toggle("is-enhanced", media.matches);
      if (!media.matches) panels.forEach((panel) => { panel.removeAttribute("style"); panel.inert = false; });
      schedule();
    };
    configure();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    media.addEventListener("change", configure);
    return () => {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      media.removeEventListener("change", configure);
      observer?.disconnect();
      if (frame) cancelAnimationFrame(frame);
      stage.classList.remove("is-enhanced");
    };
  }, []);

  useEffect(() => {
    const elements = document.querySelectorAll<HTMLElement>(".cinematic-reveal");
    if (!("IntersectionObserver" in window) || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const observer = new IntersectionObserver((entries) => entries.forEach((entry) => {
      if (entry.isIntersecting) { entry.target.classList.add("is-visible"); observer.unobserve(entry.target); }
    }), { threshold: 0.12 });
    elements.forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <CottonHero />

      <section className="craft-intro" aria-labelledby="craft-title">
        <div className="craft-story">
          <div className="craft-story-copy cinematic-reveal">
            <p className="cinematic-eyebrow">THE ROOZTEXTILE STORY / SINCE 1994</p>
            <h2 id="craft-title">From fibre<br />to fabric.<br /><em>From fabric<br />to life.</em></h2>
            <p className="craft-story-description">Every garment begins with a material and a purpose. From the softness of cotton to the final stitch, we bring together comfort, care and craftsmanship.</p>
            <Link href="/about" className="cinematic-text-link">Discover our story <span>↗</span></Link>
          </div>
          <StoryVideo />
        </div>
      </section>

      <section ref={stageRef} id="the-collection" className="showcase-stage" aria-label="Explore the clothing collection">
        <div className="showcase-sticky">
          <div className="stage-topline"><span>THE EVERYDAY COLLECTION</span><span>THREE ESSENTIALS / ONE STORY</span></div>
          <div className="showcase-panels">
            {collections.map((item, index) => (
              <article key={item.name} className={`showcase-panel panel-${index + 1}`}>
                <div className="stage-copy">
                  <p className="cinematic-eyebrow">{item.number} / {item.name.toUpperCase()}</p>
                  <h2>{item.title}</h2>
                  <p className="stage-description">{item.description}</p>
                  <Link href={item.href} className="cinematic-text-link">Explore {item.name} <span>↗</span></Link>
                </div>
                <div className="stage-visual">
                  <span className="stage-visual-number" aria-hidden="true">{item.number}</span>
                  <div className="garment-shadow" />
                  <Image src={item.image} alt={`Illustrative ${item.name.toLowerCase()} studio render`} fill sizes="(max-width: 899px) 85vw, 50vw" className="garment-image" />
                  <span className="visual-caption">{item.detail}</span>
                </div>
              </article>
            ))}
          </div>
          <div className="stage-progress" aria-label={`Collection ${active + 1} of 3`}>
            {collections.map((item, index) => <span key={item.name} className={active === index ? "active" : ""}><i />{item.number} <b>{item.name}</b></span>)}
          </div>
        </div>
      </section>

      <section className="collection-reveal" aria-labelledby="collection-heading">
        <div className="collection-heading cinematic-reveal"><div><p className="cinematic-eyebrow">THE COLLECTION / 01—03</p><h2 id="collection-heading">The pieces that<br /><em>bring it all together.</em></h2></div><p>Considered essentials for the way we live, learn and move.</p></div>
        <div className="collection-grid">
          {collections.map((item, index) => <Link href={item.href} className={`collection-card cinematic-reveal card-${index + 1}`} key={item.name}>
            <div className="collection-card-art"><span className="card-number">{item.number} / 03</span><Image src={item.image} alt="" fill sizes="(max-width: 700px) 90vw, 33vw" className="card-garment" /></div>
            <div className="collection-card-info"><div><span>THE EVERYDAY COLLECTION</span><h3>{item.name}</h3></div><span className="card-arrow" aria-label={`Explore ${item.name}`}>↗</span></div>
          </Link>)}
        </div>
      </section>


    </>
  );
}
