"use client";

import { useState } from "react";
import { Reveal } from "@/components/ui/Reveal";
import { ButtonLink, SectionHeading, Glow, cn } from "@/components/ui/Primitives";
import { IconArrowRight, IconPlus } from "@/components/ui/Icons";
import { faqs } from "@/lib/faq";


export function Faq() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="faq" className="relative scroll-mt-28 py-24 md:py-32">
      <Glow className="top-1/4 -left-40 size-[30rem]" from="rgba(213,199,170,0.4)" />

      <div className="container-page relative">
        <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <div className="lg:sticky lg:top-32 lg:self-start">
            <SectionHeading
              align="left"
              eyebrow="Questions"
              title={
                <>
                  The things patients
                  <span className="text-gradient-gold"> ask most often.</span>
                </>
              }
              lead="Straight answers to the questions that come up in nearly every consultation. If yours is not here, ask it in the booking form and it will be answered before you arrive."
            />
            <Reveal delay={240}>
              <ButtonLink href="#booking" variant="secondary" className="mt-8">
                Ask your question
                <IconArrowRight className="size-4 transition-transform duration-500 group-hover:translate-x-1" />
              </ButtonLink>
            </Reveal>
          </div>

          <ul className="flex flex-col gap-2.5">
            {faqs.map((item, i) => {
              const isOpen = open === i;
              return (
                <Reveal key={item.q} delay={i * 55} as="li">
                  <div
                    className={cn(
                      "overflow-hidden rounded-[var(--radius-xl2)] border transition-all duration-600",
                      "[transition-timing-function:var(--ease-out-expo)]",
                      isOpen
                        ? "border-gold/35 bg-surface/80 shadow-[var(--shadow-soft)]"
                        : "border-line bg-surface/40 hover:border-gold/25",
                    )}
                  >
                    <h3>
                      <button
                        type="button"
                        onClick={() => setOpen(isOpen ? null : i)}
                        aria-expanded={isOpen}
                        aria-controls={`faq-panel-${i}`}
                        id={`faq-trigger-${i}`}
                        className="flex w-full items-start justify-between gap-5 px-6 py-5 text-left"
                      >
                        <span
                          className={cn(
                            "font-display text-[1.13rem] leading-snug tracking-[-0.005em] transition-colors duration-400 text-pretty",
                            isOpen ? "text-gold-deep dark:text-gold" : "text-ink",
                          )}
                        >
                          {item.q}
                        </span>
                        <span
                          className={cn(
                            "mt-0.5 grid size-7 shrink-0 place-items-center rounded-full border transition-all duration-500",
                            "[transition-timing-function:var(--ease-out-expo)]",
                            isOpen
                              ? "rotate-135 border-gold/50 bg-gold/12 text-gold"
                              : "border-line-strong text-ink-muted",
                          )}
                        >
                          <IconPlus className="size-3.5" strokeWidth={1.8} />
                        </span>
                      </button>
                    </h3>
                    <div
                      id={`faq-panel-${i}`}
                      role="region"
                      aria-labelledby={`faq-trigger-${i}`}
                      className={cn(
                        "grid transition-all duration-600 [transition-timing-function:var(--ease-out-expo)]",
                        isOpen
                          ? "grid-rows-[1fr] opacity-100"
                          : "grid-rows-[0fr] opacity-0",
                      )}
                    >
                      <div className="overflow-hidden">
                        <p className="px-6 pb-6 text-[0.93rem] leading-[1.78] text-ink-soft text-pretty">
                          {item.a}
                        </p>
                      </div>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
