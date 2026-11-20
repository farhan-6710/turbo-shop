"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { ArrowUpRight, Mail, MessageSquareText, Phone } from "lucide-react";
import { useTheme } from "next-themes";
import { Button } from "@/components/ui/button";
import { brand, mailtoHref, telHref } from "@/constants/brand";
import { NAV_LINKS } from "@/constants/navigation";
import { VEHICLE_MAKES } from "@/data/vehicleMakes";
import { TransitionLink } from "@/lib/TransitionLink";
import SocialLinks from "./SocialLinks";

const FOOTER_MAKES = 6;
const HEADING = "font-sans text-sm font-semibold uppercase tracking-[0.2em] text-primary";
const LINK = "font-sans text-base text-muted-foreground transition hover:text-foreground dark:hover:text-whiteOne";

const toTitle = (label: string) => label.charAt(0) + label.slice(1).toLowerCase();

/** Site footer: brand and socials, navigation, makes, contact, and the copyright bar. */
const Footer = () => {
  const [mounted, setMounted] = useState(false);
  const { resolvedTheme } = useTheme();

  useEffect(() => setMounted(true), []);
  if (!mounted) return null;

  return (
    <footer className="relative border-t bg-whiteOne dark:bg-blackOne">
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-primary/70 to-transparent" aria-hidden="true" />

      <div className="container mx-auto grid gap-12 px-4 py-14 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1.3fr] lg:py-20">
        <div className="space-y-5">
          <Image src={resolvedTheme === "dark" ? brand.logo.dark : brand.logo.light} alt={`${brand.name} logo`} width={220} height={58} />
          <p className="max-w-xs text-muted-foreground">{brand.shortDescription}</p>
          <SocialLinks />
        </div>

        <nav aria-label="Footer" className="space-y-5">
          <h3 className={HEADING}>Explore</h3>
          <ul className="space-y-3">
            {[...NAV_LINKS, { href: "/my-cart", label: "MY CART" }].map((link) => (
              <li key={link.href}>
                <TransitionLink href={link.href} className={LINK}>
                  {toTitle(link.label)}
                </TransitionLink>
              </li>
            ))}
          </ul>
        </nav>

        <div className="space-y-5">
          <h3 className={HEADING}>Shop by make</h3>
          <ul className="grid grid-cols-2 gap-x-4 gap-y-3 lg:grid-cols-1">
            {VEHICLE_MAKES.slice(0, FOOTER_MAKES).map((make) => (
              <li key={make.slug}>
                <TransitionLink href={make.path} className={LINK}>
                  {make.name}
                </TransitionLink>
              </li>
            ))}
          </ul>
        </div>

        <div className="space-y-5">
          <h3 className={HEADING}>Get in touch</h3>
          <ul className="space-y-3 font-sans">
            <li>
              <a href={telHref} className="group inline-flex items-center gap-3 text-lg font-semibold">
                <Phone className="size-4 text-primary" aria-hidden="true" />
                {brand.contact.phone}
              </a>
            </li>
            <li>
              <a href={mailtoHref} className="group inline-flex items-center gap-3 break-all text-muted-foreground hover:text-foreground">
                <Mail className="size-4 shrink-0 text-primary" aria-hidden="true" />
                {brand.contact.email}
              </a>
            </li>
          </ul>
          <Button asChild className="h-11 gap-2 font-sans">
            <TransitionLink href="/contact-us" className="text-primary-foreground hover:text-primary-foreground dark:hover:text-primary-foreground">
              <MessageSquareText aria-hidden="true" />
              Get a quote
              <ArrowUpRight aria-hidden="true" />
            </TransitionLink>
          </Button>
        </div>
      </div>

      <div className="border-t bg-whiteTwo dark:bg-blackTwo">
        <div className="container mx-auto flex flex-col items-center justify-between gap-2 px-4 py-5 font-sans text-sm text-muted-foreground sm:flex-row">
          <p>
            © {new Date().getFullYear()} <span className="font-semibold text-foreground">{brand.domain}</span>. All rights reserved.
          </p>
          <p>Prices in USD and CAD</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
