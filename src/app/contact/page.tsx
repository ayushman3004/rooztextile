"use client";

import { useState, type FormEvent } from "react";
import { companyData } from "@/data/company";
import { getCustomQuoteUrl, getWhatsAppUrl } from "@/lib/whatsapp";
import "./contact.css";

export default function ContactPage() {
  const [clientName, setClientName] = useState("");
  const [city, setCity] = useState("");
  const [contactName, setContactName] = useState("");
  const [phone, setPhone] = useState("");
  const [orderType, setOrderType] = useState("T-shirts");
  const [quantityRange, setQuantityRange] = useState("50–200 pieces");
  const [requirements, setRequirements] = useState("");
  const [preparedUrl, setPreparedUrl] = useState("");

  function handleFormSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const url = getCustomQuoteUrl({
      clientName: `${clientName} (${city})`,
      contactName,
      phone,
      orderType,
      quantityRange,
      requirements,
    });
    setPreparedUrl(url);
    window.open(url, "_blank", "noopener,noreferrer");
  }

  return (
    <main className="contact-page">
      <section className="contact-page-hero" aria-labelledby="contact-page-title">
        <div className="contact-page-hero-inner">
          <div className="contact-page-heading">
            <p className="contact-page-eyebrow">ROOZTEXTILE / GET IN TOUCH</p>
            <h1 id="contact-page-title">Let&apos;s start<br /><em>a conversation.</em></h1>
          </div>
          <div className="contact-page-intro">
            <p>Whether you&apos;re exploring fabrics or planning an order, we&apos;re here to help you find the right next step.</p>
            <a href="#contact-form" className="contact-page-text-link">Tell us what you need <span aria-hidden="true">↓</span></a>
          </div>
        </div>
        <div className="contact-page-topline"><span>BURDWAN, WEST BENGAL</span><span>THOUGHTFULLY MADE SINCE 1994</span></div>
      </section>

      <section className="contact-page-main" aria-label="Contact and wholesale enquiry">
        <div className="contact-page-grid">
          <aside className="contact-page-details" aria-labelledby="contact-details-title">
            <p className="contact-page-eyebrow">DIRECT CONTACT / 01</p>
            <h2 id="contact-details-title">We&apos;re here<br /><em>to help.</em></h2>
            <p className="contact-page-details-intro">Have a question about fabrics, swatches or your order? Get in touch in the way that works for you.</p>

            <div className="contact-page-detail">
              <p className="contact-page-label">SAY HELLO</p>
              <a href={`mailto:${companyData.email}`}>{companyData.email} <span aria-hidden="true">↗</span></a>
              <a href={`tel:${companyData.phone}`}>{companyData.displayPhone} <span aria-hidden="true">↗</span></a>
            </div>
            <div className="contact-page-detail">
              <p className="contact-page-label">FIND US</p>
              <address>{companyData.address.street}<br />{companyData.address.area}<br />{companyData.address.city}, {companyData.address.state} {companyData.address.pincode}</address>
              <p className="contact-page-gst">GSTIN: {companyData.gstNumber}</p>
            </div>
            <div className="contact-page-detail">
              <p className="contact-page-label">FOLLOW ALONG</p>
              <div className="contact-page-social">
                <a href="https://instagram.com" target="_blank" rel="noopener noreferrer">Instagram ↗</a>
                <a href="https://twitter.com" target="_blank" rel="noopener noreferrer">Twitter ↗</a>
                <a href="https://facebook.com" target="_blank" rel="noopener noreferrer">Facebook ↗</a>
              </div>
            </div>
            <a className="contact-page-whatsapp" href={getWhatsAppUrl("Hello RoozTextile, I would like to get in touch.")} target="_blank" rel="noopener noreferrer">Chat on WhatsApp <span aria-hidden="true">↗</span></a>
          </aside>

          <div className="contact-page-form-panel" id="contact-form">
            <p className="contact-page-eyebrow">WHOLESALE ENQUIRY / 02</p>
            <h2>Tell us about<br /><em>your order.</em></h2>
            <p className="contact-page-form-intro">Share a few details and we&apos;ll prepare a message for you to review and send on WhatsApp.</p>
            <form className="contact-page-form" onSubmit={handleFormSubmit} onChange={() => setPreparedUrl("")}>
              <div className="contact-page-fields">
                <label>Organization or business <span aria-hidden="true">*</span><input required type="text" autoComplete="organization" value={clientName} onChange={event => setClientName(event.target.value)} placeholder="Your organization" /></label>
                <label>City and state <span aria-hidden="true">*</span><input required type="text" value={city} onChange={event => setCity(event.target.value)} placeholder="Your location" /></label>
                <label>Contact name <span aria-hidden="true">*</span><input required type="text" autoComplete="name" value={contactName} onChange={event => setContactName(event.target.value)} placeholder="Your name" /></label>
                <label>Phone number <span aria-hidden="true">*</span><input required type="tel" autoComplete="tel" value={phone} onChange={event => setPhone(event.target.value)} placeholder="Your phone number" /></label>
                <label>Collection <span aria-hidden="true">*</span><select value={orderType} onChange={event => setOrderType(event.target.value)}>{["T-shirts", "Shirts", "Suits", "Pants", "Multiple collections"].map(item => <option key={item}>{item}</option>)}</select></label>
                <label>Estimated quantity <span aria-hidden="true">*</span><select value={quantityRange} onChange={event => setQuantityRange(event.target.value)}>{["Under 50 pieces", "50–200 pieces", "201–500 pieces", "More than 500 pieces"].map(item => <option key={item}>{item}</option>)}</select></label>
              </div>
              <label>Anything else we should know?<textarea rows={4} value={requirements} onChange={event => setRequirements(event.target.value)} placeholder="Tell us about the fabrics, brands, colours, sizes or delivery date you have in mind." /></label>
              <div className="contact-page-form-footer">
                <p>Fields marked * are required.</p>
                <button type="submit">Continue on WhatsApp <span aria-hidden="true">↗</span></button>
              </div>
              {preparedUrl && <p className="contact-page-status" role="status">Your message is ready to review and send on WhatsApp. <a href={preparedUrl} target="_blank" rel="noopener noreferrer">Open WhatsApp ↗</a></p>}
            </form>
          </div>
        </div>
      </section>
    </main>
  );
}
