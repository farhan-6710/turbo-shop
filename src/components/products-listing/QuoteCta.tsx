import Image from "next/image";
import { MessageSquareText, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import HeroBackdrop from "@/components/hero/HeroBackdrop";
import { brand, telHref } from "@/constants/brand";
import { IMAGES } from "@/constants/images";
import { TransitionLink } from "@/lib/TransitionLink";

interface QuoteCtaProps {
  makeName: string;
}

/** Closing call to action in the hero's visual language: gauge, wheel and tilted turbo. */
const QuoteCta = ({ makeName }: QuoteCtaProps) => (
  <section className="bg-whiteTwo pb-20 dark:bg-blackTwo">
    <div className="container mx-auto px-4">
      <div className="relative grid items-center gap-8 overflow-hidden rounded-3xl bg-blackOne px-6 py-10 text-whiteOne ring-1 ring-stone-800 sm:px-12 md:grid-cols-[1.4fr_1fr]">
        <div
          className="absolute inset-0 bg-no-repeat opacity-60"
          style={{ backgroundImage: `url(${IMAGES.patterns.tyrePrint})`, backgroundPosition: "right -200px bottom -80px" }}
          aria-hidden="true"
        />

        <div className="relative space-y-5">
          <p className="font-sans text-sm font-semibold uppercase tracking-[0.2em] text-primary">Can&apos;t find your turbo?</p>
          <h2 className="text-4xl font-extrabold leading-tight sm:text-5xl">
            Send us your part number. <span className="text-glow">We&apos;ll quote it.</span>
          </h2>
          <p className="max-w-xl text-stone-300">
            Not every {makeName} turbo is listed here. Call or send us the OEM part number or engine code and we&apos;ll quote a rebuild or replacement.
          </p>
          <div className="flex flex-wrap gap-3">
            <Button asChild size="lg" className="h-12 gap-2 font-sans text-base">
              <a href={telHref}>
                <Phone aria-hidden="true" />
                Call {brand.contact.phone}
              </a>
            </Button>
            <Button asChild size="lg" variant="outline" className="h-12 gap-2 border-stone-700 bg-transparent font-sans text-base text-whiteOne hover:bg-stone-800 hover:text-whiteOne">
              <TransitionLink href="/contact-us">
                <MessageSquareText aria-hidden="true" />
                Get a quote
              </TransitionLink>
            </Button>
          </div>
        </div>

        <div className="relative mx-auto aspect-square w-full max-w-xs" aria-hidden="true">
          <HeroBackdrop />
          <div className="absolute inset-0 grid place-items-center">
            <Image src={IMAGES.hero.turbo} alt="" width={418} height={387} className="w-[70%] rotate-45 drop-shadow-[0_30px_40px_rgba(0,0,0,0.6)]" />
          </div>
        </div>
      </div>
    </div>
  </section>
);

export default QuoteCta;
