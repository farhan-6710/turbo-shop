import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/seo";
import { VEHICLE_MAKES } from "@/data/vehicleMakes";

const STATIC_PATHS = ["", "/universal-products", "/about", "/contact-us"];

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [...STATIC_PATHS, ...VEHICLE_MAKES.map((make) => make.path)];
  return paths.map((path) => ({
    url: `${siteUrl}${path}`,
    changeFrequency: "weekly",
    priority: path === "" ? 1 : 0.7,
  }));
}
