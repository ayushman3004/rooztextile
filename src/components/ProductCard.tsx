import Image from "next/image";
import type { Product } from "@/data/products";

interface ProductCardProps {
  product: Product;
  onOpenModal: (product: Product) => void;
}

export default function ProductCard({ product, onOpenModal }: ProductCardProps) {
  return (
    <button className="swatch-card" onClick={() => onOpenModal(product)} type="button">
      <span className="swatch-photo">
        <Image src={product.image} alt="" fill sizes="(max-width: 599px) 90vw, (max-width: 959px) 44vw, 30vw" />
        {product.video && <span className="swatch-play">▶ Preview</span>}
      </span>
      <span className="swatch-name">{product.fabric || product.name}</span>
      <span className="swatch-description">{product.description}</span>
    </button>
  );
}
