import { Compass } from "lucide-react";
import HeaderTop from "@/components/header/HeaderTop";
import Header from "@/components/header/Header";
import Footer from "@/components/footer/Footer";
import EmptyState from "@/components/shared/EmptyState";
import { SelectVehicleMake } from "@/components/extras/SelectVehicleMake";
import { Button } from "@/components/ui/button";
import { TransitionLink } from "@/lib/TransitionLink";

/** Unknown URLs, makes and products. */
export default function NotFound() {
  return (
    <>
      <HeaderTop />
      <Header />
      <SelectVehicleMake />
      <main className="bg-whiteTwo px-4 py-16 dark:bg-blackTwo sm:py-24">
        <EmptyState
          icon={Compass}
          className="mx-auto max-w-2xl"
          title="We couldn't find that page"
          description="The part or page may have moved. Pick your vehicle make, browse universal parts, or start from the home page."
          action={
            <>
              <Button asChild className="font-sans">
                <TransitionLink href="/">Back to home</TransitionLink>
              </Button>
              <Button asChild variant="outline" className="font-sans">
                <TransitionLink href="/universal-products">Universal parts</TransitionLink>
              </Button>
            </>
          }
        />
      </main>
      <Footer />
    </>
  );
}
