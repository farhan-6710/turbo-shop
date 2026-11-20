import { Droplets, Factory, Gauge, LucideIcon, Stethoscope } from "lucide-react";
import { CARTRIDGE_FACTS, CartridgeFactIcon } from "@/data/cartridgeFacts";
import { IMAGES } from "@/constants/images";

const ICONS: Record<CartridgeFactIcon, LucideIcon> = {
  factory: Factory,
  gauge: Gauge,
  droplets: Droplets,
  stethoscope: Stethoscope,
};

/** Dark band with the four cartridge facts, numbered like a spec sheet. */
const CartridgeFacts = () => (
  <section className="relative overflow-hidden bg-blackOne py-16 text-whiteOne sm:py-20">
    <div
      className="absolute inset-0 bg-no-repeat opacity-70"
      style={{ backgroundImage: `url(${IMAGES.patterns.tyrePrint})`, backgroundPosition: "left -260px center" }}
      aria-hidden="true"
    />
    <div className="absolute -right-24 top-1/2 size-96 -translate-y-1/2 rounded-full bg-primary/20 blur-3xl" aria-hidden="true" />

    <div className="container relative mx-auto grid gap-10 px-4 lg:grid-cols-[0.8fr_2fr] lg:items-center">
      <div className="space-y-3">
        <p className="font-sans text-sm font-semibold uppercase tracking-[0.2em] text-primary">The cartridge</p>
        <h2 className="text-4xl font-extrabold leading-tight">Every cartridge, done right</h2>
        <p className="text-stone-400">What you get with each replacement cartridge on this page.</p>
      </div>

      <ol className="grid gap-px overflow-hidden rounded-2xl border border-stone-800 bg-stone-800 sm:grid-cols-2">
        {CARTRIDGE_FACTS.map((fact, index) => {
          const Icon = ICONS[fact.icon];
          return (
            <li key={fact.title} className="group relative bg-blackTwo p-6 transition hover:bg-[#1d1d1d]">
              <span className="absolute right-5 top-4 font-display text-4xl font-extrabold text-stone-800 transition group-hover:text-primary/40" aria-hidden="true">
                {String(index + 1).padStart(2, "0")}
              </span>
              <span className="mb-4 grid size-11 place-items-center rounded-xl bg-primary/15 text-primary ring-1 ring-primary/30">
                <Icon className="size-5" aria-hidden="true" />
              </span>
              <h3 className="text-xl font-bold">{fact.title}</h3>
              <p className="mt-1 text-sm leading-relaxed text-stone-400">{fact.text}</p>
            </li>
          );
        })}
      </ol>
    </div>
  </section>
);

export default CartridgeFacts;
