import { CircleAlert, RotateCcw } from "lucide-react";
import type { ReactNode } from "react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface ErrorStateProps {
  title?: string;
  description: string;
  /** Runs the failed load again. Without it, no retry button shows. */
  onRetry?: () => void;
  /** Extra actions beside the retry button. */
  action?: ReactNode;
  className?: string;
}

/** Shown when something failed to load: says what happened and offers a retry. */
const ErrorState = ({ title = "Something went wrong", description, onRetry, action, className }: ErrorStateProps) => (
  <div
    role="alert"
    className={cn("flex flex-col items-center gap-4 rounded-2xl border bg-card px-6 py-14 text-center sm:py-16", className)}
  >
    <span className="grid size-16 place-items-center rounded-full border border-destructive/30 text-destructive">
      <CircleAlert className="size-7" aria-hidden="true" />
    </span>
    <h2 className="text-2xl font-bold sm:text-3xl">{title}</h2>
    <p className="max-w-md text-muted-foreground">{description}</p>
    {onRetry || action ? (
      <div className="mt-2 flex flex-wrap justify-center gap-3">
        {onRetry ? (
          <Button onClick={onRetry} className="font-sans">
            <RotateCcw className="size-4" aria-hidden="true" />
            Try again
          </Button>
        ) : null}
        {action}
      </div>
    ) : null}
  </div>
);

export default ErrorState;
