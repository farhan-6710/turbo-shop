import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/seo";

const STATIC_PATHS = ["", "/universal-products", "/about", "/contact-us"];
const MAKES = [
  "audi", "bmw", "cadillac", "chevrolet", "fiat", "ford",
  "gmc", "lincoln", "mini", "subaru", "tiguan", "volkswagen",
];

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [...STATIC_PATHS, ...MAKES.map((make) => `/${make}-products`)];
  return paths.map((path) => ({
    url: `${siteUrl}${path}`,
    changeFrequency: "weekly",
    priority: path === "" ? 1 : 0.7,
  }));
}
