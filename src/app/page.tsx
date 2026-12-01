"use client";

import React, { useState } from "react";
import Image from "next/image";
import { companyData } from "@/data/company";
import { getSampleKitUrl, getWhatsAppUrl } from "@/lib/whatsapp";
import QuoteBuilderModal from "@/components/QuoteBuilderModal";
import CinematicShowcase from "@/components/CinematicShowcase";

export default function HomePage() {
  const [isQuoteModalOpen, setIsQuoteModalOpen] = useState(false);


  return (
    <main className="site-editorial w-full bg-[#FDFBF7] text-[#11161F]">
      <CinematicShowcase />

      {/* ========================================================================= */}
      {/* 3. SPLIT EDITORIAL LOCATION & BRAND SECTION (Inspired by Image 3)        */}
      {/* ========================================================================= */}
      <section className="py-16 sm:py-24 bg-[#6F8FA8] text-white border-t border-[#82A0B8]/40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            {/* Left Column: Minimalist Typography & Contact */}
            <div className="lg:col-span-6 space-y-8">
              {/* Brandmark */}
              <div className="font-serif-brand text-3xl sm:text-4xl tracking-tight text-white font-normal">
                RoozTextile
              </div>

              {/* Location Block */}
              <div className="space-y-1">
                <span className="text-xs font-bold uppercase tracking-[0.2em] text-white/70 block">
                  ATELIER & MILL LOCATION
                </span>
                <h3 className="font-display-bold text-xl sm:text-2xl md:text-3xl tracking-tight leading-snug text-white uppercase">
                  BAJEPROTAPPUR, SUBJALAPUL<br />
                  BESIDE HANUMAN MANDIR<br />
                  BURDWAN, WEST BENGAL
                </h3>
                <p className="text-xs text-white/80 tracking-wider pt-1 font-mono">
                  GSTIN: {companyData.gstNumber}
                </p>
              </div>

              {/* Social / Direct Connect */}
              <div className="space-y-1">
                <span className="text-xs font-bold uppercase tracking-[0.2em] text-white/70 block">
                  FOLLOW US ON SOCIAL
                </span>
                <div className="font-display-bold text-xl sm:text-2xl tracking-tight text-white space-y-0.5">
                  <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="block hover:text-white/80 transition">
                    INSTAGRAM
                  </a>
                  <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="block hover:text-white/80 transition">
                    TWITTER
                  </a>
                  <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="block hover:text-white/80 transition">
                    FACEBOOK
                  </a>
                </div>
              </div>

              {/* Email & WhatsApp Action */}
              <div className="pt-2 space-y-4">
                <a
                  href="mailto:concierge@rooztextile.com"
                  className="block text-sm sm:text-base text-white/90 font-mono tracking-wide hover:underline"
                >
                  concierge@rooztextile.com
                </a>

                <div className="flex flex-wrap gap-3">
                  <a
                    href={getWhatsAppUrl("Hello RoozTextile, I am contacting your concierge regarding suiting, shirts, and custom apparel.")}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center px-6 py-3 bg-white text-[#11161F] text-xs font-semibold rounded-full hover:bg-[#FAF7F0] transition shadow-md uppercase tracking-wider"
                  >
                    Direct WhatsApp Concierge →
                  </a>

                  <a
                    href={getSampleKitUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center px-6 py-3 bg-transparent text-white border border-white/50 text-xs font-semibold rounded-full hover:bg-white/10 transition uppercase tracking-wider"
                  >
                    Order Swatch Box
                  </a>
                </div>
              </div>
            </div>

            {/* Right Column: Large Rounded School Uniform Portrait */}
            <div className="lg:col-span-6">
              <div className="relative aspect-[4/5] sm:aspect-[1/1] lg:aspect-[4/5] rounded-[3rem] overflow-hidden bg-[#56758D] shadow-2xl">
                <Image
                  src="/images/boys-uniform.jpg"
                  alt="RoozTextile School Uniform Standards"
                  fill
                  className="object-cover object-top"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 4. "OUR RAVING COMMUNITY" TESTIMONIAL SPLIT (Inspired by Image 4)        */}
      {/* ========================================================================= */}
      <section className="py-20 sm:py-28 bg-[#FAF7F0] border-t border-[#E5DDD0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            {/* Left: Half-Photo with Display Serif Headline "Our Raving Community" (Image 4 style) */}
            <div className="lg:col-span-6">
              <div className="relative aspect-[4/5] rounded-[2.5rem] overflow-hidden bg-[#EDE7DC] shadow-xl">
                <Image
                  src="/images/girls-uniform.jpg"
                  alt="Our School Partner Community"
                  fill
                  className="object-cover object-center"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

                {/* Text overlay on bottom left */}
                <div className="absolute bottom-8 left-8 right-8">
                  <h2 className="font-editorial-heading text-4xl sm:text-5xl lg:text-6xl font-normal text-white leading-none drop-shadow-md">
                    Our Raving<br />Community
                  </h2>
                </div>
              </div>
            </div>

            {/* Right: Minimalist, clean review list (Image 4 style) */}
            <div className="lg:col-span-6 space-y-10 py-4">
              <div className="space-y-2">
                <h3 className="font-editorial-heading text-xl sm:text-2xl font-bold text-[#11161F]">
                  Dr. Alistair Henderson, Procurement Head
                </h3>
                <p className="text-xs uppercase tracking-wider text-[#6F8FA8] font-semibold">
                  St. Xavier&apos;s Heritage Academy (2,400+ Students)
                </p>
                <p className="text-sm sm:text-base text-neutral-600 font-light leading-relaxed">
                  &ldquo;RoozTextile has supplied our entire secondary school body with winter poly-wool blazers and summer Oxford shirts for 8 consecutive sessions. The dye consistency across annual reorders and reinforced stitching save our parents considerable money.&rdquo;
                </p>
              </div>

              <div className="space-y-2 border-t border-[#E5DDD0] pt-8">
                <h3 className="font-editorial-heading text-xl sm:text-2xl font-bold text-[#11161F]">
                  Sister Mary Margaret, Principal & Trustee
                </h3>
                <p className="text-xs uppercase tracking-wider text-[#6F8FA8] font-semibold">
                  Convent of Jesus & Mary High School (1,800+ Students)
                </p>
                <p className="text-sm sm:text-base text-neutral-600 font-light leading-relaxed">
                  &ldquo;Managing uniforms across 4 house factions was a logistics challenge until we partnered with RoozTextile. Their permanent knife-pleated skirts genuinely hold up to industrial machine washes without losing their sharpness.&rdquo;
                </p>
              </div>

              <div className="space-y-2 border-t border-[#E5DDD0] pt-8">
                <h3 className="font-editorial-heading text-xl sm:text-2xl font-bold text-[#11161F]">
                  Col. Rajeshwardeep Singh (Retd.), Bursar
                </h3>
                <p className="text-xs uppercase tracking-wider text-[#6F8FA8] font-semibold">
                  The Lawrence Valley Boarding School (3,200+ Students)
                </p>
                <p className="text-sm sm:text-base text-neutral-600 font-light leading-relaxed">
                  &ldquo;What sets Rooz apart is their Raymond-level textile pedigree. When we needed bespoke house tartan pinafores and heavy crested blazers, they delivered strike-offs in days and completed our 3,500-piece tender on time.&rdquo;
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 5. SECONDARY FULL-BLEED BANNER (Inspired by Image 5)                      */}
      {/* ========================================================================= */}
      <section className="relative w-full py-28 sm:py-36 bg-[#11161F] text-white overflow-hidden">
        <div className="absolute inset-0 z-0">
          <Image
            src="/images/school-hero.jpg"
            alt="Craft, Curate, and Elevate"
            fill
            className="object-cover object-center filter brightness-[0.7]"
          />
          <div className="absolute inset-0 bg-black/55" />
        </div>

        <div className="relative z-10 max-w-4xl mx-auto px-4 text-center space-y-6">
          <span className="font-serif-brand text-xl sm:text-2xl tracking-tight text-white/90 font-normal">
            RoozTextile
          </span>

          <h2 className="font-editorial-heading text-4xl sm:text-6xl md:text-7xl font-normal text-white tracking-tight leading-[1.05]">
            Craft, Curate,<br />and Elevate
          </h2>

          <p className="text-sm sm:text-base text-neutral-200 max-w-lg mx-auto font-light leading-relaxed">
            Discuss T-shirt fabrics, shirting and trouser brands, swatches and quantities with our wholesale team.
          </p>

          <div className="pt-2">
            <button
              onClick={() => setIsQuoteModalOpen(true)}
              className="inline-flex items-center justify-center px-8 py-3.5 bg-[#DFF7C8] hover:bg-[#D0F0B3] text-[#11161F] font-semibold text-xs sm:text-sm tracking-wide rounded-full shadow-lg transition uppercase"
            >
              Request a wholesale quote
            </button>
          </div>
        </div>
      </section>

      {/* MODALS */}

      <QuoteBuilderModal
        isOpen={isQuoteModalOpen}
        onClose={() => setIsQuoteModalOpen(false)}
      />
    </main>
  );
}
