"use client";

import "./globals.css";
import ErrorState from "@/components/shared/ErrorState";

interface GlobalErrorProps {
  error: Error & { digest?: string };
  reset: () => void;
}

/** Last resort when the root layout itself fails: it replaces the whole document. */
export default function GlobalError({ reset }: GlobalErrorProps) {
  return (
    <html lang="en" className="dark">
      <body className="grid min-h-svh place-items-center bg-blackOne px-4 text-whiteOne">
        <ErrorState
          className="w-full max-w-xl"
          title="The shop didn't load"
          description="Something went wrong on our side. Please try again in a moment."
          onRetry={reset}
        />
      </body>
    </html>
  );
}
