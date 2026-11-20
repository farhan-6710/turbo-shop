"use client";

import { useState } from "react";
import Image from "next/image";
import { Menu, Phone } from "lucide-react";
import { useTheme } from "next-themes";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { Separator } from "@/components/ui/separator";
import { TransitionLink } from "@/lib/TransitionLink";
import { brand, telHref } from "@/constants/brand";
import { NAV_LINKS } from "@/constants/navigation";
import { ModeToggle } from "./ModeToggle";
import CartButton from "./CartButton";
import CurrencySelect from "./CurrencySelect";
import AccountMenu from "./AccountMenu";

/** Slide-in navigation below `xl`, with cart, currency, theme and phone. */
const MobileMenu = () => {
  const [open, setOpen] = useState(false);
  const { theme } = useTheme();
  const close = () => setOpen(false);

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger asChild>
        <button className="xl:hidden text-black dark:text-white hover:text-primary dark:hover:text-primaryhover transition" aria-label="Open menu">
          <Menu className="h-8 w-8" />
        </button>
      </SheetTrigger>

      <SheetContent side="left" className="flex w-[85%] max-w-sm flex-col gap-0 p-0">
        <SheetHeader className="gap-4 border-b p-6 text-left">
          <SheetTitle className="sr-only">{brand.name} menu</SheetTitle>
          <Image src={theme === "dark" ? brand.logo.dark : brand.logo.light} alt={`${brand.name} logo`} width={200} height={50} />
          <SheetDescription className="font-serif text-sm text-muted-foreground">{brand.description}</SheetDescription>
        </SheetHeader>

        <nav className="flex flex-col gap-1 p-4 font-sans text-lg font-medium">
          {NAV_LINKS.map((link) => (
            <span key={link.href} onClick={close}>
              <TransitionLink href={link.href} className="block rounded-lg px-3 py-2.5 hover:bg-accent">
                {link.label}
              </TransitionLink>
            </span>
          ))}
        </nav>

        <div className="mt-auto space-y-4 border-t p-6">
          <div className="flex items-center justify-between font-sans font-medium">
            <span onClick={close}>
              <TransitionLink href="/my-cart" className="flex items-center gap-2">
                <CartButton />
                <span className="text-lg">My Cart</span>
              </TransitionLink>
            </span>
            <div className="flex items-center gap-2">
              <ModeToggle />
              <AccountMenu />
            </div>
          </div>
          <CurrencySelect className="w-full" />
          <Separator />
          <a href={telHref} className="flex items-center gap-2 font-sans font-medium hover:text-primary">
            <Phone className="size-4 text-primary" aria-hidden="true" />
            {brand.contact.phone}
          </a>
        </div>
      </SheetContent>
    </Sheet>
  );
};

export default MobileMenu;
