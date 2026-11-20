import type { Metadata } from "next";
import { notFound } from "next/navigation";
import HeaderTop from "@/components/header/HeaderTop";
import Header from "@/components/header/Header";
import Footer from "@/components/footer/Footer";
import BreadcrumbSection from "@/components/products-listing/BreadcrumbSection";
import ProductsSection from "@/components/products-listing/ProductsSection";
import { SelectVehicleMake } from "@/components/extras/SelectVehicleMake";
import ScrollToTop from "@/components/extras/ScrollToTop";
import ShippingFeeToast from "@/components/extras/ShippingFeeToast";
import PageEnter from "@/components/extras/PageEnter";
import { listMakeProducts, listMakes } from "@/server/catalog/catalogRepository";
import { makeSlugFromSegment } from "@/lib/catalogTypes";

export const revalidate = 3600;

interface MakePageProps {
  params: Promise<{ makeSlug: string }>;
}

const findMakeSummary = async (segment: string) => {
  const slug = makeSlugFromSegment(segment);
  const makes = await listMakes();
  return makes.find((make) => make.slug === slug) ?? null;
};

export async function generateStaticParams() {
  const makes = await listMakes();
  return makes.map((make) => ({ makeSlug: `${make.slug}-products` }));
}

export async function generateMetadata({ params }: MakePageProps): Promise<Metadata> {
  const make = await findMakeSummary((await params).makeSlug);
  if (!make) return {};
  return {
    title: `${make.name} turbos & cartridges`,
    description: `${make.productCount} ${make.name} turbochargers and cartridges with OEM part numbers, left and right parts and USD / CAD prices.`,
    alternates: { canonical: make.path },
  };
}

/** A make's catalogue: `/bmw-products`, `/audi-products`, … Products come from the database. */
export default async function MakePage({ params }: MakePageProps) {
  const make = await findMakeSummary((await params).makeSlug);
  if (!make) notFound();
  const products = (await listMakeProducts(make.slug)) ?? [];

  return (
    <>
      <PageEnter />
      <HeaderTop />
      <Header />
      <SelectVehicleMake />
      <ShippingFeeToast heading="SHIPPING CHARGES FOR REPAIR" text="ADDITIONAL $200 FOR SHIPPING FOR PRODUCT REPAIRS." />
      <BreadcrumbSection
        title={`SHOP ${make.name.toUpperCase()} PRODUCTS`}
        breadcrumbs={[{ label: "Home", href: "/" }, { label: `${make.slug}-products` }]}
      />
      <ProductsSection make={make} productsData={products} />
      <ScrollToTop />
      <Footer />
    </>
  );
}
