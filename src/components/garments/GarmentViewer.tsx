import { useCallback, useRef, useState } from "react";
import type { Sample } from "@/data/catalogue";
import HangingGarment from "./HangingGarment";
import styles from "./rack.module.css";

function RotateIcon() {
  return (
    <svg width="19" height="19" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.7"
      strokeLinecap="round" strokeLinejoin="round" fill="none" aria-hidden="true">
      <path d="M3.5 4v6h6M4 10a8.5 8.5 0 1 1 .5 6" />
    </svg>
  );
}

function SpinSticker() {
  return (
    <svg aria-hidden="true" className={styles.sticker} viewBox="0 0 100 100">
      <path fill="var(--sticker)" stroke="currentColor" strokeWidth="2"
        d="M39 9Q50-5 61 9 78 2 81 20 99 23 91 39 105 50 91 61 99 78 81 80 78 98 61 91 50 105 39 91 22 98 19 80 1 78 9 61-5 50 9 39 1 22 19 20 22 2 39 9Z" />
      <text x="51" y="55" fill="currentColor" textAnchor="middle" fontSize="27">360°</text>
      <path d="M25 59c-5 12 48 13 50 0m-8 1 9-3 1 8" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export default function GarmentViewer({ product }: { product: Sample }) {
  const [angle, setAngle] = useState(-0.24);
  const [ready, setReady] = useState(false);
  const handleReady = useCallback(() => setReady(true), []);
  const drag = useRef<{ x: number; angle: number } | null>(null);

  return (
    <div className={styles.viewer} role="group" aria-label={product.name + " preview"}>
      <svg aria-hidden="true" className={styles.swirl} viewBox="0 0 440 520" preserveAspectRatio="none">
        <path d="M-50 117C119 257 3 330 148 364S375 199 506 297M-30 445C86 365 115 554 279 461S416 435 481 491M221-70C238 127 398 5 474 162" />
      </svg>
      {ready && <SpinSticker />}
      <svg aria-hidden="true" className={styles.sparkle} viewBox="0 0 56 58" fill="currentColor">
        <path d="M21 7Q23 29 41 32 24 34 21 56 19 34 1 32 19 29 21 7ZM46 0Q46 12 56 13 46 14 46 26 45 14 35 13 45 12 46 0Z" />
      </svg>
      <div className={styles.spin} data-interactive={ready}
        onPointerDown={event => {
          if (!ready || !event.isPrimary || event.button !== 0) return;
          event.currentTarget.setPointerCapture(event.pointerId);
          drag.current = { x: event.clientX, angle };
        }}
        onPointerMove={event => {
          if (!event.isPrimary || !drag.current) return;
          const distance = (event.clientX - drag.current.x) / event.currentTarget.clientWidth;
          setAngle(drag.current.angle + distance * Math.PI * 2);
        }}
        onLostPointerCapture={() => { drag.current = null; }}>
        <HangingGarment product={product} angle={angle} onReady={handleReady} />
      </div>
      {ready && <div className={styles.turn}>
        <button type="button" aria-label="Rotate left" onClick={() => setAngle(a => a - Math.PI / 4)}><RotateIcon /></button>
        <span>Drag to rotate</span>
        <button type="button" aria-label="Rotate right" onClick={() => setAngle(a => a + Math.PI / 4)}><RotateIcon /></button>
      </div>}
    </div>
  );
}
