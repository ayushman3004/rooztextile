"use client";

import { useLayoutEffect, useRef, useState } from "react";
import Image from "next/image";
import { suitingPhotos } from "@/data/suitings";
import { fabricLicenseUrl } from "@/data/fabric-references";
import { tshirtReferences } from "@/data/tshirt-references";
import type { Sample } from "@/data/catalogue";
import { getProductInquiryUrl } from "@/lib/whatsapp";
import GarmentViewer from "./garments/GarmentViewer";

export default function ProductModal({ product, onClose }: { product: Sample; onClose: () => void }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [showPhoto, setShowPhoto] = useState(false);
  const isTee = product.category === "t-shirts";
  useLayoutEffect(() => {
    const element = dialog.current;
    if (!element) return;
    element.showModal();
    return () => element.close();
  }, [product]);

  const reference = Object.values(suitingPhotos).find(photo => photo.image === product.image);
  const fabricReference = product.reference ?? (isTee && product.image?.startsWith("/media/t-shirts/")
    ? tshirtReferences[product.id] : undefined);
  const title = product.brand || product.fabric || product.name;
  return (
    <dialog data-lenis-prevent className="sample-dialog garment-dialog" data-category={product.category}
      data-fabric={product.fabricGroup} ref={dialog} aria-labelledby="sample-name"
      onCancel={onClose} onClick={event => { if (event.target === event.currentTarget) onClose(); }}>
      <div className="sample-sheet">
        <button type="button" className="sample-close" onClick={onClose} aria-label="Close details">
          <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
            <path d="m5 5 14 14M19 5 5 19" />
          </svg>
        </button>
        {!showPhoto ? <GarmentViewer product={product} /> : <div className="sample-media">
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
          <p className="catalogue-label">
            <svg width="17" height="17" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              {product.fabricGroup?.startsWith("Natural")
                ? <path d="M20 3C14 8 3 3 4 14c1 9 19 8 16-11ZM3 21l12-11" />
                : <path d="M12 2Q13 11 22 12 13 13 12 22 11 13 2 12 11 11 12 2Z" />}
            </svg>
            {product.fabricGroup || product.categoryLabel}
          </p>
          <h2 id="sample-name" className={title.length >= 10 ? "long-name" : undefined}>
            {title}
          </h2>
          <p>{product.description}</p>
          {showPhoto && reference && <small>{reference.caption}<br /><a className="underline" href={reference.source} target="_blank" rel="noopener noreferrer">View supplier source ↗</a></small>}
          {product.source && <small><a className="underline" href={product.source.url} target="_blank" rel="noopener noreferrer">{product.source.label} ↗</a></small>}
          {!showPhoto && <small>Illustrative preview. Ask for a swatch to check colour and texture.</small>}
          {showPhoto && fabricReference && <small>{fabricReference.caption}. Reference photo by <a className="underline" href={fabricReference.source} target="_blank" rel="noopener noreferrer">{fabricReference.author} ↗</a>, {fabricLicenseUrl(fabricReference.license) ? <a className="underline" href={fabricLicenseUrl(fabricReference.license)} target="_blank" rel="noopener noreferrer">{fabricReference.license}</a> : fabricReference.license} (resized).</small>}
          {showPhoto && !fabricReference && product.video && <small>Illustrative image and animated close-up. Ask for a physical swatch to confirm the finish.</small>}
          {product.gsm && <p>Weight · {product.gsm} GSM</p>}
          {product.moq && <p>Minimum order · {product.moq} pieces</p>}
          <a href={getProductInquiryUrl(product)} target="_blank" rel="noopener noreferrer" className="catalogue-cta">
            <svg width="23" height="23" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" aria-hidden="true">
              <path d="M3.9 17A9.5 9.5 0 1 1 7.4 20.3L2.5 21.6Z" />
              <path d="M8.2 6.6c-.5 0-1.6 1-1.6 2.6 0 2.5 3.9 7.4 8.4 7.8 1.4 0 2.8-1 2.8-2.4 0-.6-2.4-1.8-2.9-1.8-.4 0-1.1 1.5-1.6 1.4-1.7-.6-3.2-2.1-3.7-3.3-.2-.4 1-1.1 1-1.5 0-.5-1-2.8-1.4-2.8Z" stroke="none" fill="currentColor" />
            </svg>
            Enquire on WhatsApp
            <span aria-hidden="true">↗</span>
          </a>
          {product.image && <button type="button" className="sample-switch" onClick={() => setShowPhoto(!showPhoto)}>
            <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              {showPhoto ? <path d="M3 7l9-5 9 5v10l-9 5-9-5zM3 7l9 5 9-5m-9 5v10" /> : <>
                <rect x="3" y="3" width="18" height="18" rx="4" />
                <circle cx="9" cy="9" r="1.5" />
                <path d="m4 18 4-4 3 3 5-6 5 5" />
              </>}
            </svg>
            {showPhoto ? isTee ? "Back to shirt preview" : "Back to garment preview" : fabricReference ? "View reference photo" : "View product media"}
          </button>}
        </div>
      </div>
    </dialog>
  );
}
