import Image from "next/image";
import { brand } from "@/constants/brand";
import { IMAGES } from "@/constants/images";

/** Copyright and accepted payment methods. */
const FooterBottomBar = () => (
  <div className="relative border-t bg-whiteTwo dark:bg-blackTwo">
    <div className="container mx-auto flex flex-col items-center gap-4 px-4 py-5 font-sans text-sm text-muted-foreground lg:flex-row lg:justify-between">
      <p className="text-center lg:text-left">
        © {new Date().getFullYear()} <span className="font-semibold text-foreground">{brand.domain}</span>
        <span className="mx-2 text-border" aria-hidden="true">|</span>
        All rights reserved
      </p>

      <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-3">
        <p className="inline-flex items-center gap-3">
          We accept
          <span className="rounded-md bg-whiteOne px-2 py-1">
            <Image src={IMAGES.payments.cards} alt="Accepted payment methods: PayPal, Mastercard, Visa, Apple Pay, Google Pay and more" width={846} height={295} className="h-9 w-auto" />
          </span>
        </p>
      </div>
    </div>
  </div>
);

export default FooterBottomBar;
