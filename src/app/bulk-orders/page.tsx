"use client";

import { useState } from "react";
import Link from "next/link";
import AmbientVideo from "@/components/AmbientVideo";
import QuoteBuilderModal from "@/components/QuoteBuilderModal";
import { getSampleKitUrl, getWhatsAppUrl } from "@/lib/whatsapp";

const collections = [
  { number: "01", label: "T-shirts", category: "t-shirts", detail: "Fibers, blends & jersey knits" },
  { number: "02", label: "Shirts", category: "shirts", detail: "Shirting fabrics & brands" },
  { number: "03", label: "Suits", category: "suits", detail: "Suiting fabrics & brands" },
  { number: "04", label: "Pants", category: "pants", detail: "Trouser fabrics & brands" },
];

const steps = [
  { number: "01", title: "Tell us what you need", description: "Share the collection, fabric or brand, estimated quantity and delivery location for your order." },
  { number: "02", title: "Explore the details", description: "Discuss available fabrics, shades and swatches with our team to find the right fit for your requirements." },
  { number: "03", title: "Plan your order", description: "We’ll discuss minimum quantities, pricing and delivery timelines based on your enquiry." },
];

export default function BulkOrdersPage() {
  const [isQuoteModalOpen, setIsQuoteModalOpen] = useState(false);

  return (
    <main className="bulk-page">
      <section className="bulk-hero" aria-labelledby="bulk-title">
        <div className="bulk-hero-media">
          <AmbientVideo src="/media/about/cutting.mp4" poster="/media/about/cutting.jpg" className="bulk-video" />
          <div className="bulk-hero-shade" />
        </div>
        <div className="bulk-hero-content">
          <p className="bulk-eyebrow">ROOZTEXTILE / WHOLESALE</p>
          <h1 id="bulk-title">Good fabric.<br /><em>Better together.</em></h1>
          <p>From your first swatch to your next bulk order, let&apos;s find the right fabrics for what you&apos;re making.</p>
          <div className="bulk-actions">
            <button type="button" onClick={() => setIsQuoteModalOpen(true)} className="bulk-button bulk-button-light">Request a quote <span aria-hidden="true">↗</span></button>
            <a href="#how-it-works" className="bulk-link bulk-link-light">How it works <span aria-hidden="true">↓</span></a>
          </div>
        </div>
        <div className="bulk-hero-bottom"><span>BASED IN BURDWAN, WEST BENGAL</span><span>TEXTILES FOR EVERYDAY LIFE / EST. 1994</span></div>
      </section>

      <section id="how-it-works" className="bulk-process" aria-labelledby="bulk-process-title">
        <div className="bulk-section-heading about-reveal">
          <div><p className="bulk-eyebrow">A THOUGHTFUL APPROACH / 01—03</p><h2 id="bulk-process-title">Let&apos;s make it<br /><em>simple.</em></h2></div>
          <p>Every order starts with a conversation. Tell us what you&apos;re looking for and we&apos;ll work through the details together.</p>
        </div>
        <div className="bulk-steps">
          {steps.map(step => <article className="bulk-step about-reveal" key={step.number}>
            <span>{step.number} /</span><h3>{step.title}</h3><p>{step.description}</p>
          </article>)}
        </div>
      </section>

      <section className="bulk-collections" aria-labelledby="bulk-collections-title">
        <div className="bulk-collections-inner">
          <div className="bulk-collections-intro about-reveal">
            <p className="bulk-eyebrow">EXPLORE THE COLLECTION</p>
            <h2 id="bulk-collections-title">A place to<br /><em>begin.</em></h2>
            <p>Explore our fabric guides and brands, then tell us what you need for your next order.</p>
            <Link href="/products" className="bulk-link">View the full catalogue <span aria-hidden="true">↗</span></Link>
          </div>
          <div className="bulk-collection-list">
            {collections.map(item => <Link className="bulk-collection-item" href={`/products?category=${item.category}#browse`} key={item.category}>
              <span className="bulk-collection-number">{item.number}</span><span className="bulk-collection-name">{item.label}<small>{item.detail}</small></span><span className="bulk-collection-arrow" aria-hidden="true">↗</span>
            </Link>)}
          </div>
        </div>
      </section>

      <section className="bulk-contact" aria-labelledby="bulk-contact-title">
        <div className="bulk-contact-inner about-reveal">
          <div>
            <p className="bulk-eyebrow">READY WHEN YOU ARE</p>
            <h2 id="bulk-contact-title">Let&apos;s talk<br /><em>about your order.</em></h2>
          </div>
          <div className="bulk-contact-copy">
            <p>Looking for fabric options, swatches or a wholesale quote? We&apos;re here to help you find the next step.</p>
            <div className="bulk-contact-actions">
              <button type="button" onClick={() => setIsQuoteModalOpen(true)} className="bulk-button bulk-button-light">Request a quote <span aria-hidden="true">↗</span></button>
              <a href={getSampleKitUrl()} target="_blank" rel="noopener noreferrer" className="bulk-link bulk-link-light">Request swatches <span aria-hidden="true">↗</span></a>
              <a href={getWhatsAppUrl("Hello RoozTextile, I would like to discuss a wholesale order.")} target="_blank" rel="noopener noreferrer" className="bulk-link bulk-link-light">Chat on WhatsApp <span aria-hidden="true">↗</span></a>
            </div>
          </div>
        </div>
        <div className="bulk-contact-bottom"><span>ROOZTEXTILE / WHOLESALE</span><span>LET&apos;S MAKE SOMETHING LASTING</span></div>
      </section>

      <QuoteBuilderModal isOpen={isQuoteModalOpen} onClose={() => setIsQuoteModalOpen(false)} />
    </main>
  );
}
