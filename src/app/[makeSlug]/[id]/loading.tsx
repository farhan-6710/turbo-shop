import HeaderTop from "@/components/header/HeaderTop";
import Header from "@/components/header/Header";
import ProductDetailsSkeleton from "@/components/product-details/ProductDetailsSkeleton";

/** Shown while a product page loads. */
export default function ProductPageLoading() {
  return (
    <>
      <HeaderTop />
      <Header />
      <ProductDetailsSkeleton />
    </>
  );
}
