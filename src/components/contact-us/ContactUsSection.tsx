"use client";

import { Mail, MessageSquareText, Phone } from "lucide-react";
import { brand, mailtoHref, telHref } from "@/constants/brand";
import { IMAGES } from "@/constants/images";
import FormComponent from "./FormComponent";
import StatGauge from "./StatGauge";

const STATS = [
  { label: "Quality assurance", percentage: 96 },
  { label: "Customer satisfaction", percentage: 90 },
] as const;

const CONTACTS = [
  { icon: Phone, label: "Call us", value: brand.contact.phone, href: telHref },
  { icon: Mail, label: "Email us", value: brand.contact.email, href: mailtoHref },
] as const;

/** Dark pitch panel (contacts and gauges) beside the enquiry form. */
const ContactUsSection = () => (
  <section className="border-t bg-whiteTwo py-16 dark:bg-blackTwo sm:py-20">
    <div className="container mx-auto grid gap-6 px-4 lg:grid-cols-[0.9fr_1.3fr]">
      <aside className="relative flex flex-col gap-8 overflow-hidden rounded-2xl bg-blackOne p-8 text-whiteOne ring-1 ring-stone-800 sm:p-10">
        <div
          className="absolute inset-0 bg-no-repeat opacity-50"
          style={{ backgroundImage: `url(${IMAGES.patterns.tyrePrint})`, backgroundPosition: "left -240px bottom -120px" }}
          aria-hidden="true"
        />
        <div className="absolute -right-20 -top-20 size-64 rounded-full bg-primary/25 blur-3xl" aria-hidden="true" />

        <div className="relative space-y-4">
          <p className="font-sans text-sm font-semibold uppercase tracking-[0.2em] text-primary">Why {brand.name}</p>
          <h2 className="text-4xl font-extrabold leading-tight">
            We make turbo repair <span className="text-glow">more convenient</span>
          </h2>
          <p className="text-stone-300">{brand.about}</p>
        </div>

        <ul className="relative grid gap-3">
          {CONTACTS.map(({ icon: Icon, label, value, href }) => (
            <li key={label}>
              <a href={href} className="group flex items-center gap-4 rounded-xl border border-stone-800 bg-blackTwo/80 p-4 transition hover:border-stone-600">
                <span className="grid size-11 shrink-0 place-items-center rounded-lg bg-primary/15 text-primary ring-1 ring-primary/30">
                  <Icon className="size-5" aria-hidden="true" />
                </span>
                <span className="min-w-0">
                  <span className="block font-sans text-xs uppercase tracking-wider text-stone-400">{label}</span>
                  <span className="block truncate font-sans text-lg font-semibold">{value}</span>
                </span>
              </a>
            </li>
          ))}
        </ul>

        <div className="relative mt-auto grid gap-6 border-t border-stone-800 pt-6 sm:grid-cols-2">
          {STATS.map((stat) => (
            <StatGauge key={stat.label} {...stat} />
          ))}
        </div>
      </aside>

      <div id="enquiry" className="rounded-2xl border bg-card p-6 sm:p-10">
        <div className="mb-8 space-y-3">
          <p className="inline-flex items-center gap-2 font-sans text-sm font-semibold uppercase tracking-[0.2em] text-primary">
            <MessageSquareText className="size-4" aria-hidden="true" />
            Get a quote
          </p>
          <h2 className="text-4xl font-extrabold leading-tight">Contact us for turbo solutions</h2>
          <p className="text-muted-foreground">
            Need help with a product, an order or a spec? Send the details and our team will get back to you.
          </p>
        </div>
        <FormComponent />
      </div>
    </div>
  </section>
);

export default ContactUsSection;
