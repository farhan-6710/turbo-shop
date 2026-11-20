import HeaderTop from "@/components/header/HeaderTop";
import Header from "@/components/header/Header";
import MakePageSkeleton from "@/components/products-listing/MakePageSkeleton";

/** Shown while a make page loads. */
export default function MakePageLoading() {
  return (
    <>
      <HeaderTop />
      <Header />
      <MakePageSkeleton />
    </>
  );
}
