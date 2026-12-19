import type { MetadataRoute } from "next";
import { OASIS_PRODUCTS, oasisHref } from "@/lib/oasis";
import { PRODUCTS, absoluteUrl, type ProductKey } from "@/lib/site";

export const dynamic = "force-static";

// Bump this when page content changes so search engines re-crawl.
const LAST_MODIFIED = "2026-11-22";

const PRIORITY: Record<ProductKey, number> = {
  swms: 0.9,
  smartTouch: 0.9,
  contactless: 0.8,
  pel: 0.8,
  facility: 0.7,
  oasis: 0.8,
};

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: absoluteUrl("/"), lastModified: LAST_MODIFIED, priority: 1 },
    ...(Object.keys(PRIORITY) as ProductKey[]).map((key) => ({
      url: absoluteUrl(PRODUCTS[key].href),
      lastModified: LAST_MODIFIED,
      priority: PRIORITY[key],
    })),
    ...OASIS_PRODUCTS.map((p) => ({
      url: absoluteUrl(oasisHref(p)),
      lastModified: LAST_MODIFIED,
      priority: 0.7,
    })),
  ];
}
