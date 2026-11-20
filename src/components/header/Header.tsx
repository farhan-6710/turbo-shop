"use client"; // Ensure this runs in a client component

import React, { useState, useEffect } from "react";
import { ModeToggle } from "./ModeToggle";
import Image from "next/image";
import MobileMenu from "./MobileMenu"; // Import the MobileMenu component
import { useTheme } from "next-themes";
import { TransitionLink } from "@/lib/TransitionLink";
import Link from "next/link";
import CurrencySelect from "./CurrencySelect";
import { NAV_LINKS } from "@/constants/navigation";
import CartButton from "./CartButton";
import { brand, telHref } from "@/constants/brand";

const Header: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mounted, setMounted] = useState(false); // To track if the component has mounted
  const { theme } = useTheme(); // Get the current theme

 
  useEffect(() => {
    // Once mounted, set mounted state to true
    setMounted(true);

    const handleScroll = () => {
      setIsScrolled(window.scrollY > 0);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Prevent rendering of theme-dependent content on the server-side
  if (!mounted) {
    return null;
  }

  return (
    <>
      {/* Header */}
      <header
        className={`sticky top-0 z-20 bg-whiteTwo/40 border-b border-gray-200 dark:border-stone-800 backdrop-blur-xl text-black dark:text-white transition-all duration-300 ${
          isScrolled
            ? "py-4 lg:py-3 dark:bg-blackTwo/60"
            : "py-4 lg:py-6 dark:bg-transparent"
        }`}
      >
        <div className="container mx-auto flex items-center justify-between px-4">
          {/* Logo */}
          <Link href="/">
            <div className="text-xl font-bold">
              {/* Conditionally render based on the current theme */}
              {theme === "dark" ? (
                <Image
                  src={brand.logo.dark}
                  alt={`${brand.name} logo`}
                  width={240}
                  height={50}
                  className="w-full max-w-2xl"
                />
              ) : (
                <Image
                  src={brand.logo.light}
                  alt={`${brand.name} logo`}
                  width={240}
                  height={50}
                  className="w-full max-w-2xl"
                />
              )}
            </div>
          </Link>

          {/* Desktop Navigation - Hidden on small screens */}
          <nav className="hidden xl:flex space-x-8 font-medium xl:text-lg 2xl:text-xl">
            {NAV_LINKS.map((link) => (
              <TransitionLink key={link.href} href={link.href}>
                {link.label}
              </TransitionLink>
            ))}
          </nav>

          {/* Right Side (Cart, Currency, Theme, Phone) - Hidden on small screens */}
          <div className="hidden xl:flex items-center space-x-4">
            <TransitionLink href="/my-cart">
              <CartButton />
            </TransitionLink>
            <CurrencySelect />
            <ModeToggle />
            <Link href={telHref}>
              <span className="pl-4 text-gray-900 dark:text-whiteOne font-medium">
                {brand.contact.phone}
              </span>
            </Link>
          </div>

          <MobileMenu />
        </div>
      </header>

    </>
  );
};

export default Header;
