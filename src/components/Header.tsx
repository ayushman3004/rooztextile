"use client";

import { useState } from "react";
import Link from "next/link";
import { productCategories } from "@/data/products";
import { companyData } from "@/data/company";
import { getWhatsAppUrl } from "@/lib/whatsapp";

const companyLinks = [
  { href: "/bulk-orders", label: "Bulk supply" },
  { href: "/about", label: "Our story" },
  { href: "/contact", label: "Contact" },
];

const enquiryUrl = getWhatsAppUrl("Hello RoozTextile, I would like to inquire about the wholesale clothing catalogue.");

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="site-header sticky top-0 z-40 w-full">
      <div className="header-topline">
        <span>TEXTILES FOR EVERYDAY LIFE / EST. 1994</span>
        <a href={`tel:${companyData.phone}`}>BURDWAN, WEST BENGAL <span aria-hidden="true">·</span> {companyData.displayPhone}</a>
      </div>
      <div className="header-main">
        <Link href="/" className="header-brand" onClick={() => setMobileMenuOpen(false)} aria-label="RoozTextile home">
          <span>RoozTextile</span>
          <small>EST. 1994</small>
        </Link>

        <nav className="header-nav" aria-label="Main navigation">
          {productCategories.map((category) => (
            <Link key={category.id} href={category.id === "all" ? "/products" : `/products?category=${category.id}`}>
              {category.id === "all" ? "Catalogue" : category.label}
            </Link>
          ))}
          <span className="header-nav-divider" aria-hidden="true" />
          {companyLinks.map((link) => <Link key={link.href} href={link.href}>{link.label}</Link>)}
        </nav>

        <a className="header-enquire" href={enquiryUrl} target="_blank" rel="noopener noreferrer">
          Enquire <span aria-hidden="true">↗</span>
        </a>
        <button
          className="header-menu-button"
          type="button"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
          aria-expanded={mobileMenuOpen}
          aria-controls="mobile-navigation"
        >
          <span>{mobileMenuOpen ? "Close" : "Menu"}</span>
          {mobileMenuOpen ? (
            <svg width="22" height="22" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path strokeLinecap="round" strokeWidth="1.5" d="M6 18 18 6M6 6l12 12" /></svg>
          ) : (
            <svg width="22" height="22" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path strokeLinecap="round" strokeWidth="1.5" d="M3 8h18M3 16h18" /></svg>
          )}
        </button>
      </div>

      {mobileMenuOpen && (
        <nav id="mobile-navigation" data-lenis-prevent className="header-mobile-nav" aria-label="Mobile navigation">
          <p>EXPLORE THE COLLECTION</p>
          {productCategories.map((category) => (
            <Link key={category.id} href={category.id === "all" ? "/products" : `/products?category=${category.id}`} onClick={() => setMobileMenuOpen(false)}>
              {category.id === "all" ? "Catalogue" : category.label}<span aria-hidden="true">↗</span>
            </Link>
          ))}
          <p>ROOZTEXTILE</p>
          {companyLinks.map((link) => <Link key={link.href} href={link.href} onClick={() => setMobileMenuOpen(false)}>{link.label}<span aria-hidden="true">↗</span></Link>)}
          <a className="header-mobile-enquire" href={enquiryUrl} target="_blank" rel="noopener noreferrer">Enquire on WhatsApp <span aria-hidden="true">↗</span></a>
        </nav>
      )}
    </header>
  );
}
