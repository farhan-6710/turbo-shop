import Image from "next/image";
import { CheckCircle2 } from "lucide-react";
import HeroBackdrop from "@/components/hero/HeroBackdrop";
import StatGauge from "@/components/contact-us/StatGauge";
import { brand } from "@/constants/brand";
import { IMAGES } from "@/constants/images";

const STATS = [
  { label: "Quality assurance", percentage: 96 },
  { label: "Customer satisfaction", percentage: 90 },
] as const;

/** About page body: story, services and gauges beside the hero's turbo visual. */
const AboutSection = () => (
  <section className="bg-whiteTwo py-16 dark:bg-blackTwo sm:py-24">
    <div className="container mx-auto grid items-center gap-10 px-4 lg:grid-cols-2">
      <div className="space-y-6">
        <p className="inline-flex items-center gap-2 font-sans text-sm font-semibold uppercase tracking-[0.2em] text-primary dark:text-neutral-400">
          <span className="h-px w-8 bg-primary dark:bg-neutral-600" aria-hidden="true" />
          About us
        </p>
        <h2 className="text-4xl font-extrabold leading-tight sm:text-5xl">
          About <span className="text-glow">{brand.name}</span>
        </h2>
        <p className="text-lg leading-relaxed text-muted-foreground">
          At {brand.name}, we specialize in providing high-performance turbochargers, cartridges, and components for all vehicle makes and models. With our expert team and commitment to quality, we deliver solutions that enhance your vehicle&apos;s efficiency and power.
        </p>
        <ul className="flex flex-wrap gap-2">
          {brand.services.map((service) => (
            <li key={service} className="inline-flex items-center gap-2 rounded-full border bg-card px-4 py-2 font-sans text-sm font-medium">
              <CheckCircle2 className="size-4 text-primary" aria-hidden="true" />
              {service}
            </li>
          ))}
        </ul>
        <div className="grid gap-6 rounded-2xl border bg-card p-6 sm:grid-cols-2">
          {STATS.map((stat) => (
            <StatGauge key={stat.label} {...stat} />
          ))}
        </div>
      </div>

      <div className="relative overflow-hidden rounded-3xl border bg-card p-8">
        <div
          className="absolute inset-0 bg-no-repeat opacity-20 dark:opacity-60"
          style={{ backgroundImage: `url(${IMAGES.patterns.tyrePrint})`, backgroundPosition: "right -200px center" }}
          aria-hidden="true"
        />
        <div className="relative mx-auto aspect-square w-full max-w-md" aria-hidden="true">
          <HeroBackdrop />
          <div className="absolute inset-0 grid place-items-center">
            <Image src={IMAGES.hero.turbo} alt="" width={418} height={387} className="w-[72%] rotate-45 drop-shadow-[0_30px_40px_rgba(0,0,0,0.6)]" />
          </div>
        </div>
      </div>
    </div>
  </section>
);

export default AboutSection;
