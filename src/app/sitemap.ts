import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/seo";
import { listMakes } from "@/server/catalog/catalogRepository";

const STATIC_PATHS = ["", "/about", "/universal-products", "/contact-us"];

export const revalidate = 3600;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const makes = await listMakes();
  const paths = [...STATIC_PATHS, ...makes.map((make) => make.path)];
  return paths.map((path) => ({
    url: `${siteUrl}${path}`,
    changeFrequency: "weekly",
    priority: path === "" ? 1 : 0.7,
  }));
}
