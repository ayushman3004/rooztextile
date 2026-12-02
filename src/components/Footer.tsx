import React from "react";
import Link from "next/link";
import { productCategories } from "@/data/products";
import { companyData } from "@/data/company";
import { getWhatsAppUrl } from "@/lib/whatsapp";

export default function Footer() {
  return (
    <footer className="site-footer text-[#E2EAF0] font-sans">
      <svg className="site-footer-wave" viewBox="0 0 1440 160" preserveAspectRatio="none" aria-hidden="true" focusable="false">
        <path d="M0 45 C170 130 290 130 450 55 C585 -8 650 -2 800 65 C1030 170 1220 175 1440 90 L1440 160 L0 160 Z" />
      </svg>
      <div className="site-footer-content">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Top Section: Brand & Quick Inquire */}
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 pb-12 border-b border-[#263345]">
          <div className="space-y-1">
            <span className="font-serif-brand text-3xl sm:text-4xl text-white tracking-tight">
              RoozTextile
            </span>
            <p className="text-xs text-neutral-400 font-light max-w-md">
              Wholesale textiles and clothing from Burdwan, West Bengal, since 1994.
            </p>
          </div>

          <div className="footer-contact-actions">
            <a
              href={getWhatsAppUrl("Hello RoozTextile, I would like to inquire about the wholesale clothing catalogue and sample swatches.")}
              target="_blank"
              rel="noopener noreferrer"
              className="footer-contact-primary"
            >
              Chat on WhatsApp <span aria-hidden="true">↗</span>
            </a>
            <Link href="/contact" className="footer-contact-secondary">
              Contact us <span aria-hidden="true">↗</span>
            </Link>
          </div>
        </div>

        {/* 4-Column Navigation Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-xs">
          {/* Column 1: Collections */}
          <div className="space-y-3">
            <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#8BA8BF] block">
              FABRIC CATALOGUE
            </span>
            <ul className="space-y-2 font-light text-neutral-300">
              {productCategories.map(cat => (
                <li key={cat.id}><Link href={cat.id === "all" ? "/products" : "/products?category=" + cat.id}
                  className="hover:text-white transition">{cat.label}</Link></li>
              ))}
            </ul>
          </div>

          {/* Column 2: Atelier & Mill */}
          <div className="space-y-3">
            <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#8BA8BF] block">
              ATELIER & MILL
            </span>
            <ul className="space-y-2 font-light text-neutral-300">
              <li>
                <Link href="/about" className="hover:text-white transition">
                  Mill History Since 1994
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-white transition">
                  Half-Canvas Craftsmanship
                </Link>
              </li>
              <li>
                <Link href="/bulk-orders" className="hover:text-white transition">
                  Volume Procurement Tiers
                </Link>
              </li>
              <li>
                <Link href="/bulk-orders" className="hover:text-white transition">
                  Sizing Rack Loaner Program
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Mill Locations */}
          <div className="space-y-3">
            <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#8BA8BF] block">
              ATELIER & MILL
            </span>
            <p className="font-light text-neutral-300 leading-relaxed text-xs">
              {companyData.address.street}<br />
              {companyData.address.area}<br />
              {companyData.address.city}, {companyData.address.state}<br />
              India
            </p>
            <p className="font-light text-neutral-300 text-xs">
              <span className="text-[#8BA8BF] font-semibold">GSTIN:</span> {companyData.gstNumber}
            </p>
            <p className="font-light text-neutral-400 text-xs">
              Tel: {companyData.displayPhone}
            </p>
          </div>

          {/* Column 4: Social */}
          <div className="space-y-3">
            <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#8BA8BF] block">
              FOLLOW US
            </span>
            <ul className="space-y-2 font-bold tracking-wider text-white">
              <li>
                <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="hover:text-[#8BA8BF] transition">
                  INSTAGRAM
                </a>
              </li>
              <li>
                <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="hover:text-[#8BA8BF] transition">
                  TWITTER
                </a>
              </li>
              <li>
                <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="hover:text-[#8BA8BF] transition">
                  FACEBOOK
                </a>
              </li>
              <li>
                <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="hover:text-[#8BA8BF] transition">
                  LINKEDIN
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Strip */}
        <div className="pt-8 border-t border-[#263345] flex flex-col sm:flex-row items-center justify-between text-[11px] text-neutral-400 font-light gap-4">
          <div>
            &copy; {new Date().getFullYear()} RoozTextile Mills. All rights reserved.
          </div>
          <div className="flex items-center gap-4 sm:gap-6 flex-wrap">
            <span>Woolmark Certified Fabrics</span>
            <span>•</span>
            <span>OEKO-TEX Standard 100</span>
            <span>•</span>
            <Link href="/admin" className="hover:text-[#8BA8BF] transition font-medium">
              Admin Portal
            </Link>
          </div>
        </div>
      </div>
      </div>
    </footer>
  );
}
