import type { Metadata } from "next";
import { PRODUCTS, SITE, absoluteUrl, type ProductKey } from "./site";

type PageSeo = {
  title: string;
  description: string;
  /** Path on the site, e.g. "/products/smart-facility-monitoring" */
  path: string;
  /** Path of a 1200×630 share image in /public */
  image: string;
};

/**
 * Full metadata for one page. Next.js replaces (does not merge) nested objects
 * such as openGraph between layout and page, so every page sets them in full.
 */
export function pageMetadata({ title, description, path, image }: PageSeo): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title,
      description,
      url: path,
      siteName: SITE.name,
      type: "website",
      locale: "en_IN",
      images: [{ url: image, width: 1200, height: 630, alt: title }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [image],
    },
  };
}

export function breadcrumbJsonLd(product: ProductKey, crumbName?: string) {
  const p = PRODUCTS[product];
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: absoluteUrl("/") },
      {
        "@type": "ListItem",
        position: 2,
        name: crumbName ?? p.name,
        item: absoluteUrl(p.href),
      },
    ],
  };
}
