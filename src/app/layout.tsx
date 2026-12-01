import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import Header from "@/components/Header";
import SmoothScroll from "@/components/SmoothScroll";
import "lenis/dist/lenis.css";
import Footer from "@/components/Footer";
import AIChatWidget from "@/components/AIChatWidget";
import DraggableWhatsAppButton from "@/components/DraggableWhatsAppButton";
import { companyData } from "@/data/company";

const playfair = localFont({
  src: "./fonts/playfair-display-latin.woff2",
  variable: "--font-serif",
  weight: "400 900",
  display: "swap",
});

const jakarta = localFont({
  src: "./fonts/plus-jakarta-sans-latin.woff2",
  variable: "--font-sans",
  weight: "200 800",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://rooztextile.com"),
  title: "RoozTextile | T-shirt Fabrics, Shirts, Suits & Pants",
  description: "Browse the RoozTextile wholesale clothing catalogue. Compare T-shirt fibers and knits, explore shirt, suit and pant brands, and enquire about swatches.",
  authors: [{ name: "RoozTextile Mills" }],
  creator: "RoozTextile",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://rooztextile.com",
    title: "RoozTextile | Wholesale Clothing Catalogue",
    description: "Explore T-shirt fabrics, shirts, suits and pants from RoozTextile in Burdwan, West Bengal.",
    siteName: "RoozTextile",
    images: [
      {
        url: "/media/t-shirts/ringspun-cotton.webp",
        width: 512,
        height: 512,
        alt: "Illustrative ringspun cotton T-shirt detail",
      },
    ],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: companyData.name,
    description: companyData.tagline,
    url: "https://rooztextile.com",
    logo: "https://rooztextile.com/images/rooz-logo.png",
    telephone: companyData.phone,
    taxID: companyData.gstNumber,
    address: {
      "@type": "PostalAddress",
      streetAddress: `${companyData.address.street}, ${companyData.address.area}`,
      addressLocality: companyData.address.city,
      addressRegion: companyData.address.state,
      postalCode: companyData.address.pincode,
      addressCountry: companyData.address.country,
    },
    foundingDate: "1994",
    areaServed: ["India", "United Arab Emirates", "United Kingdom"],
    sameAs: ["https://wa.me/" + companyData.whatsappNumber],
  };

  return (
    <html lang="en" className={`${playfair.variable} ${jakarta.variable}`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="min-h-screen flex flex-col bg-[#FBF9F5] text-[#19212E] selection:bg-[#C5A265]/30 selection:text-[#0B1320]">
        <SmoothScroll />
        <Header />
        <div className="flex-1">{children}</div>
        <Footer />
        <DraggableWhatsAppButton />
        <AIChatWidget />
      </body>
    </html>
  );
}
