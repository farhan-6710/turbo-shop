import type { Metadata, Viewport } from "next";
import { brand } from "@/constants/brand";

/**
 * Absolute base for canonical and Open Graph URLs.
 * On Vercel, the production domain is set automatically; elsewhere the manifest's `siteUrl` is used.
 */
export const siteUrl = process.env.VERCEL_PROJECT_PRODUCTION_URL
  ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
  : brand.siteUrl;

const shareImage = { ...brand.seo.image, type: "image/jpeg" };

/** Root metadata. Icons come from files in `src/app/` (favicon.ico, icon.png, apple-icon.png). */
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
    images: [shareImage],
  },
  twitter: {
    card: "summary_large_image",
    title: brand.seo.title,
    description: brand.seo.description,
    images: [shareImage],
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
  image: `${siteUrl}${brand.seo.image.url}`,
  telephone: brand.contact.phone,
  email: brand.contact.email,
  areaServed: "CA",
  sameAs: Object.values(brand.social),
};
