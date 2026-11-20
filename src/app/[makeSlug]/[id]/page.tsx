import type { Metadata } from "next";
import { notFound } from "next/navigation";
import HeaderTop from "@/components/header/HeaderTop";
import Header from "@/components/header/Header";
import Footer from "@/components/footer/Footer";
import ProductDetails from "@/components/product-details/ProductDetails";
import { SelectVehicleMake } from "@/components/extras/SelectVehicleMake";
import ScrollToTop from "@/components/extras/ScrollToTop";
import PageEnter from "@/components/extras/PageEnter";
import { findMakeProduct, listProductRoutes } from "@/server/catalog/catalogRepository";
import { makeSlugFromSegment } from "@/lib/catalogTypes";
import { firstImage } from "@/lib/pricing";

export const revalidate = 3600;

interface ProductPageProps {
  params: Promise<{ makeSlug: string; id: string }>;
}

const loadProduct = async (params: ProductPageProps["params"]) => {
  const { makeSlug, id } = await params;
  const slug = makeSlugFromSegment(makeSlug);
  const number = Number.parseInt(id, 10);
  if (!slug || !Number.isInteger(number)) return null;
  return findMakeProduct(slug, number);
};

/** Prerender every product, so unknown ids get a real 404 instead of a streamed not-found page. */
export async function generateStaticParams() {
  const routes = await listProductRoutes();
  return routes.map(({ slug, number }) => ({ makeSlug: `${slug}-products`, id: String(number) }));
}

export async function generateMetadata({ params }: ProductPageProps): Promise<Metadata> {
  const product = await loadProduct(params);
  if (!product) return {};
  const title = `${product.brand} ${product.modelName}`;
  return { title, openGraph: { title, images: [firstImage(product)] } };
}

/** One product: gallery, description, parts with prices and add to cart. */
export default async function ProductPage({ params }: ProductPageProps) {
  const product = await loadProduct(params);
  if (!product) notFound();
  const images = Array.isArray(product.imgPath) ? product.imgPath : [product.imgPath];

  return (
    <>
      <PageEnter />
      <HeaderTop />
      <Header />
      <SelectVehicleMake />
      <ProductDetails product={product} images={images} />
      <ScrollToTop />
      <Footer />
    </>
  );
}
