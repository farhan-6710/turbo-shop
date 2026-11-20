import type { Metadata, Viewport } from "next";
import { brand, mailtoHref } from "@/constants/brand";

/**
 * Absolute base for canonical and Open Graph URLs.
 * On Vercel, the production domain is set automatically; elsewhere the manifest's `siteUrl` is used.
 */
export const siteUrl = process.env.VERCEL_PROJECT_PRODUCTION_URL
  ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
  : brand.siteUrl;

/** Root metadata. The share image and icons come from files in `src/app/` (opengraph-image.jpg, icon.png, …). */
export const rootMetadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: brand.seo.title, template: brand.seo.titleTemplate },
  description: brand.seo.description,
  applicationName: brand.name,
  keywords: brand.seo.keywords,
  authors: [{ name: brand.author.name, url: brand.author.url }],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: "/",
    siteName: brand.name,
    title: brand.seo.title,
    description: brand.seo.description,
    locale: brand.seo.locale,
  },
  twitter: {
    card: "summary_large_image",
    title: brand.seo.title,
    description: brand.seo.description,
  },
  robots: { index: true, follow: true },
  formatDetection: { telephone: true, email: true },
};

export const rootViewport: Viewport = {
  themeColor: brand.seo.themeColor,
};

/** schema.org business card for search engines. */
export const storeJsonLd = {
  "@context": "https://schema.org",
  "@type": "AutoPartsStore",
  name: brand.name,
  description: brand.seo.description,
  url: siteUrl,
  logo: `${siteUrl}/icon.png`,
  image: `${siteUrl}/opengraph-image.jpg`,
  telephone: brand.contact.phone,
  email: mailtoHref.replace("mailto:", ""),
  areaServed: "CA",
  sameAs: Object.values(brand.social),
};
