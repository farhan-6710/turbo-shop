"use client";

import HeaderTop from "@/components/header/HeaderTop";
import Header from "@/components/header/Header";
import Footer from "@/components/footer/Footer";
import ErrorState from "@/components/shared/ErrorState";
import { Button } from "@/components/ui/button";
import { TransitionLink } from "@/lib/TransitionLink";

interface RouteErrorProps {
  error: Error & { digest?: string };
  reset: () => void;
}

/** Any page that fails to render: explain, retry, or go home. Details stay in the server log. */
export default function RouteError({ reset }: RouteErrorProps) {
  return (
    <>
      <HeaderTop />
      <Header />
      <main className="bg-whiteTwo px-4 py-16 dark:bg-blackTwo sm:py-24">
        <ErrorState
          className="mx-auto max-w-2xl"
          title="This page didn't load"
          description="Something went wrong on our side. Try again, or head back to the home page."
          onRetry={reset}
          action={
            <Button asChild variant="outline" className="font-sans">
              <TransitionLink href="/">Back to home</TransitionLink>
            </Button>
          }
        />
      </main>
      <Footer />
    </>
  );
}
