import { PartOffer } from "@/lib/pricing";
import { cn } from "@/lib/utils";

interface PriceTagProps {
  offer: PartOffer;
  size?: "md" | "lg";
  className?: string;
}

/** Current price, the struck-through original when it is higher, and the saving. */
const PriceTag = ({ offer, size = "md", className }: PriceTagProps) => {
  const hasSaving = offer.discountPercent > 0;

  return (
    <div className={cn("flex flex-wrap items-baseline gap-x-2 gap-y-1", className)}>
      <span className={cn("font-sans font-bold tracking-tight", size === "lg" ? "text-3xl" : "text-xl")}>
        {offer.current}
      </span>
      {hasSaving && (
        <>
          <span className="font-sans text-sm text-muted-foreground line-through">{offer.original}</span>
          <span className="font-sans text-xs font-semibold uppercase tracking-wide text-emerald-600 dark:text-emerald-400">
            Save {offer.discountPercent}%
          </span>
        </>
      )}
    </div>
  );
};

export default PriceTag;
