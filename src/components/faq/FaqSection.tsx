"use client";

import { HelpCircle, MessageSquareText, Phone } from "lucide-react";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { FAQS } from "@/data/faqs";
import { brand, telHref } from "@/constants/brand";
import { IMAGES } from "@/constants/images";
import { TransitionLink } from "@/lib/TransitionLink";

const pad = (value: number) => String(value).padStart(2, "0");

/** Numbered accordion of common questions beside a sticky "still have a question?" panel. */
const FaqSection = () => (
  <section className="border-t bg-whiteOne py-16 dark:bg-blackOne sm:py-24">
    <div className="container mx-auto grid gap-10 px-4 lg:grid-cols-[0.85fr_1.4fr] lg:gap-16">
      <div className="space-y-6 lg:sticky lg:top-32 lg:self-start">
        <p className="inline-flex items-center gap-2 font-sans text-sm font-semibold uppercase tracking-[0.2em] text-primary dark:text-neutral-400">
          <span className="h-px w-8 bg-primary dark:bg-neutral-600" aria-hidden="true" />
          FAQ
        </p>
        <h2 className="text-4xl font-extrabold leading-tight sm:text-5xl">
          Questions, <span className="text-glow">answered</span>
        </h2>
        <p className="text-muted-foreground">How ordering, parts, rebuilds and accounts work at {brand.name}.</p>

        <div className="relative overflow-hidden rounded-2xl border bg-card p-6">
          <div
            className="absolute inset-0 bg-no-repeat opacity-20 dark:opacity-50"
            style={{ backgroundImage: `url(${IMAGES.patterns.tyrePrint})`, backgroundPosition: "right -220px center" }}
            aria-hidden="true"
          />
          <div className="relative space-y-4">
            <span className="grid size-11 place-items-center rounded-xl bg-muted text-primary ring-1 ring-border">
              <HelpCircle className="size-5" aria-hidden="true" />
            </span>
            <h3 className="text-2xl font-bold">Still have a question?</h3>
            <p className="text-sm text-muted-foreground">Our team answers by phone or through the quote form.</p>
            <div className="flex flex-wrap gap-2">
              <Button asChild className="h-11 gap-2 font-sans">
                <a href={telHref}>
                  <Phone aria-hidden="true" />
                  Call us
                </a>
              </Button>
              <Button asChild variant="outline" className="h-11 gap-2 font-sans">
                <TransitionLink href="/contact-us" className="hover:text-foreground dark:hover:text-foreground">
                  <MessageSquareText aria-hidden="true" />
                  Ask online
                </TransitionLink>
              </Button>
            </div>
          </div>
        </div>
      </div>

      <Accordion type="single" collapsible defaultValue="faq-0" className="space-y-3">
        {FAQS.map((faq, index) => (
          <AccordionItem
            key={faq.question}
            value={`faq-${index}`}
            className="group overflow-hidden rounded-2xl border bg-card px-5 transition data-[state=open]:shadow-lg dark:bg-blackTwo dark:data-[state=open]:shadow-dark sm:px-6"
          >
            <AccordionTrigger className="gap-4 py-5 text-left hover:no-underline [&>svg]:size-5">
              <span className="flex items-start gap-4">
                <span className="font-display text-2xl font-extrabold leading-none text-muted-foreground/40 transition group-data-[state=open]:text-primary">
                  {pad(index + 1)}
                </span>
                <span className="font-display text-lg font-bold leading-snug sm:text-xl">{faq.question}</span>
              </span>
            </AccordionTrigger>
            <AccordionContent className="pb-5 pl-12 font-serif text-base leading-relaxed text-muted-foreground">
              {faq.answer}
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </div>
  </section>
);

export default FaqSection;
