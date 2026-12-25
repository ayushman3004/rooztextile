import { useEffect, useRef, useState } from "react";
import { garments, type Category, type Sample } from "@/data/catalogue";
import HangingGarment from "./HangingGarment";
import styles from "./rack.module.css";

type RackProps = {
  category: Category;
  products: Sample[];
  primary: boolean;
  onSelect: (product: Sample) => void;
  onQuote: () => void;
};

type GarmentProps = Pick<RackProps, "onSelect"> & {
  product: Sample;
  eager: boolean;
  outside: boolean;
};

const restingAngle = 0.38;
function Garment({ product, eager, outside, onSelect }: GarmentProps) {
  const [angle, setAngle] = useState(restingAngle);
  return (
    <button className={styles.item} type="button" aria-haspopup="dialog" data-outside={outside || undefined}
      onFocus={() => setAngle(0)} onBlur={() => setAngle(restingAngle)}
      onPointerMove={event => {
        if (event.pointerType === "touch") return;
        const { left, width } = event.currentTarget.getBoundingClientRect();
        setAngle(((event.clientX - left) / width - 0.5) * 1.9);
      }}
      onPointerLeave={() => setAngle(restingAngle)}
      onClick={() => onSelect(product)}>
      <HangingGarment product={product} angle={angle} eager={eager} />
      <span className={styles.name}>{product.brand || product.fabric || product.name}</span>
      <span className={styles.details}><span className={styles.verb}>View </span>details <span aria-hidden="true">↗</span></span>
    </button>
  );
}

function groupOf(sample: Sample) {
  return sample.brand ? "Brands" : sample.fabricGroup || "Other fabrics";
}

const shortLabels: Record<string, string> = {
  "Natural fibers": "Natural", "Regenerated cellulose fibers": "Regenerated",
  "Synthetic fibers": "Synthetic", "Blended fabrics": "Blends",
  "Regenerated and synthetic fibers": "Other fibers", "Yarn and fabric types": "Yarn & weave",
  "Woven fabrics": "Woven", "Knitted fabrics": "Knits", Finish: "Finishes",
};

function slots(row: HTMLElement) {
  return Number(getComputedStyle(row).getPropertyValue("--slots"));
}

function scrollRack(row: HTMLElement, count: number) {
  const width = row.firstElementChild?.getBoundingClientRect().width;
  if (!width) return;
  row.scrollBy({ left: width * count,
    behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth" });
}

// A short dwell lets shoppers cross the edge or click the outer garment.
// Advance one hanger at a time so the rail keeps its native snap points.
function watchEdges(row: HTMLElement) {
  let direction = 0;
  let timer: number | undefined;
  const stop = () => {
    window.clearTimeout(timer);
    direction = 0;
    delete row.dataset.scrolling;
  };
  const advance = () => {
    const remaining = direction > 0 ? row.scrollWidth - row.clientWidth - row.scrollLeft : row.scrollLeft;
    if (remaining < 1 || !row.matches(":hover")) return stop();
    row.dataset.scrolling = direction > 0 ? "next" : "previous";
    scrollRack(row, direction);
    timer = window.setTimeout(advance, 500);
  };
  const move = (event: PointerEvent) => {
    if (event.pointerType !== "mouse" || event.buttons) return stop();
    const { left, right, width } = row.getBoundingClientRect();
    const edge = Math.min(width * 0.09, 110);
    const next = event.clientX < left + edge ? -1 : event.clientX > right - edge ? 1 : 0;
    if (direction === next) return;
    stop();
    direction = next;
    if (direction) timer = window.setTimeout(advance, 240);
  };
  const events = new AbortController();
  const options = { signal: events.signal };
  row.addEventListener("pointermove", move, options);
  for (const event of ["pointerleave", "pointercancel", "pointerdown", "keydown", "wheel"]) {
    row.addEventListener(event, stop, options);
  }
  window.addEventListener("blur", stop, options);
  return () => {
    stop();
    events.abort();
  };
}

export default function GarmentRack({ category, products, primary, onSelect, onQuote }: RackProps) {
  const rail = useRef<HTMLDivElement>(null);
  const [group, setGroup] = useState("");
  const [range, setRange] = useState({ start: 1, end: 0 });
  const { title, item, label } = garments[category];
  const groups = [...new Set(products.map(groupOf))];
  const active = groups.includes(group) ? group : "";
  const items = active ? products.filter(p => groupOf(p) === active) : products;
  const filterName = (key: string) => category === "t-shirts" ? key || "All fabrics" : shortLabels[key] || key || "All";
  const rackId = category + "-library-title";
  const Heading = primary ? "h1" : "h2";

  useEffect(() => {
    const row = rail.current;
    if (!row) return;
    row.scrollLeft = 0;
    const stopWatching = watchEdges(row);
    const measure = () => {
      const width = row.firstElementChild?.getBoundingClientRect().width;
      if (!width) return;
      const start = Math.round(row.scrollLeft / width) + 1;
      const end = Math.min(items.length, start + slots(row) - 1);
      setRange(previous => previous.start === start && previous.end === end ? previous : { start, end });
    };
    const observer = new ResizeObserver(measure);
    observer.observe(row);
    row.addEventListener("scroll", measure);
    return () => {
      stopWatching();
      observer.disconnect();
      row.removeEventListener("scroll", measure);
    };
  }, [active, items.length]);

  function page(direction: number) {
    const row = rail.current;
    if (row) scrollRack(row, slots(row) * direction);
  }

  return (
    <section className={styles.rack} data-category={category} aria-labelledby={rackId}>
      <div className={styles.heading}>
        <Heading id={rackId}>{title} fabric <span>library<svg aria-hidden="true" viewBox="0 0 180 16" preserveAspectRatio="none">
          <path d="M4 13Q75-3 176 8Q70 5 20 14" fill="currentColor" stroke="currentColor" strokeWidth="4" strokeLinejoin="round" />
        </svg></span></Heading>
        <p>
          <svg width="23" height="23" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" aria-hidden="true">
            <path d="m12 2 9 5v10l-9 5-9-5V7zM3 7l9 5 9-5m-9 5v10M7.5 4.5l9 5" />
          </svg>
          <span className={styles.desktop}>Hover to rotate in 3D. {range.end < items.length || range.start > 1
            ? "Move to either edge to scroll." : "Click " + item + " for details."}</span>
          <span className={styles.touch}>Tap {item} for details and a 360° view.</span>
          <span className={styles.fallback}>Select {item} for details and enquiries.</span>
        </p>
      </div>

      <div className={styles.tools}>
        <div className={styles.groups} role="group" aria-label={"Filter " + label + " by fabric"}>
          {["", ...groups].map(label => (
            <button key={label} type="button" aria-pressed={active === label} onClick={() => setGroup(label)}>
              {filterName(label)}
            </button>
          ))}
        </div>
        <select className={styles.groupSelect} aria-label={"Filter " + label + " by fabric"} value={active}
          onChange={event => setGroup(event.target.value)}>
          <option value="">{filterName("")}</option>
          {groups.map(label => <option key={label} value={label}>{filterName(label)}</option>)}
        </select>
        <div className={styles.controls}>
          <span role="status">{range.start}{range.end !== range.start && "–" + range.end} / {items.length}</span>
          <button type="button" aria-label={"Previous " + label} disabled={range.start === 1} onClick={() => page(-1)}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true"><path d="M20 12H4m7-7-7 7 7 7" /></svg>
          </button>
          <button type="button" aria-label={"Next " + label} disabled={range.end === items.length} onClick={() => page(1)}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true"><path d="M4 12h16m-7-7 7 7-7 7" /></svg>
          </button>
        </div>
      </div>

      <div className={styles.shelf}>
        <svg className={styles.ripple} viewBox="0 0 1200 390" preserveAspectRatio="none" fill="currentColor" aria-hidden="true">
          <path d="M0 205C90 205 112 313 244 279S420 207 574 258 724 287 840 252 1030 345 1200 202V390H0Z" />
        </svg>
        <div ref={rail} className={styles.rail} role="group" aria-label={title + " rack"}>
          {items.map((product, index) => (
            <Garment key={product.id} product={product} eager={primary && index < 8}
              outside={range.end > 0 && (index < range.start - 1 || index >= range.end)} onSelect={onSelect} />
          ))}
        </div>
      </div>

      <div className={styles.foot}>
        <p>Colours and textures are illustrative. Ask for a swatch to confirm the finish.</p>
        {primary && <button type="button" onClick={onQuote}>Request a wholesale quote <span aria-hidden="true">↗</span></button>}
      </div>
    </section>
  );
}
