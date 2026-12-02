import type { FabricGuideSection } from "./pants-fabrics";

export const shirtFabricSections: FabricGuideSection[] = [
  {
    heading: "By fiber content",
    groups: [
      { name: "Natural fibers", entries: [
        { name: "Cotton", description: "Absorbent and versatile, making it a standard choice for formal, office and casual shirts." },
        { name: "Pima / Supima Cotton", description: "Extra-long-staple cotton capable of producing fine, smooth yarns. Supima identifies qualifying American-grown Pima cotton." },
        { name: "Linen", description: "Crisp and textured, widely used for airy summer shirts. Its natural creasing creates a relaxed appearance." },
        { name: "Hemp", description: "A durable plant fiber used in textured casual shirts, often blended with cotton." },
        { name: "Silk", description: "Smooth and lustrous, with a fluid drape suited to dressy and statement shirts." },
        { name: "Merino Wool", description: "Used in some travel and outdoor shirts for moisture-vapor absorption and temperature comfort." },
      ] },
      { name: "Regenerated cellulose fibers", entries: [
        { name: "Viscose / Rayon", description: "Soft and flowing, commonly used for printed resort shirts and relaxed cuts." },
        { name: "Modal", description: "A soft regenerated cellulose fiber used in fluid casual shirts and blends." },
        { name: "Lyocell", description: "Produces smooth, softly draping shirting and blends." },
        { name: "Bamboo Viscose", description: "Viscose made using bamboo as the cellulose source. Its properties depend on processing and fabric construction." },
      ] },
      { name: "Synthetic fibers", entries: [
        { name: "Polyester", description: "Wrinkle-resistant and quick-drying, used in uniforms, printed shirts and performance styles." },
        { name: "Nylon / Polyamide", description: "Lightweight and strong, commonly found in outdoor and travel shirts." },
        { name: "Elastane / Spandex", description: "Added in small amounts for stretch in fitted and performance shirts." },
      ] },
      { name: "Blended fabrics", entries: [
        { name: "Polycotton", description: "Combines cotton and polyester to improve easy care and reduce wrinkling compared with many all-cotton fabrics." },
        { name: "CVC — Chief Value Cotton", description: "A cotton-rich blend, commonly cotton–polyester, that balances cotton feel with easier maintenance." },
        { name: "Cotton–Linen", description: "Combines cotton’s softness with linen’s crisp texture." },
        { name: "Cotton–Elastane", description: "Adds flexibility to fitted office and casual shirts." },
        { name: "Cotton–Lyocell", description: "Produces softer, more fluid shirting." },
        { name: "Polyester–Viscose", description: "Combines resilience with soft drape for casual and uniform shirts." },
      ] },
    ],
  },
  {
    heading: "By construction & finish",
    groups: [
      { name: "Woven fabrics", entries: [
        { name: "Poplin / Broadcloth", description: "Closely related plain-weave shirting fabrics with a smooth, clean surface. Common in formal and office shirts." },
        { name: "Oxford", description: "A basket-weave variation with visible texture, commonly used for button-down shirts." },
        { name: "Pinpoint Oxford", description: "Uses finer yarns for a more refined Oxford fabric suitable for office wear." },
        { name: "Twill", description: "Has diagonal lines and generally drapes well; widely used for dress shirts." },
        { name: "Herringbone", description: "A reversing twill structure that gives shirts a subtle broken zigzag pattern.", source: { label: "CottonWorks weave guide", url: "https://cottonworks.com/learning-hub/weaving/basic-woven-fabric-designs/" } },
        { name: "Chambray", description: "A plain weave, commonly combining colored lengthwise yarns with white crosswise yarns, for a denim-like casual appearance." },
        { name: "Denim", description: "Heavier-looking twill shirting, usually made in lighter weights than denim for jeans." },
        { name: "Dobby", description: "Features small woven geometric patterns or textures." },
        { name: "Jacquard", description: "Allows more elaborate patterns to be woven directly into the fabric." },
        { name: "Seersucker", description: "Has puckered areas that create texture and reduce contact with the skin." },
        { name: "Flannel", description: "Usually brushed cotton or a cotton blend for soft, warm casual shirts." },
      ] },
      { name: "Knitted fabrics", entries: [
        { name: "Piqué", description: "A textured knit widely used for polo shirts." },
        { name: "Jersey", description: "A smooth, flexible knit used for casual polos and some stretch button-front shirts." },
      ] },
      { name: "Finishes", entries: [
        { name: "Easy-Care / Non-Iron", description: "Treatments that improve wrinkle resistance; they are finishes rather than fibers or weaves." },
        { name: "Brushed", description: "Raises surface fibers to create a softer, warmer feel." },
        { name: "Mercerized Cotton", description: "Cotton treated to improve luster and dye uptake; it can be used in different fabric constructions." },
      ] },
    ],
  },
];
