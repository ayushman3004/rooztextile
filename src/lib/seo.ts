import type { Metadata } from "next";

export function pageMetadata(path: string, title: string, description: string): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      locale: "en_IN",
      siteName: "RoozTextile",
      url: path,
      title: `${title} | RoozTextile`,
      description,
      images: [{ url: "/media/t-shirts/ringspun-cotton.webp", width: 512, height: 512, alt: "Illustrative ringspun cotton T-shirt detail" }],
    },
    twitter: { card: "summary_large_image", title: `${title} | RoozTextile`, description },
  };
}
