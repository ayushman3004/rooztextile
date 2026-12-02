import Image from "next/image";
import type { Product } from "@/data/products";
import { tshirtReferences } from "@/data/tshirt-references";

interface ProductCardProps {
  product: Product;
  onOpenModal: (product: Product) => void;
}

export default function ProductCard({ product, onOpenModal }: ProductCardProps) {
  const reference = product.category === "t-shirts" && product.image?.startsWith("/media/t-shirts/")
    ? tshirtReferences[product.id] : undefined;
  return (
    <button className="swatch-card" onClick={() => onOpenModal(product)} type="button">
      <span className="swatch-photo">
        <Image src={reference?.image || product.image} alt="" fill sizes="(max-width: 599px) 90vw, (max-width: 959px) 44vw, 30vw" />
        {reference ? <span className="swatch-play">{reference.caption.includes("not verified") ? "Style reference · fabric unverified" : "Fabric reference"}</span> : product.video && <span className="swatch-play">▶ Illustrative preview</span>}
      </span>
      <span className="swatch-name">{product.fabric || product.name}</span>
      <span className="swatch-description">{product.description}</span>
    </button>
  );
}
