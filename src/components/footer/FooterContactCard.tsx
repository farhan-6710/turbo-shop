import { ArrowUpRight, Mail, Phone, type LucideIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { brand, mailtoHref, telHref } from "@/constants/brand";
import { TransitionLink } from "@/lib/TransitionLink";

interface ContactTileProps {
  href: string;
  icon: LucideIcon;
  label: string;
  value: string;
}

const ContactTile = ({ href, icon: Icon, label, value }: ContactTileProps) => (
  <a href={href} className="group flex min-w-0 items-center gap-3 rounded-xl border bg-whiteTwo p-3 transition hover:border-foreground/20 dark:bg-blackTwo">
    <span className="grid size-10 shrink-0 place-items-center rounded-lg border bg-card text-primary">
      <Icon className="size-4" aria-hidden="true" />
    </span>
    <span className="min-w-0">
      <span className="block font-sans text-xs uppercase tracking-wide text-muted-foreground">{label}</span>
      <span className="block break-all font-sans font-semibold">{value}</span>
    </span>
  </a>
);

/** Footer contact panel: call, email, and the quote form. */
const FooterContactCard = () => (
  <div className="space-y-4 rounded-2xl border bg-card p-5">
    <div>
      <h3 className="text-2xl font-bold">Talk to a specialist</h3>
      <p className="mt-1 font-sans text-sm text-muted-foreground">Send a part number or describe the problem. We&apos;ll quote it.</p>
    </div>
    <ContactTile href={telHref} icon={Phone} label="Call" value={brand.contact.phone} />
    <ContactTile href={mailtoHref} icon={Mail} label="Email" value={brand.contact.email} />
    <Button asChild className="h-11 w-full gap-2 font-sans">
      <TransitionLink href="/contact-us" className="text-primary-foreground hover:text-primary-foreground">
        Get a quote
        <ArrowUpRight aria-hidden="true" />
      </TransitionLink>
    </Button>
  </div>
);

export default FooterContactCard;
