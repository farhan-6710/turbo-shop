"use client";

import { ShoppingCart } from "lucide-react";
import { Button } from "@/components/ui/button";
import EmptyState from "@/components/shared/EmptyState";
import ErrorState from "@/components/shared/ErrorState";
import { useMounted } from "@/hooks/useMounted";
import { Currency } from "@/lib/pricing";
import { TransitionLink } from "@/lib/TransitionLink";
import { loadAccountCart } from "@/services/accountCart";
import useCartStore from "@/store/useCartStore";
import useCurrencyStore from "@/store/useCurrencyStore";
import CartLineItem from "./CartLineItem";
import CartSkeleton from "./CartSkeleton";
import CartSummary from "./CartSummary";

const EmptyCart = () => (
  <EmptyState
    icon={ShoppingCart}
    title="Your cart is empty"
    description="Pick your vehicle make or browse universal parts, then add the left or right part you need. It waits here until you call to buy."
    action={
      <>
        <Button asChild className="font-sans">
          <TransitionLink href="/universal-products">Browse universal parts</TransitionLink>
        </Button>
        <Button asChild variant="outline" className="font-sans">
          <TransitionLink href="/contact-us">Get a quote</TransitionLink>
        </Button>
      </>
    }
  />
);

/** The cart body: skeleton while the cart loads, error with retry, empty state, or lines and summary. */
const CartBody = () => {
  const isMounted = useMounted();
  const cart = useCartStore((state) => state.cart);
  const status = useCartStore((state) => state.status);
  const currency = useCurrencyStore((state) => state.currency) as Currency;

  if (!isMounted || status === "loading") return <CartSkeleton />;
  if (status === "error") {
    return (
      <ErrorState
        title="We couldn't load your saved cart"
        description="Your account's cart didn't come through. Check your connection and try again."
        onRetry={() => void loadAccountCart()}
      />
    );
  }
  if (cart.length === 0) return <EmptyCart />;

  return (
    <div className="grid items-start gap-8 lg:grid-cols-[minmax(0,1fr)_24rem]">
      <ul className="space-y-4" aria-label="Cart items">
        {cart.map((line) => (
          <CartLineItem key={`${line.product.key ?? line.product.id}-${line.part}`} line={line} currency={currency} />
        ))}
      </ul>
      <CartSummary lines={cart} currency={currency} />
    </div>
  );
};

/** `/my-cart`: heading, then the cart body. */
const MyCart = () => (
  <section className="border-t bg-whiteTwo py-12 dark:bg-blackTwo sm:py-16">
    <div className="container mx-auto space-y-8 px-4">
      <div className="space-y-3">
        <p className="inline-flex items-center gap-2 font-sans text-sm font-semibold uppercase tracking-[0.2em] text-primary dark:text-neutral-400">
          <span className="h-px w-8 bg-primary dark:bg-neutral-600" aria-hidden="true" />
          Your cart
        </p>
        <h1 className="text-4xl font-bold sm:text-5xl">Parts you&apos;ve picked</h1>
      </div>
      <CartBody />
    </div>
  </section>
);

export default MyCart;
