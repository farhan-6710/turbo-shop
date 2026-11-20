import type { LucideIcon } from "lucide-react";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface EmptyStateProps {
  icon: LucideIcon;
  title: string;
  description: string;
  /** Buttons or links that lead somewhere useful. */
  action?: ReactNode;
  className?: string;
}

/** Shown when a list has nothing to show: says why and offers the next step. */
const EmptyState = ({ icon: Icon, title, description, action, className }: EmptyStateProps) => (
  <div
    className={cn(
      "flex flex-col items-center gap-4 rounded-2xl border border-dashed bg-card px-6 py-14 text-center sm:py-16",
      className,
    )}
  >
    <span className="grid size-16 place-items-center rounded-full border bg-whiteTwo text-muted-foreground dark:bg-blackTwo">
      <Icon className="size-7" aria-hidden="true" />
    </span>
    <h2 className="text-2xl font-bold sm:text-3xl">{title}</h2>
    <p className="max-w-md text-muted-foreground">{description}</p>
    {action ? <div className="mt-2 flex flex-wrap justify-center gap-3">{action}</div> : null}
  </div>
);

export default EmptyState;
