import type { FabricGuideSection } from "./pants-fabrics";

export const suitFabricSections: FabricGuideSection[] = [
  {
    heading: "By fiber content",
    groups: [
      { name: "Natural fibers", entries: [
        { name: "Wool", description: "A versatile suiting fiber valued for drape and wrinkle recovery. Weight, yarn and weave influence how a suit feels and wears.", source: { label: "Woolmark suiting guide", url: "https://www.woolmark.com/z.archive/archive-industry/suiting/" } },
        { name: "Merino Wool", description: "Fine wool used in suiting across a range of weights, from lightweight tailored pieces to warmer suits." },
        { name: "Cotton", description: "A versatile option for casual tailoring, available in constructions ranging from smooth twill to textured seersucker." },
        { name: "Linen", description: "A crisp, textured choice for relaxed warm-weather tailoring. Its characteristic creases are part of its appearance." },
        { name: "Silk", description: "A lustrous fiber sometimes used in tailoring or blended into suiting to contribute sheen and a smooth hand." },
      ] },
      { name: "Regenerated and synthetic fibers", entries: [
        { name: "Viscose / Rayon", description: "A regenerated cellulose fiber used in some suit fabrics and blends for a softer, more fluid drape." },
        { name: "Polyester", description: "Used in suiting and blends to support durability and easy care; the fabric’s feel depends on its construction." },
        { name: "Elastane / Spandex", description: "Added in small amounts to some tailored fabrics for stretch and ease of movement." },
      ] },
      { name: "Blended fabrics", entries: [
        { name: "Wool–Polyester", description: "Combines wool with polyester in suiting used for businesswear and uniforms." },
        { name: "Wool–Silk", description: "Combines wool’s drape with silk’s luster in tailored fabrics." },
        { name: "Wool–Linen", description: "A blend that can combine wool’s drape with linen’s textured character for warmer-weather tailoring." },
        { name: "Polyester–Viscose / PV", description: "A smooth, draping blend used for officewear and uniform suiting." },
        { name: "Cotton–Elastane", description: "A cotton-based blend with added stretch, often used for more relaxed tailoring." },
        { name: "Linen–Cotton", description: "Combines linen’s texture with the softer hand of cotton for casual suits and jackets." },
      ] },
    ],
  },
  {
    heading: "By yarn, construction & finish",
    groups: [
      { name: "Yarn and fabric types", entries: [
        { name: "Worsted Wool", description: "Worsted-spun wool yarns use longer fibers and create smooth, refined fabrics commonly used for suiting.", source: { label: "Woolmark material guide", url: "https://www.woolmark.com/globalassets/_06-new-woolmark/_industry/source-wool/supply-compass/sustainable-material-guide---wool.pdf" } },
        { name: "Twill", description: "A woven construction with diagonal lines, used in many suit fabrics for a smooth drape.", source: { label: "CottonWorks weave guide", url: "https://cottonworks.com/learning-hub/weaving/basic-woven-fabric-designs/" } },
        { name: "Gabardine", description: "A tightly woven twill used for smooth, structured jackets and trousers." },
        { name: "Herringbone", description: "A reversing twill that creates a broken zigzag pattern in the fabric." },
        { name: "Hopsack", description: "An open basket-weave fabric with a visible texture, often used for tailored jackets." },
        { name: "Flannel", description: "A softly finished fabric with a gently fuzzy surface, popular for cooler-weather tailoring." },
        { name: "Tweed", description: "A textured woven fabric, commonly wool, used for jackets and suits with a more substantial feel." },
        { name: "Seersucker", description: "A puckered fabric that adds texture to relaxed, warm-weather suits and jackets." },
        { name: "Velvet", description: "A pile fabric with a soft surface and distinctive sheen, often chosen for occasion jackets." },
      ] },
      { name: "Patterns", entries: [
        { name: "Pinstripe", description: "Fine, regularly spaced stripes used in classic tailored suits. The stripe describes a pattern rather than a fiber." },
        { name: "Checks", description: "Intersecting lines create patterns such as windowpane or Prince of Wales checks across different suiting fabrics." },
        { name: "Houndstooth", description: "A broken check pattern used in jackets and suiting, from subtle small-scale designs to bold patterns." },
      ] },
      { name: "Finishes", entries: [
        { name: "Brushed / Milled", description: "Finishing processes can raise or soften the fabric surface for a fuller, warmer-looking texture." },
        { name: "Crease-Resistant", description: "Some fabrics receive treatments intended to improve wrinkle resistance. Results depend on the material and finish." },
      ] },
    ],
  },
];
