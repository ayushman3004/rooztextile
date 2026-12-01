import { suitingBrands, suitingImage } from "./suitings";

export interface Product {
  id: string;
  slug: string;
  name: string;
  division: "institutional" | "executive";
  category: "t-shirts" | "shirts" | "suits" | "pants";
  fabricGroup?: FabricGroup;
  brand?: string;
  video?: string;
  categoryLabel: string;
  tagline: string;
  fabric: string;
  threadCount?: string;
  gsm?: number;
  weave: string;
  construction?: string;
  moq?: number;
  leadTime: string;
  features: string[];
  colors: { name: string; hex: string }[];
  sizes: string[];
  image: string;
  badge?: string;
  description: string;
  careInstructions: string;
  embroideryOptions: string[];
}

export const productCategories = [
  { id: "all", label: "All collections" },
  { id: "t-shirts", label: "T-shirts" },
  { id: "shirts", label: "Shirts" },
  { id: "suits", label: "Suits" },
  { id: "pants", label: "Pants" },
] as const;

export const fabricGroups = [
  "Natural & plant-based", "Synthetic fibers", "Blended fabrics", "Knit structure",
] as const;
export type FabricGroup = typeof fabricGroups[number];

export const shirtBrands = ["Raymond", "Siyaram", "Arvind", "Vimal", "Sparshfab"];
const previousPantBrands = ["Raymond", "Siyaram", "Arvind", "Vimal"];
export const pantBrands = [...previousPantBrands, ...suitingBrands];

// Shared editor fields stay empty until a specific article has confirmed specs.
const emptySpecs = {
  leadTime: "", weave: "", features: [], colors: [], sizes: [],
  careInstructions: "", embroideryOptions: [],
};

type FabricEntry = [id: string, name: string, description: string];
const fabricLibrary: Record<FabricGroup, FabricEntry[]> = {
  "Natural & plant-based": [
    ["carded-cotton", "Carded open-end cotton", "Shorter cotton fibers give this yarn a coarser hand. A practical choice for high-volume promotional tees."],
    ["ringspun-cotton", "Ringspun cotton", "Cotton strands are drawn out and twisted into a fine, strong yarn that feels smooth against the skin."],
    ["combed-ringspun", "Combed ringspun cotton", "Combing removes shorter fibers before spinning. The resulting smooth surface suits screen printing and direct-to-garment printing."],
    ["pima-cotton", "Pima / Supima cotton", "Extra-long cotton staples make a fine, silky yarn. Supima is a designation for American-grown Pima cotton."],
    ["organic-cotton", "Organic cotton", "Cotton grown using organic farming methods. Yarn and knit choices determine the finished tee’s softness and weight."],
    ["bamboo-viscose", "Bamboo viscose", "Cellulose from bamboo pulp is regenerated into viscose fiber, giving the fabric a silky hand and fluid drape."],
    ["modal-rayon", "Modal & rayon (viscose)", "Regenerated cellulose fibers create a soft, flowing fabric for lightweight tees and relaxed cuts."],
    ["linen", "Linen", "Flax fibers give linen a crisp hand and characteristic texture. Airy summer tees show its natural creases."],
    ["hemp", "Hemp", "Strong plant fibers give the fabric structure and a textured hand that softens with wear and washing."],
  ],
  "Synthetic fibers": [
    ["polyester", "100% polyester", "A quick-drying, crease-resistant option for athletic tees and sublimation printing."],
    ["recycled-polyester", "Recycled polyester (rPET)", "Polyester made from recovered PET, including plastic bottles. It can be knitted into lightweight performance tees."],
    ["nylon", "Nylon", "A smooth, strong fiber that resists abrasion and works well in fitted sports tees."],
    ["elastane", "Spandex / Lycra / elastane", "Elastane adds stretch and recovery to other fibers. Typical tee blends use a small proportion, often 3–10%."],
  ],
  "Blended fabrics": [
    ["polycotton", "Polycotton", "Cotton and polyester combine a soft hand with crease resistance. Common blend ratios include 50/50 and 65/35."],
    ["cvc", "CVC (chief value cotton)", "A cotton-rich blend, often 60% cotton and 40% polyester, with a cotton hand and added shape retention."],
    ["tri-blend", "Tri-blend", "Cotton, polyester and rayon give a soft drape and often a heathered finish. A common mix is 50% polyester, 25% cotton and 25% rayon."],
    ["cotton-lycra", "Cotton-Lycra", "A typical 95% cotton and 5% elastane blend adds stretch and recovery for slim fits and activewear."],
  ],
  "Knit structure": [
    ["single-jersey", "Single jersey", "A single-knit construction with a smooth face and textured reverse. Its loops give the fabric natural stretch across the width. It can be knitted from several fiber types."],
  ],
};

function brandedProducts(category: "shirts" | "suits" | "pants", brands: string[]): Product[] {
  const label = productCategories.find(item => item.id === category)!.label;
  return brands.map(brand => {
    const id = category + "-" + brand.toLowerCase().replaceAll("'", "").replaceAll(" ", "-");
    const isSuiting = category !== "shirts" && suitingBrands.includes(brand);
    const image = isSuiting ? suitingImage(brand, category)
      : category === "shirts" ? "/images/showcase/shirt.webp" : "/images/showcase/pants.webp";
    const description = isSuiting
      ? "Ask for the current " + brand + " shade card and available fabric lengths for " + category + "."
      : "Enquire about " + brand + " " + category + " for swatches, available articles and wholesale pricing.";
    return {
      ...emptySpecs, id, slug: id, brand, category, categoryLabel: label,
      division: "executive", name: brand + " " + label, fabric: "",
      description, tagline: description,
      image,
    };
  });
}

export const productsData: Product[] = [
  ...fabricGroups.flatMap(fabricGroup =>
    fabricLibrary[fabricGroup].map(([id, fabric, description]): Product => ({
      ...emptySpecs, id, slug: id, category: "t-shirts", categoryLabel: "T-shirts",
      division: "institutional", name: fabric + " T-shirt", fabricGroup, fabric,
      weave: fabricGroup === "Knit structure" ? fabric : "",
      description, tagline: description,
      image: "/media/t-shirts/" + id + ".webp",
      video: "/media/t-shirts/" + id + ".mp4",
    }))
  ),
  ...brandedProducts("shirts", shirtBrands),
  ...brandedProducts("suits", suitingBrands),
  ...brandedProducts("pants", pantBrands),
];
