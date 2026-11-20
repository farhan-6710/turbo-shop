"use client";

import Image from "next/image";
import { ArrowRight, Cog, Gauge, Wrench } from "lucide-react";
import { brand } from "@/constants/brand";
import { NAV_LINKS } from "@/constants/navigation";
import { useMakes } from "@/components/providers/CatalogProvider";
import { TransitionLink } from "@/lib/TransitionLink";
import SocialLinks from "./SocialLinks";
import FooterContactCard from "./FooterContactCard";
import FooterBottomBar from "./FooterBottomBar";
import FooterShowpiece from "./FooterShowpiece";

const SERVICE_ICONS = [Wrench, Cog, Gauge];
const HEADING = "font-sans text-sm font-semibold uppercase tracking-[0.2em] text-primary dark:text-neutral-400";
const LINK = "group inline-flex items-center gap-2 font-sans text-base text-muted-foreground transition hover:text-foreground";

const toTitle = (label: string) => label.charAt(0) + label.slice(1).toLowerCase();

const FooterLink = ({ href, label }: { href: string; label: string }) => (
  <TransitionLink href={href} className={LINK}>
    <ArrowRight className="size-3.5 -translate-x-1 opacity-0 transition group-hover:translate-x-0 group-hover:opacity-100" aria-hidden="true" />
    <span className="-ml-5 transition-all group-hover:ml-0">{label}</span>
  </TransitionLink>
);

/** Site footer: services strip, brand, navigation, makes, contact panel, the boost-gauge showpiece and the copyright bar. */
const Footer = () => {
  const makes = useMakes();

  return (
    <footer className="relative overflow-hidden border-t bg-whiteOne dark:bg-blackOne">
      <ul className="container mx-auto grid border-x px-0 sm:grid-cols-3">
        {brand.services.map((service, index) => {
          const Icon = SERVICE_ICONS[index % SERVICE_ICONS.length];
          return (
            <li key={service} className="group flex items-center gap-4 border-b px-5 py-5 transition-colors hover:bg-whiteTwo dark:hover:bg-blackTwo sm:border-b-0 sm:[&:not(:last-child)]:border-r">
              <span className="grid size-11 shrink-0 place-items-center rounded-xl border bg-card text-primary transition duration-300 group-hover:-rotate-6 group-hover:border-primary group-hover:bg-primary group-hover:text-whiteOne">
                <Icon className="size-5 transition duration-500 group-hover:rotate-90" aria-hidden="true" />
              </span>
              <span>
                <span className="block font-sans text-xs text-muted-foreground">0{index + 1}</span>
                <span className="block text-lg font-bold leading-tight">{service}</span>
              </span>
            </li>
          );
        })}
      </ul>

      <div className="border-t">
        <div className="container mx-auto grid grid-cols-1 gap-12 px-4 py-14 [&>*]:min-w-0 sm:grid-cols-2 lg:grid-cols-[1.3fr_0.8fr_1fr_1.4fr] lg:py-16">
          <div className="space-y-5">
            <Image src={brand.logo.light} alt={`${brand.name} logo`} width={220} height={58} className="dark:hidden" />
            <Image src={brand.logo.dark} alt={`${brand.name} logo`} width={220} height={58} className="hidden dark:block" />
            <p className="max-w-xs text-muted-foreground">{brand.shortDescription}</p>
            <SocialLinks />
          </div>

          <nav aria-label="Footer" className="space-y-5">
            <h3 className={HEADING}>Explore</h3>
            <ul className="space-y-3">
              {[...NAV_LINKS, { href: "/my-cart", label: "MY CART" }].map((link) => (
                <li key={link.href}>
                  <FooterLink href={link.href} label={toTitle(link.label)} />
                </li>
              ))}
            </ul>
          </nav>

          <div className="space-y-5">
            <h3 className={HEADING}>Shop by make</h3>
            {makes.length > 0 ? (
              <ul className="grid grid-cols-2 gap-x-4 gap-y-3">
                {makes.map((make) => (
                  <li key={make.slug}>
                    <FooterLink href={make.path} label={make.name} />
                  </li>
                ))}
              </ul>
            ) : (
              <p className="font-sans text-sm text-muted-foreground">Makes are unavailable right now. Call us for any make.</p>
            )}
          </div>

          <FooterContactCard />
        </div>
      </div>

      <FooterShowpiece />

      <FooterBottomBar />
    </footer>
  );
};

export default Footer;
