import { PackageSearch, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import EmptyState from "@/components/shared/EmptyState";
import { telHref } from "@/constants/brand";
import { TransitionLink } from "@/lib/TransitionLink";

interface EmptyCatalogueProps {
  makeName: string;
}

/** A make with no products listed yet: point to a quote instead of an empty grid. */
const EmptyCatalogue = ({ makeName }: EmptyCatalogueProps) => (
  <EmptyState
    icon={PackageSearch}
    title={`No ${makeName} turbos listed yet`}
    description="We still rebuild and source them. Send us your part number and we'll quote it."
    action={
      <>
        <Button asChild className="font-sans">
          <TransitionLink href="/contact-us">Get a quote</TransitionLink>
        </Button>
        <Button asChild variant="outline" className="font-sans">
          <a href={telHref}>
            <Phone className="size-4" aria-hidden="true" />
            Call us
          </a>
        </Button>
      </>
    }
  />
);

export default EmptyCatalogue;
