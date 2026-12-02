"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { suitingPhotos } from "@/data/suitings";
import { fabricLicenseUrl } from "@/data/fabric-references";
import { tshirtReferences } from "@/data/tshirt-references";
import type { Product } from "@/data/products";
import { getProductInquiryUrl } from "@/lib/whatsapp";

export default function ProductModal({ product, onClose }: { product: Product | null; onClose: () => void }) {
  const dialog = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const element = dialog.current;
    if (!product || !element) return;
    element.showModal();
    return () => element.close();
  }, [product]);

  if (!product) return null;
  const reference = Object.values(suitingPhotos).find(photo => photo.image === product.image);
  const fabricReference = product.category === "t-shirts" && product.image?.startsWith("/media/t-shirts/")
    ? tshirtReferences[product.id] : undefined;
  return (
    <dialog data-lenis-prevent className="sample-dialog" ref={dialog} aria-labelledby="sample-name"
      onCancel={onClose} onClick={event => { if (event.target === event.currentTarget) onClose(); }}>
      <div className={product.image ? "sample-sheet" : "sample-sheet sample-without-media"}>
        {product.image && <div className="sample-media">
          {fabricReference ? (
            <Image src={fabricReference.image} alt={fabricReference.caption} width={512} height={512} />
          ) : product.video ? (
            <video controls playsInline preload="none" poster={product.image} width={512} height={512}
              aria-label={product.name + " illustrative fabric preview"} src={product.video} />
          ) : (
            <Image src={product.image} alt={reference?.caption || product.name} width={512} height={512} />
          )}
        </div>}
        <div className="sample-notes">
          <button className="sample-close" onClick={onClose} aria-label="Close details">×</button>
          <p className="catalogue-label">{product.fabricGroup || product.categoryLabel}</p>
          <h2 id="sample-name">{product.fabric || product.name}</h2>
          <p>{product.description}</p>
          {reference && <small>{reference.caption}<br /><a className="underline" href={reference.source} target="_blank" rel="noopener noreferrer">View supplier source ↗</a></small>}
          {fabricReference && <small>{fabricReference.caption}. This is a reference photograph, not a photo of RoozTextile stock. Photo by <a className="underline" href={fabricReference.source} target="_blank" rel="noopener noreferrer">{fabricReference.author} ↗</a>, {fabricLicenseUrl(fabricReference.license) ? <a className="underline" href={fabricLicenseUrl(fabricReference.license)} target="_blank" rel="noopener noreferrer">{fabricReference.license}</a> : fabricReference.license}; resized.</small>}
          {!fabricReference && product.video && <small>Illustrative image and animated close-up. Ask for a physical swatch to confirm the finish.</small>}
          {product.gsm && <p>Weight · {product.gsm} GSM</p>}
          {product.moq && <p>Minimum order · {product.moq} pieces</p>}
          <a href={getProductInquiryUrl(product)} target="_blank" rel="noopener noreferrer" className="catalogue-cta">Enquire on WhatsApp ↗</a>
        </div>
      </div>
    </dialog>
  );
}
