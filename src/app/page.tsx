import { companyData } from "@/data/company";
import { getSampleKitUrl, getWhatsAppUrl } from "@/lib/whatsapp";
import CinematicShowcase from "@/components/CinematicShowcase";
import OpeningIntro from "@/components/OpeningIntro";
import type { Metadata } from "next";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

export default function HomePage() {
  return (
    <main className="site-editorial w-full bg-[#FDFBF7] text-[#11161F]">
      <OpeningIntro />
      <CinematicShowcase />

      <section className="contact-section" aria-labelledby="contact-heading">
        <div className="contact-section-inner">
          <div className="contact-intro">
            <p className="contact-eyebrow">ROOZTEXTILE / BURDWAN, WEST BENGAL</p>
            <h2 id="contact-heading">Good fabric.<br /><em>Good conversation.</em></h2>
            <p className="contact-description">
              Whether you&apos;re looking for the right fabric or planning your next order, we&apos;re here to help.
            </p>
            <div className="contact-actions">
              <a href={getWhatsAppUrl("Hello RoozTextile, I am contacting your concierge regarding suiting, shirts, and custom apparel.")} target="_blank" rel="noopener noreferrer" className="contact-primary">
                Start a conversation <span aria-hidden="true">↗</span>
              </a>
              <a href={getSampleKitUrl()} target="_blank" rel="noopener noreferrer" className="contact-secondary">
                Request swatches <span aria-hidden="true">↗</span>
              </a>
            </div>
          </div>

          <div className="contact-details">
            <div className="contact-detail">
              <p className="contact-label">01 / FIND US</p>
              <address>
                {companyData.address.street}<br />
                {companyData.address.area}<br />
                {companyData.address.city}, {companyData.address.state} {companyData.address.pincode}
              </address>
              <p className="contact-meta">GSTIN: {companyData.gstNumber}</p>
            </div>
            <div className="contact-detail">
              <p className="contact-label">02 / GET IN TOUCH</p>
              <a className="contact-detail-link" href={`mailto:${companyData.email}`}>{companyData.email} <span aria-hidden="true">↗</span></a>
              <a className="contact-detail-link" href={`tel:${companyData.phone}`}>{companyData.displayPhone} <span aria-hidden="true">↗</span></a>
            </div>
            <div className="contact-detail contact-social">
              <p className="contact-label">03 / FOLLOW ALONG</p>
              <div>
                <a href="https://instagram.com" target="_blank" rel="noopener noreferrer">Instagram ↗</a>
                <a href="https://twitter.com" target="_blank" rel="noopener noreferrer">Twitter ↗</a>
                <a href="https://facebook.com" target="_blank" rel="noopener noreferrer">Facebook ↗</a>
              </div>
            </div>
          </div>
        </div>
        <div className="contact-bottom"><span>ROOZTEXTILE</span><span>THOUGHTFULLY MADE SINCE 1994</span></div>
      </section>

    </main>
  );
}
