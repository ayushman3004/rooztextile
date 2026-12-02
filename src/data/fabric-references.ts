export type FabricReference = { image: string; source: string; author: string; license: string; caption: string };

export function fabricLicenseUrl(license: string): string | undefined {
  if (license === "Pexels license") return "https://www.pexels.com/license/";
  const match = /^CC (BY-SA|BY) (\d\.\d)$/.exec(license);
  if (match) return `https://creativecommons.org/licenses/${match[1].toLowerCase()}/${match[2]}/`;
  if (license === "CC0") return "https://creativecommons.org/publicdomain/zero/1.0/";
  return undefined;
}

export const fabricReferences: Record<string, FabricReference> = {
  "cotton": {
    "image": "/media/fabric-references/cotton.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:Cotton_fabric.jpg",
    "author": "Мария Павлуша",
    "license": "CC BY 4.0",
    "caption": "Cotton fabric close-up"
  },
  "wool": {
    "image": "/media/fabric-references/wool.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:Harris_Tweed_Handwoven_in_the_outer_Hebrides_Image_0001_Lupus_in_Saxonia.jpg",
    "author": "Lupus in Saxonia",
    "license": "CC BY-SA 4.0",
    "caption": "Harris Tweed wool fabric"
  },
  "hemp": {
    "image": "/media/fabric-references/hemp.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:Hemp-600x600.jpg",
    "author": "Halyma",
    "license": "CC BY-SA 2.0",
    "caption": "Hemp fabric close-up"
  },
  "rayon": {
    "image": "/media/fabric-references/rayon.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:Rayon_sample.jpg",
    "author": "Arkirkland",
    "license": "CC0",
    "caption": "Rayon fabric sample"
  },
  "lyocell": {
    "image": "/media/fabric-references/lyocell.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:Lyocell_Vital_fabric.jpg",
    "author": "Dobrozhinetsky",
    "license": "CC BY-SA 3.0",
    "caption": "Lyocell-containing fabric"
  },
  "polyester": {
    "image": "/media/fabric-references/polyester.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:Sewing_a_new_cloth_with_polyester_fabric_4.jpg",
    "author": "Kambai Akau",
    "license": "CC BY-SA 4.0",
    "caption": "Polyester fabric being sewn"
  },
  "nylon-elastane": {
    "image": "/media/fabric-references/nylon-elastane.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:Carvico-Matte-Nylon-Lycra-Fabric-Coccinella-Red-Italian-Stretch-Fabric-For-Swimwear-Solid-Stone-Fabrics-Inc..jpg",
    "author": "Svillarreal18",
    "license": "CC BY-SA 4.0",
    "caption": "Nylon and Lycra fabric"
  },
  "linen": {
    "image": "/media/fabric-references/linen.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:Lin_tissage.jpg",
    "author": "Vassil",
    "license": "Public domain",
    "caption": "Linen fabric close-up"
  },
  "cotton-polyester": {
    "image": "/media/fabric-references/cotton-polyester.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:Single_Jersey_Fabric.jpg",
    "author": "Hasan Mahedi",
    "license": "CC BY-SA 4.0",
    "caption": "Cotton and polyester single jersey"
  },
  "denim": {
    "image": "/media/fabric-references/denim.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:Denim-closeup.jpg",
    "author": "Ultrasleeper2",
    "license": "CC BY-SA 3.0",
    "caption": "Denim fabric close-up"
  },
  "corduroy": {
    "image": "/media/fabric-references/corduroy.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:Corduroy_fabric.jpg",
    "author": "ArielGlenn",
    "license": "CC BY-SA 3.0",
    "caption": "Corduroy fabric close-up"
  },
  "flannel": {
    "image": "/media/fabric-references/flannel.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:Flannel_fabric_red_and_green.jpg",
    "author": "Jon Seidman",
    "license": "CC BY 2.0",
    "caption": "Flannel fabric"
  },
  "interlock": {
    "image": "/media/fabric-references/interlock.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:Interlockjersey.jpg",
    "author": "teslar",
    "license": "CC BY-SA 3.0",
    "caption": "Interlock jersey"
  },
  "gabardine": {
    "image": "/media/fabric-references/gabardine.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:%E0%A6%97%E0%A7%8D%E0%A6%AF%E0%A6%BE%E0%A6%AC%E0%A6%BE%E0%A6%B0%E0%A7%8D%E0%A6%A1%E0%A6%BF%E0%A6%A8.jpg",
    "author": "কামাল আহমেদ পাশা",
    "license": "CC BY-SA 4.0",
    "caption": "Gabardine fabric"
  },
  "ripstop": {
    "image": "/media/fabric-references/ripstop.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:Rip-stop_NYCO.jpg",
    "author": "MAx 92",
    "license": "CC BY-SA 3.0",
    "caption": "Cotton and nylon ripstop fabric"
  },
  "canvas": {
    "image": "/media/fabric-references/canvas.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:Close_up_of_cotton_duck_canvas.JPG",
    "author": "Clescelius",
    "license": "CC BY-SA 3.0",
    "caption": "Cotton duck canvas"
  },
  "linen-cotton": {
    "image": "/media/fabric-references/linen-cotton.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:Chambray_fabric.jpg",
    "author": "Enby",
    "license": "CC BY-SA 4.0",
    "caption": "Linen and cotton chambray"
  },
  "wool-polyester": {
    "image": "/media/fabric-references/wool-polyester.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:Broek_van_zaalwachtersuniform_van_het_Rijksmuseum,_BK-1979-44-B.jpg",
    "author": "Rijksmuseum",
    "license": "CC0",
    "caption": "Wool and polyester trousers"
  },
  "seersucker": {
    "image": "/media/fabric-references/seersucker.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:Seersucker01closeup.JPG",
    "author": "Peteski1",
    "license": "CC BY-SA 3.0",
    "caption": "Seersucker fabric close-up"
  },
  "herringbone": {
    "image": "/media/fabric-references/herringbone.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:Herringbone.jpg",
    "author": "Kaushik Gopal",
    "license": "CC BY 2.0",
    "caption": "Herringbone fabric"
  },
  "pique": {
    "image": "/media/fabric-references/pique.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:GANT_blue_pique_shirt_men.jpg",
    "author": "Ssu",
    "license": "CC BY-SA 4.0",
    "caption": "GANT piqué polo shirt"
  },
  "oxford": {
    "image": "/media/fabric-references/oxford.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:Oxford_cloth.jpg",
    "author": "Chris Hoare",
    "license": "CC BY 2.0",
    "caption": "Oxford cloth"
  },
  "pinstripe": {
    "image": "/media/fabric-references/pinstripe.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:Pinstripe.jpg",
    "author": "Kaushik Gopal",
    "license": "CC BY 2.0",
    "caption": "Pinstripe fabric"
  },
  "velvet": {
    "image": "/media/fabric-references/velvet.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:Velvet_fabric.jpg",
    "author": "Shiva Theerthagiri",
    "license": "CC BY 4.0",
    "caption": "Red velvet fabric"
  }
};

export const pantsReferenceKeys: Record<string, string> = {
  "Cotton": "cotton",
  "Wool": "wool",
  "Linen": "linen",
  "Hemp": "hemp",
  "Viscose / Rayon": "rayon",
  "Lyocell": "lyocell",
  "Polyester": "polyester",
  "Nylon / Polyamide": "nylon-elastane",
  "Elastane / Spandex": "nylon-elastane",
  "Cotton–Polyester": "cotton-polyester",
  "Nylon–Elastane": "nylon-elastane",
  "Denim": "denim",
  "Gabardine": "gabardine",
  "Corduroy": "corduroy",
  "Flannel": "flannel",
  "Jersey": "cotton-polyester",
  "Interlock": "interlock",
  "Ripstop": "ripstop",
  "Canvas / Duck": "canvas",
  "Linen–Cotton": "linen-cotton",
  "Wool–Polyester": "wool-polyester"
};

export const shirtReferenceKeys: Record<string, string> = {
  "Cotton": "cotton",
  "Linen": "linen",
  "Hemp": "hemp",
  "Viscose / Rayon": "rayon",
  "Lyocell": "lyocell",
  "Polyester": "polyester",
  "Nylon / Polyamide": "nylon-elastane",
  "Elastane / Spandex": "nylon-elastane",
  "Polycotton": "cotton-polyester",
  "Cotton–Linen": "linen-cotton",
  "Chambray": "linen-cotton",
  "Denim": "denim",
  "Flannel": "flannel",
  "Jersey": "cotton-polyester",
  "Oxford": "oxford",
  "Herringbone": "herringbone",
  "Seersucker": "seersucker",
  "Piqué": "pique",
};

export const suitReferenceKeys: Record<string, string> = {
  "Wool": "wool",
  "Cotton": "cotton",
  "Linen": "linen",
  "Viscose / Rayon": "rayon",
  "Polyester": "polyester",
  "Elastane / Spandex": "nylon-elastane",
  "Wool–Polyester": "wool-polyester",
  "Linen–Cotton": "linen-cotton",
  "Gabardine": "gabardine",
  "Herringbone": "herringbone",
  "Flannel": "flannel",
  "Tweed": "wool",
  "Seersucker": "seersucker",
  "Velvet": "velvet",
  "Pinstripe": "pinstripe",
};
