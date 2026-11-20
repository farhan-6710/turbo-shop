import Footer from "@/components/footer/Footer";
import Header from "@/components/header/Header";
import HeaderTop from "@/components/header/HeaderTop";
import HeroSection from "@/components/hero/HeroSection";
import PopularProductsSection from "@/components/popular-products/PopularProductsSection";
import ContactUsSection from "@/components/contact-us/ContactUsSection";
import { SelectVehicleMake } from "@/components/extras/SelectVehicleMake";
import PageEnter from "@/components/extras/PageEnter";
import { listPopularProducts } from "@/server/catalog/catalogRepository";
import ScrollToTopp from "@/components/extras/ScrollToTop";
import ShippingFeeToast from "@/components/extras/ShippingFeeToast";
import CartridgeFacts from "@/components/products-listing/CartridgeFacts";
import ReviewsSection from "@/components/reviews/ReviewsSection";
import FaqSection from "@/components/faq/FaqSection";
import BrandCta from "@/components/shared/BrandCta";

export const revalidate = 3600;

/** Home page. Popular products come from the database. */
export default async function Page() {
  const popularProducts = await listPopularProducts();

  return (
    <div className="bg-whiteOne dark:bg-blackOne">
      <PageEnter />
      <HeaderTop />
      <Header />
      <SelectVehicleMake />
      <ShippingFeeToast heading="SHIPPING CHARGES FOR REPAIR" text="ADDITIONAL $200 FOR SHIPPING FOR PRODUCT REPAIRS." />
      <HeroSection />
      <PopularProductsSection products={popularProducts} />
      <CartridgeFacts />
      <ReviewsSection />
      <FaqSection />
      <ContactUsSection />
      <BrandCta />
      <ScrollToTopp />
      <Footer />
    </div>
  );
}
