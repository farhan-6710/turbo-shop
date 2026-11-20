import Image from "next/image";
import { CheckCircle2 } from "lucide-react";
import HeroBackdrop from "@/components/hero/HeroBackdrop";
import { brand } from "@/constants/brand";
import { IMAGES } from "@/constants/images";
import { TransitionLink } from "@/lib/TransitionLink";

const BENEFITS = [
  "Your cart is saved to your account, on every device",
  "Enquiries you send are linked to you",
  "Same prices and products, no account needed to browse",
] as const;

/** Left half of the auth page (large screens): logo, pitch and the hero's turbo visual. */
const AuthBrandPanel = () => (
  <aside className="relative hidden flex-col justify-between gap-10 overflow-hidden border-r bg-whiteTwo p-10 dark:bg-blackTwo lg:flex xl:p-14">
    <div
      className="absolute inset-0 bg-no-repeat opacity-20 dark:opacity-60"
      style={{ backgroundImage: `url(${IMAGES.patterns.tyrePrint})`, backgroundPosition: "right -260px bottom -120px" }}
      aria-hidden="true"
    />

    <TransitionLink href="/" className="relative w-fit">
      <Image src={brand.logo.dark} alt={`${brand.name} logo`} width={220} height={58} className="hidden dark:block" />
      <Image src={brand.logo.light} alt={`${brand.name} logo`} width={220} height={58} className="dark:hidden" />
    </TransitionLink>

    <div className="relative grid items-center gap-8 xl:grid-cols-[1.1fr_1fr]">
      <div className="space-y-5">
        <p className="inline-flex items-center gap-2 font-sans text-sm font-semibold uppercase tracking-[0.2em] text-primary dark:text-neutral-400">
          <span className="h-px w-8 bg-primary dark:bg-neutral-600" aria-hidden="true" />
          {brand.name} account
        </p>
        <h2 className="text-4xl font-extrabold leading-tight xl:text-5xl">
          Your <span className="text-glow">turbo</span> parts, saved for later
        </h2>
        <ul className="space-y-3">
          {BENEFITS.map((benefit) => (
            <li key={benefit} className="flex items-start gap-3 font-sans text-muted-foreground">
              <CheckCircle2 className="mt-0.5 size-5 shrink-0 text-primary" aria-hidden="true" />
              {benefit}
            </li>
          ))}
        </ul>
      </div>

      <div className="relative mx-auto aspect-square w-full max-w-xs" aria-hidden="true">
        <HeroBackdrop />
        <div className="absolute inset-0 grid place-items-center">
          <Image src={IMAGES.hero.turbo} alt="" width={418} height={387} className="w-[72%] rotate-45 drop-shadow-[0_30px_40px_rgba(0,0,0,0.5)]" />
        </div>
      </div>
    </div>

    <p className="relative font-sans text-sm text-muted-foreground">
      © {new Date().getFullYear()} {brand.domain}
    </p>
  </aside>
);

export default AuthBrandPanel;
