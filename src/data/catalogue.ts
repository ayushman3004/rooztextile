import type { Product } from "./products";
import type { FabricReference } from "./fabric-references";
import { pantsFabricSections, type FabricGuideSection, type FabricGuideEntry } from "./pants-fabrics";
import { shirtFabricSections } from "./shirt-fabrics";
import { suitFabricSections } from "./suit-fabrics";
import { shirtReferences } from "./shirt-references";
import { suitReferences } from "./suit-references";
import { pantsReferences } from "./pants-references";

export type Category = Product["category"];
export type Sample = Pick<Product, "id" | "name" | "category" | "categoryLabel" | "description"
  | "fabric" | "image" | "brand" | "video" | "gsm" | "moq"> & {
  fabricGroup?: string;
  section?: string;
  reference?: FabricReference;
  source?: FabricGuideEntry["source"];
};

export const garments = {
  "t-shirts": { title: "T-shirt", label: "T-shirts", item: "a T-shirt" },
  shirts: { title: "Shirt", label: "Shirts", item: "a shirt" },
  suits: { title: "Suit", label: "Suits", item: "a suit" },
  pants: { title: "Trouser", label: "Pants", item: "a pair" },
};

// Keep guide entries separate from the editable product collection in MongoDB.
function guideSamples(category: Category, sections: FabricGuideSection[], photos: Record<string, FabricReference>): Sample[] {
  return sections.flatMap(section => section.groups.flatMap(group => group.entries.map(entry => ({
    id: category + "/" + entry.name,
    category,
    categoryLabel: garments[category].label,
    name: entry.name + " " + garments[category].label.toLowerCase(),
    fabric: entry.name,
    fabricGroup: group.name,
    section: section.heading,
    description: entry.description,
    source: entry.source,
    reference: photos[entry.name],
    image: photos[entry.name]?.image || "",
  }))));
}

const guides = [
  ...guideSamples("shirts", shirtFabricSections, shirtReferences),
  ...guideSamples("suits", suitFabricSections, suitReferences),
  ...guideSamples("pants", pantsFabricSections, pantsReferences),
];

export function catalogueSamples(products: Product[], category: string, term: string) {
  return [...guides, ...products].filter((p: Sample) => {
    if (category !== "all" && p.category !== category) return false;
    if (!term) return true;
    const aliases = { "t-shirts": "tees", shirts: "shirting", suits: "suiting jackets", pants: "trousers" };
    return [p.name, p.categoryLabel, aliases[p.category], p.section, p.fabricGroup, p.fabric, p.brand,
      p.description, p.brand && "brands"].join(" ").toLowerCase().includes(term);
  });
}
