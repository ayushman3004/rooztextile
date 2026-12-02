import Link from "next/link";
import AmbientVideo from "@/components/AmbientVideo";
import { getSampleKitUrl, getWhatsAppUrl } from "@/lib/whatsapp";

const principles = [
  { number: "01", title: "Begin with the fabric", description: "The feel, drape and character of a material shape everything that follows. We help you find the right starting point." },
  { number: "02", title: "Made for real life", description: "From everyday T-shirts to considered shirting and suiting, we believe good textiles should feel as good as they look." },
  { number: "03", title: "A personal approach", description: "Every order is different. We take the time to discuss fabrics, swatches and quantities with you." },
];

export default function AboutPage() {
  return (
    <main className="about-page">
      <section className="about-hero" aria-labelledby="about-title">
        <div className="about-hero-media">
          <AmbientVideo src="/media/about/studio.mp4" poster="/media/about/studio.jpg" className="about-video" />
          <div className="about-media-shade" />
        </div>
        <div className="about-hero-copy">
          <p className="about-eyebrow">OUR STORY / EST. 1994</p>
          <h1 id="about-title">A story woven<br /><em>into every thread.</em></h1>
          <p className="about-hero-description">Rooted in Burdwan, made for the everyday. Our story begins with a simple appreciation for good fabric and the possibilities it holds.</p>
          <a className="about-text-link" href="#our-story">Discover our story <span aria-hidden="true">↓</span></a>
        </div>
        <div className="about-hero-bottom"><span>ROOZTEXTILE / WEST BENGAL</span><span>THOUGHTFULLY MADE SINCE 1994</span></div>
      </section>

      <section id="our-story" className="about-story" aria-labelledby="story-title">
        <div className="about-story-heading about-reveal">
          <p className="about-eyebrow">THE ROOZTEXTILE STORY</p>
          <h2 id="story-title">Good things begin<br /><em>with good material.</em></h2>
        </div>
        <div className="about-story-grid">
          <div className="about-story-media about-reveal">
            <AmbientVideo src="/media/about/cutting.mp4" poster="/media/about/cutting.jpg" className="about-video" />
            <div className="about-story-media-caption"><span>FABRIC / FORM / FEEL</span><span>02 / 02</span></div>
          </div>
          <div className="about-story-copy about-reveal">
            <span className="about-story-index">01 / OUR BEGINNING</span>
            <h3>From Burdwan,<br /><em>with care.</em></h3>
            <p>Since 1994, RoozTextile has brought together fabrics and clothing for the people who wear, make and work in them.</p>
            <p>From the softness of cotton to the structure of suiting, we believe the right material makes all the difference. Our approach is simple: listen closely, choose thoughtfully and pay attention to the details.</p>
            <Link href="/products" className="about-text-link">Explore the catalogue <span aria-hidden="true">↗</span></Link>
          </div>
        </div>
      </section>

      <section className="about-values" aria-labelledby="values-title">
        <div className="about-values-heading about-reveal">
          <div><p className="about-eyebrow">WHAT MATTERS TO US</p><h2 id="values-title">Thoughtful at<br /><em>every step.</em></h2></div>
          <p>Fabric is where ideas become something you can feel.</p>
        </div>
        <div className="about-values-grid">
          {principles.map((item) => <article className="about-value about-reveal" key={item.number}>
            <span>{item.number} /</span><h3>{item.title}</h3><p>{item.description}</p>
          </article>)}
        </div>
      </section>

      <section className="about-contact" aria-labelledby="about-contact-title">
        <div className="about-contact-inner about-reveal">
          <p className="about-eyebrow">LET&apos;S CREATE SOMETHING TOGETHER</p>
          <h2 id="about-contact-title">Let&apos;s find the<br /><em>right fabric.</em></h2>
          <p>Have an idea, a question or an order in mind? We would love to hear about it.</p>
          <div className="about-contact-actions">
            <a href={getWhatsAppUrl("Hello RoozTextile, I would like to discuss fabrics and an order.")} target="_blank" rel="noopener noreferrer">Start a conversation <span aria-hidden="true">↗</span></a>
            <a href={getSampleKitUrl()} target="_blank" rel="noopener noreferrer">Request swatches <span aria-hidden="true">↗</span></a>
          </div>
        </div>
      </section>
    </main>
  );
}
