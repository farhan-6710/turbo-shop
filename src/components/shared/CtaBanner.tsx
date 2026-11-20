import Image from "next/image";
import { MessageSquareText, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import HeroBackdrop from "@/components/hero/HeroBackdrop";
import { brand, telHref } from "@/constants/brand";
import { IMAGES } from "@/constants/images";
import { TransitionLink } from "@/lib/TransitionLink";

interface CtaBannerProps {
  eyebrow: string;
  /** First line of the heading. */
  title: string;
  /** Second line, in the glowing accent. */
  highlight: string;
  description: string;
}

/** Call-to-action panel in the hero's visual language: copy with call and quote buttons, wheel + gauge + tilted turbo. */
const CtaBanner = ({ eyebrow, title, highlight, description }: CtaBannerProps) => (
  <section className="bg-whiteTwo py-16 dark:bg-blackTwo sm:py-20">
    <div className="container mx-auto px-4">
      <div className="relative grid items-center gap-8 overflow-hidden rounded-3xl border bg-card px-6 py-10 sm:px-12 md:grid-cols-[1.4fr_1fr]">
        <div
          className="absolute inset-0 bg-no-repeat opacity-20 dark:opacity-60"
          style={{ backgroundImage: `url(${IMAGES.patterns.tyrePrint})`, backgroundPosition: "right -200px bottom -80px" }}
          aria-hidden="true"
        />

        <div className="relative space-y-5">
          <p className="font-sans text-sm font-semibold uppercase tracking-[0.2em] text-primary dark:text-neutral-400">{eyebrow}</p>
          <h2 className="text-4xl font-extrabold leading-tight sm:text-5xl">
            <span className="block">{title}</span>
            <span className="text-glow block">{highlight}</span>
          </h2>
          <p className="max-w-xl text-muted-foreground">{description}</p>
          <div className="flex flex-wrap gap-3">
            <Button asChild size="lg" className="h-12 gap-2 font-sans text-base">
              <a href={telHref}>
                <Phone aria-hidden="true" />
                Call {brand.contact.phone}
              </a>
            </Button>
            <Button asChild size="lg" variant="outline" className="h-12 gap-2 font-sans text-base">
              <TransitionLink href="/contact-us" className="hover:text-foreground dark:hover:text-foreground">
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

export default CtaBanner;
