export type FabricGuideEntry = {
  name: string;
  description: string;
  source?: { label: string; url: string };
};

export type FabricGuideSection = {
  heading: string;
  groups: { name: string; entries: FabricGuideEntry[] }[];
};

export const pantsFabricSections: FabricGuideSection[] = [
  {
    heading: "By fiber content",
    groups: [
      { name: "Natural fibers", entries: [
        { name: "Cotton", description: "Soft, absorbent and versatile. Used in chinos, jeans, cargos and everyday trousers." },
        { name: "Wool", description: "Offers drape and wrinkle recovery for dress trousers. Lightweight versions suit warmer weather; heavier fabrics provide warmth." },
        { name: "Linen", description: "Crisp and breathable in suitable constructions, making it popular for relaxed summer trousers. It wrinkles easily." },
        { name: "Hemp", description: "A strong plant fiber used for textured casual trousers, often blended with cotton for a softer feel." },
      ] },
      { name: "Regenerated cellulose fibers", entries: [
        { name: "Viscose / Rayon", description: "Creates soft, flowing trousers with a fluid drape." },
        { name: "Lyocell", description: "A regenerated cellulose fiber used for smooth, softly draping trousers and denim blends." },
        { name: "Modal", description: "Soft and supple, commonly found in lounge pants and comfort-focused blends." },
      ] },
      { name: "Synthetic fibers", entries: [
        { name: "Polyester", description: "Durable, quick-drying and wrinkle-resistant. Used in uniform trousers, dress blends and sportswear." },
        { name: "Nylon / Polyamide", description: "Strong and abrasion-resistant, making it useful for hiking, travel and performance pants." },
        { name: "Elastane / Spandex", description: "Adds stretch and helps fitted trousers, jeans and leggings recover their shape." },
      ] },
      { name: "Blended fabrics", entries: [
        { name: "Cotton–Elastane", description: "Common in stretch chinos and jeans. A 98/2 blend is one example; actual stretch depends on construction." },
        { name: "Cotton–Polyester", description: "Adds dimensional stability and wrinkle resistance to casual and work trousers." },
        { name: "Polyester–Viscose / PV", description: "Provides a smooth, draping fabric for office and uniform trousers." },
        { name: "Wool–Polyester", description: "Used for durable dress trousers with wool content." },
        { name: "Linen–Cotton", description: "Combines linen’s texture with cotton’s softer feel." },
        { name: "Nylon–Elastane", description: "Provides stretch and abrasion resistance for outdoor and active pants." },
      ] },
    ],
  },
  {
    heading: "By construction & finish",
    groups: [
      { name: "Woven fabrics", entries: [
        { name: "Chino Twill", description: "A compact twill, commonly cotton or a cotton blend, used for smart-casual trousers." },
        { name: "Denim", description: "Typically a warp-faced twill with colored lengthwise yarns and lighter crosswise yarns. Used primarily for jeans.", source: { label: "CottonWorks denim guide", url: "https://cottonworks.com/learning-hub/denim/denim-basics/" } },
        { name: "Gabardine", description: "A tightly woven twill used for smooth, structured dress and uniform trousers." },
        { name: "Canvas / Duck", description: "A firm plain-weave fabric used for rugged work pants and utility styles." },
        { name: "Ripstop", description: "Incorporates reinforcing yarns in a grid to help limit the spread of tears. Common in outdoor and cargo pants." },
        { name: "Corduroy", description: "A cut-pile fabric with raised vertical ribs called wales. Used for textured casual trousers.", source: { label: "CottonWorks corduroy definition", url: "https://cottonworks.com/encyclopedia-item/corduroy/" } },
        { name: "Flannel", description: "A softly finished fabric, commonly wool for dress trousers, with a warm, slightly fuzzy surface." },
      ] },
      { name: "Knitted fabrics", entries: [
        { name: "Jersey", description: "A flexible knit used for lounge pants and lightweight casual styles." },
        { name: "French Terry", description: "Usually smooth outside with loops inside. Common in joggers and moderately warm sweatpants." },
        { name: "Sweatshirt Fleece", description: "A knit with a brushed, fluffy inner surface for warmer sweatpants." },
        { name: "Ponte", description: "A firm double-knit fabric that combines stretch with structure, commonly used for pull-on and tailored-looking pants." },
        { name: "Interlock", description: "A smooth double knit used for comfortable lounge and active pants." },
      ] },
      { name: "Finish", entries: [
        { name: "Brushed / Peached", description: "Surface treatments that create a softer touch. They can be applied to different base fabrics and do not identify the fiber content." },
      ] },
    ],
  },
];
