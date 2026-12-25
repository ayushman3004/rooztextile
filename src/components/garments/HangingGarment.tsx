import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import type { Sample } from "@/data/catalogue";
import type { Cut } from "./model";
import styles from "./rack.module.css";

// The texture sets use three different cuts. New catalogue entries get a
// neutral sample until their own hanging preview is available.
const patterns = [
  ["carded-cotton", "ringspun-cotton", "combed-ringspun", "pima-cotton", "organic-cotton", "bamboo-viscose"],
  ["modal-rayon", "linen", "hemp", "polyester", "recycled-polyester", "nylon"],
  ["elastane", "polycotton", "cvc", "tri-blend", "cotton-lycra", "single-jersey"],
];

// Similar fabrics share a representative texture. Reference photos and
// supplier media are independent of the colour chosen for the 3D sample.
const textures: Record<Exclude<Sample["category"], "t-shirts">, Record<string, string>> = {
  shirts: {
    Cotton: "white", "Pima / Supima Cotton": "blue", Linen: "linen", Hemp: "sage", Silk: "wine",
    "Merino Wool": "charcoal", "Viscose / Rayon": "rose", Modal: "navy", Lyocell: "teal",
    "Bamboo Viscose": "sage", Polyester: "stripe", "Nylon / Polyamide": "blue",
    "Elastane / Spandex": "wine", Polycotton: "white", "CVC — Chief Value Cotton": "navy",
    "Cotton–Linen": "linen", "Cotton–Elastane": "rose", "Cotton–Lyocell": "teal",
    "Polyester–Viscose": "stripe", "Poplin / Broadcloth": "white", Oxford: "navy",
    "Pinpoint Oxford": "blue", Twill: "sage", Herringbone: "charcoal", Chambray: "blue",
    Denim: "denim", Dobby: "rose", Jacquard: "wine", Seersucker: "stripe", Flannel: "plaid",
    Piqué: "teal", Jersey: "charcoal", "Easy-Care / Non-Iron": "white", Brushed: "plaid",
    "Mercerized Cotton": "navy", Raymond: "stripe", Siyaram: "blue", Arvind: "sage",
    Vimal: "white", Sparshfab: "rose",
  },
  suits: {
    Wool: "navy", "Merino Wool": "grey", Cotton: "tan", Linen: "linen", Silk: "black",
    "Viscose / Rayon": "olive", Polyester: "blue", "Elastane / Spandex": "pinstripe",
    "Wool–Polyester": "check", "Wool–Silk": "navy", "Wool–Linen": "tan",
    "Polyester–Viscose / PV": "grey", "Cotton–Elastane": "olive", "Linen–Cotton": "linen",
    "Worsted Wool": "navy", Twill: "grey", Gabardine: "black", Herringbone: "tweed",
    Hopsack: "tan", Flannel: "grey", Tweed: "tweed", Seersucker: "blue", Velvet: "velvet",
    Pinstripe: "pinstripe", Checks: "check", Houndstooth: "houndstooth", "Brushed / Milled": "olive",
    "Crease-Resistant": "navy", Kanchan: "check", "Sketcher's Uniform": "grey",
    Supershine: "black", "Suncity Gwalior Suitings": "blue", "Sonco Suitings": "pinstripe",
  },
  pants: {
    Cotton: "khaki", Wool: "charcoal", Linen: "linen", Hemp: "olive", "Viscose / Rayon": "navy",
    Lyocell: "grey", Modal: "jersey", Polyester: "black", "Nylon / Polyamide": "cargo",
    "Elastane / Spandex": "navy", "Cotton–Elastane": "khaki", "Cotton–Polyester": "olive",
    "Polyester–Viscose / PV": "grey", "Wool–Polyester": "charcoal", "Linen–Cotton": "linen",
    "Nylon–Elastane": "black", "Chino Twill": "khaki", Denim: "denim", Gabardine: "navy",
    "Canvas / Duck": "canvas", Ripstop: "cargo", Corduroy: "corduroy", Flannel: "charcoal",
    Jersey: "jersey", "French Terry": "grey", "Sweatshirt Fleece": "jersey",
    Ponte: "black", Interlock: "navy", "Brushed / Peached": "khaki", Raymond: "charcoal",
    Siyaram: "olive", Arvind: "linen", Vimal: "navy", Kanchan: "grey", "Sketcher's Uniform": "khaki",
    Supershine: "black", "Suncity Gwalior Suitings": "charcoal", "Sonco Suitings": "navy",
  },
};

function patternFor({ category, id, brand, fabric }: Sample): { cut: Cut; texture: string } {
  if (category === "t-shirts") {
    const index = patterns.findIndex(items => items.includes(id));
    return { cut: Math.max(0, index), texture: index < 0 ? "carded-cotton" : id };
  }
  const colour = textures[category][brand || fabric] || "navy";
  return { cut: category, texture: category + "/" + colour };
}

type PreviewProps = {
  product: Sample;
  angle: number;
  eager?: boolean;
  onReady?: () => void;
};

export default function HangingGarment({ product, angle, eager, onReady }: PreviewProps) {
  const { cut, texture } = patternFor(product);
  const src = "/media/hangers/" + texture + ".webp";
  const [image, setImage] = useState<HTMLImageElement | null>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const turn = useRef<(() => void) | null>(null);
  const target = useRef(angle);

  useEffect(() => {
    target.current = angle;
    turn.current?.();
  }, [angle]);

  useEffect(() => {
    const surface = canvas.current;
    if (!surface || !image) return;
    // Only keep canvases and GPU textures for the visible part of each rack.
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) {
        cleanup?.();
        cleanup = undefined;
        return;
      }
      cleanup = mount();
    }, { rootMargin: "120px" });
    let cleanup: (() => void) | undefined;
    function mount() {
      let cancelled = false;
      let dispose: (() => void) | undefined;
      import("./model").then(({ createPreview }) => {
        if (cancelled || !surface || !image) return;
        const preview = createPreview(surface, image, cut);
        if (!preview) return;
        surface.width = onReady ? 672 : 448;
        surface.height = onReady ? 768 : 512;
        const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
        let current = target.current;
        let frame = 0;
        const draw = () => {
          const delta = target.current - current;
          const done = reduced.matches || Math.abs(delta) < 0.006;
          current = done ? target.current : current + delta * 0.24;
          preview.draw(current);
          frame = done ? 0 : requestAnimationFrame(draw);
        };
        dispose = () => {
          cancelAnimationFrame(frame);
          turn.current = null;
          surface.hidden = true;
          surface.width = 0;
          preview.dispose();
        };
        draw();
        turn.current = () => { if (!frame) frame = requestAnimationFrame(draw); };
        surface.hidden = false;
        onReady?.();
      }).catch(() => { /* The hanging photograph remains usable without WebGL. */ });
      return () => {
        cancelled = true;
        dispose?.();
      };
    }

    observer.observe(image);
    return () => {
      observer.disconnect();
      cleanup?.();
    };
  }, [image, cut, onReady]);

  return (
    <span className={styles.model} aria-hidden="true">
      <canvas hidden ref={canvas} width={0} height={0} />
      <Image unoptimized draggable={false} src={src} loading={eager || onReady ? "eager" : "lazy"}
        width={448} height={512} alt=""
        onLoad={event => setImage(event.currentTarget)} />
    </span>
  );
}
