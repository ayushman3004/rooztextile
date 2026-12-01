// Keep the original supplier page with each reference so a swatch can be identified.
export const suitingBrands = ["Kanchan", "Sketcher's Uniform", "Supershine", "Suncity Gwalior Suitings", "Sonco Suitings"];

export const suitingPhotos = {
  kanchan: {
    image: "/media/suitings/kanchan-weaving.webp",
    caption: "Checked fabric on the loom at Kanchan India",
    source: "https://kanchanindia.com/products/fabric/#suitings",
  },
  mintop: {
    image: "/media/suitings/sketchers-mintop.webp",
    caption: "Sketcher’s Uniform · 6701 Mintop Fancy Suiting",
    source: "https://www.sketchersindia.in/6701-mintop-fancy-suiting-fabric-10038637.html",
  },
  rangoli: {
    image: "/media/suitings/sketchers-rangoli.webp",
    caption: "Sketcher’s Uniform · 4509 Rangoli Suiting",
    source: "https://www.sketchersindia.in/4509-rangoli-suiting-fabric-10038685.html",
  },
  sonco: {
    image: "/media/suitings/sonco-merino.webp",
    caption: "Sonco Suitings · Merino Wool fabric detail",
    source: "https://www.jbsonco.com/Default.aspx",
  },
};

export function suitingImage(brand: string, category: "pants" | "suits") {
  if (brand === "Kanchan") return suitingPhotos.kanchan.image;
  if (brand === "Sonco Suitings") return suitingPhotos.sonco.image;
  if (brand === "Sketcher's Uniform") {
    return category === "suits" ? suitingPhotos.mintop.image : suitingPhotos.rangoli.image;
  }
  return "";
}

export const suitCollectionPhoto = {
  image: "/media/suitings/collection.webp",
  caption: "Suit jackets on a rail",
  photographer: "Nate Johnston",
  source: "https://unsplash.com/photos/a-bunch-of-suits-hanging-on-a-rack-NQt7oV6bP9M",
  license: "https://unsplash.com/license",
};
