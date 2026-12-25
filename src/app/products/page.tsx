"use client";

import { Suspense, useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { productCategories, productsData } from "@/data/products";
import { catalogueSamples, type Sample } from "@/data/catalogue";
import GarmentRack from "@/components/garments/GarmentRack";
import ProductModal from "@/components/ProductModal";
import QuoteBuilderModal from "@/components/QuoteBuilderModal";
import "./catalogue.css";

const aliases: Record<string, string> = {
  "house-polos": "t-shirts", "pe-sets": "t-shirts", "school-shirts": "shirts",
  "uniform-sets": "shirts", tracksuits: "pants",
};

function Catalogue() {
  const params = useSearchParams();
  const requested = params.get("category") || "all";
  const category = productCategories.some(item => item.id === requested) ? requested : aliases[requested] || "all";
  const [query, setQuery] = useState("");
  const [products, setProducts] = useState(productsData);
  const [selected, setSelected] = useState<Sample | null>(null);
  const [quote, setQuote] = useState(false);

  useEffect(() => {
    const controller = new AbortController();
    fetch("/api/products", { signal: controller.signal })
      .then(response => response.ok ? response.json() : null)
      .then(data => { if (data?.success && Array.isArray(data.products)) setProducts(data.products); })
      .catch(() => { /* The bundled catalogue remains available offline. */ });
    return () => controller.abort();
  }, []);

  const term = query.trim().toLowerCase();
  const matches = catalogueSamples(products, category, term);
  const all = category === "all";

  return (
    <main className="material-catalogue">
      {all && <header className="catalogue-intro">
        <div className="catalogue-intro-copy">
          <h1>The fabric<br /><em>catalogue.</em></h1>
          <p>Explore fabrics for T-shirts, shirts, suits and trousers, or browse fabrics by brand.</p>
          <button className="catalogue-cta" onClick={() => setQuote(true)}>Request a wholesale quote ↗</button>
        </div>
        <div className="catalogue-cover">
          <Image src="/media/t-shirts/ringspun-cotton.webp" alt="Folded green crewneck showing its neckline and fabric texture" fill preload sizes="(max-width: 650px) 100vw, 50vw" />
        </div>
      </header>}

      <div className="catalogue-body" id="browse">
        <div className={all ? "catalogue-tools" : "catalogue-tools collection-tools"}>
          <nav aria-label="Catalogue collections">
            {productCategories.map(item => (
              <Link key={item.id} aria-current={category === item.id ? "page" : undefined}
                href={item.id === "all" ? "/products#browse" : "/products?category=" + item.id + "#browse"}>
                {item.label}
              </Link>
            ))}
          </nav>
          <input type="search" aria-label="Search fabrics or brands" placeholder={category === "t-shirts" ? "Search T-shirt fabrics" : "Search fabrics or brands"} value={query}
            onChange={event => setQuery(event.target.value)} />
        </div>

        {productCategories.map(({ id }) => {
          if (id === "all") return null;
          const items = matches.filter(sample => sample.category === id);
          return items.length > 0 && <GarmentRack key={id + term} category={id} products={items}
            primary={!all} onSelect={setSelected} onQuote={() => setQuote(true)} />;
        })}
        {!matches.length && <div className="empty-fabrics" role="status"><p>No matching fabrics or brands in this collection.</p>
          <Link href="/products#browse" onClick={() => setQuery("")}>Show all collections</Link></div>}
      </div>
      {selected && <ProductModal product={selected} onClose={() => setSelected(null)} />}
      <QuoteBuilderModal key={category} isOpen={quote} onClose={() => setQuote(false)}
        initialCollection={all ? "Multiple collections" : productCategories.find(item => item.id === category)?.label} />
    </main>
  );
}

export default function ProductsPage() {
  return <Suspense fallback={<main className="catalogue-loading">Loading the fabric catalogue…</main>}><Catalogue /></Suspense>;
}
