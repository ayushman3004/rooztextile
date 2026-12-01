"use client";

import { Suspense, useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { fabricGroups, productCategories, productsData, type Product } from "@/data/products";
import { suitCollectionPhoto, suitingPhotos } from "@/data/suitings";
import ProductCard from "@/components/ProductCard";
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
  const [selected, setSelected] = useState<Product | null>(null);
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
  const matches = products.filter(p =>
    (category === "all" || p.category === category) &&
    [p.name, p.categoryLabel, p.fabricGroup, p.brand, p.description].join(" ").toLowerCase().includes(term)
  );
  const showSuitCover = category === "suits" || category === "pants";
  const tees = matches.filter(p => p.category === "t-shirts");
  return (
    <main className="material-catalogue">
      <header className="catalogue-intro">
        <div className="catalogue-intro-copy">
          <h1>The fabric<br /><em>catalogue.</em></h1>
          <p>Compare T-shirt fibers and knits, or browse shirt, suit and trouser fabrics by brand.</p>
          <button className="catalogue-cta" onClick={() => setQuote(true)}>Request a wholesale quote ↗</button>
        </div>
        <div className="catalogue-cover">
          <Image src={showSuitCover ? suitCollectionPhoto.image : "/media/t-shirts/ringspun-cotton.webp"} alt={showSuitCover ? suitCollectionPhoto.caption : "Folded green crewneck showing its neckline and fabric texture"} fill preload sizes="(max-width: 650px) 100vw, 50vw" />
        </div>
      </header>

      <div className="catalogue-body" id="browse">
        <div className="catalogue-tools">
          <nav aria-label="Catalogue collections">
            {productCategories.map(item => (
              <Link key={item.id} aria-current={category === item.id ? "page" : undefined}
                href={item.id === "all" ? "/products#browse" : "/products?category=" + item.id + "#browse"}>
                {item.label}
              </Link>
            ))}
          </nav>
          <input type="search" aria-label="Search fabrics or brands" placeholder="Search fabrics or brands" value={query}
            onChange={event => setQuery(event.target.value)} />
        </div>

        {tees.length > 0 && <section className="fabric-index">
          <h2>T-shirt fabric library</h2>
          <p>Fiber content describes the yarn. Knit structure describes how its loops fit together. Select a sample for its image, video preview and enquiry details.</p>
          {[...fabricGroups, "Other fabrics"].map(group => {
            const items = tees.filter(p => (p.fabricGroup || "Other fabrics") === group);
            if (!items.length) return null;
            return <section key={group} className="swatch-group">
              <h3>{group === "Knit structure" ? "By knit structure" : group}</h3>
              <div className="swatch-grid">{items.map(p => <ProductCard key={p.id} product={p} onOpenModal={setSelected} />)}</div>
            </section>;
          })}
        </section>}

        {productCategories.filter(item => ["shirts", "suits", "pants"].includes(item.id)).map(({ id: key, label }) => {
          const entries = matches.filter(p => p.category === key);
          if (!entries.length) return null;
          const isSuits = key === "suits";
          const cover = isSuits ? suitCollectionPhoto.image : key === "shirts" ? "/images/showcase/shirt.webp" : "/images/showcase/pants.webp";
          return <section className="brand-collection" key={key}>
            <figure>
              <div className={"brand-photo" + (isSuits ? " suit-cover-photo" : "")}>
                <Image src={cover} alt={isSuits ? suitCollectionPhoto.caption : ""} fill sizes="(max-width: 650px) 84vw, 35vw" />
              </div>
              {isSuits && <figcaption className="collection-credit">Collection photograph · <a href={suitCollectionPhoto.source}>{suitCollectionPhoto.photographer}</a></figcaption>}
            </figure>
            <div className="brand-list"><h2>{label}</h2><p>Choose a brand to view fabric details or request its latest shade card.</p>
              {entries.map(product => {
                const photo = Object.values(suitingPhotos).find(item => item.image === product.image);
                return <button key={product.id} type="button" onClick={() => setSelected(product)}>
                  {photo && <Image className="brand-thumbnail" src={photo.image} alt="" width={68} height={52} />}
                  <span className="brand-entry-name">{product.brand || product.name}</span>
                  <span aria-hidden="true">↗</span>
                </button>;
              })}
            </div>
          </section>;
        })}
        {!matches.length && <div className="empty-fabrics" role="status"><p>No matching fabrics or brands in this collection.</p>
          <Link href="/products#browse" onClick={() => setQuery("")}>Show all collections</Link></div>}
      </div>
      <ProductModal product={selected} onClose={() => setSelected(null)} />
      <QuoteBuilderModal isOpen={quote} onClose={() => setQuote(false)} />
    </main>
  );
}

export default function ProductsPage() {
  return <Suspense fallback={<main className="catalogue-loading">Loading the fabric catalogue…</main>}><Catalogue /></Suspense>;
}
