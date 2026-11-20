import { Star } from "lucide-react";
import { cn } from "@/lib/utils";

interface ReviewCardProps {
  index: number;
  name: string;
  vehicle: string;
  rating: number;
  quote: string;
  active: boolean;
}

const MAX_STARS = 5;

const initialsOf = (text: string) =>
  text
    .split(/\s+/)
    .slice(0, 2)
    .map((word) => word.charAt(0).toUpperCase())
    .join("");

/** One customer review. The centred (active) card is lifted and full strength; the others recede. */
const ReviewCard = ({ index, name, vehicle, rating, quote, active }: ReviewCardProps) => (
  <article
    className={cn(
      "relative flex h-full flex-col gap-5 rounded-2xl border bg-card p-6 transition duration-500 sm:p-7 dark:bg-blackTwo",
      active ? "scale-100 shadow-xl dark:shadow-dark" : "scale-[0.94] opacity-70"
    )}
  >
    <div className="flex items-center gap-4">
      <span className="grid size-14 shrink-0 place-items-center rounded-full bg-muted font-display text-lg font-bold text-primary ring-2 ring-border">
        {initialsOf(vehicle)}
      </span>
      <div className="min-w-0">
        <h3 className="truncate text-xl font-bold">{name}</h3>
        <p className="truncate font-sans text-sm text-muted-foreground">{vehicle}</p>
      </div>
      <span className="ml-auto self-start font-sans text-sm tabular-nums text-muted-foreground">{String(index + 1).padStart(2, "0")}</span>
    </div>
    <div className="flex gap-1 text-primary" aria-label={`${rating} out of ${MAX_STARS} stars`}>
      {Array.from({ length: MAX_STARS }, (_, star) => (
        <Star key={star} className={cn("size-4", star < rating && "fill-current")} aria-hidden="true" />
      ))}
    </div>
    <blockquote className="font-serif text-base leading-relaxed text-muted-foreground">“{quote}”</blockquote>
  </article>
);

export default ReviewCard;
