"use client";

import { useId, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  ChevronDown,
  HelpCircle,
  Star,
} from "lucide-react";
import { Container } from "@/components/container";
import { SectionHeader } from "@/components/section-header";
import { faqItems } from "@/config/content";
import { cn } from "@/lib/utils";

/** Accessible FAQ accordion with a supporting social-proof card. */
export function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const baseId = useId();

  return (
    <section id="faq" className="relative overflow-hidden py-20 sm:py-28">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-20 right-0 size-[26rem] rounded-full bg-violet-600/[0.08] blur-[130px]"
      />
      <Container className="relative">
        <SectionHeader
          eyebrow="FAQ"
          title={
            <>
              Questions, <span className="text-gradient">answered.</span>
            </>
          }
          description="Everything you need to know about editing images with FixShrink."
        />

        <div className="mt-12 grid gap-5 lg:grid-cols-[0.82fr_1.18fr]">
          {/* Social proof + help */}
          <div className="flex flex-col gap-5">
            <div className="relative overflow-hidden rounded-3xl border border-white/[0.08] bg-[linear-gradient(155deg,rgba(255,255,255,0.055),rgba(255,255,255,0.015))] p-6 sm:p-7">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-20 -right-16 size-44 rounded-full bg-violet-500/15 blur-[50px]"
              />
              <p className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-1 text-[9px] font-semibold tracking-[0.16em] text-violet-200 uppercase">
                What users say
              </p>
              <h3 className="mt-4 text-2xl font-semibold tracking-tight text-white">
                Loved by creators
                <br />
                worldwide
              </h3>

              <blockquote className="relative mt-5 rounded-2xl border border-white/[0.07] bg-white/[0.03] p-4">
                <span
                  aria-hidden="true"
                  className="absolute -top-3 right-4 font-serif text-4xl text-violet-300/40"
                >
                  &ldquo;
                </span>
                <p className="text-sm leading-relaxed text-white/75">
                  FixShrink is amazing! Super fast and very easy to use. My
                  images are now much smaller without losing quality.
                </p>
              </blockquote>

              <div className="mt-5 flex items-center gap-3">
                <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-[linear-gradient(140deg,#C084FC,#7C5CFF_55%,#3B82F6)] text-sm font-bold text-white ring-1 ring-white/25">
                  AR
                </span>
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-semibold text-white">Al Raza</p>
                  <p className="text-[11px] text-faint">Freelance designer</p>
                </div>
                <span className="flex items-center gap-0.5 text-amber-300">
                  <span className="sr-only">Rated 5 out of 5</span>
                  {Array.from({ length: 5 }).map((_, index) => (
                    <Star
                      key={index}
                      className="size-3.5"
                      fill="currentColor"
                      aria-hidden="true"
                    />
                  ))}
                </span>
              </div>
            </div>

            <div className="relative overflow-hidden rounded-3xl border border-white/[0.08] bg-[linear-gradient(135deg,rgba(124,92,255,0.18),rgba(59,130,246,0.08))] p-6">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <p className="text-[10px] font-semibold tracking-[0.16em] text-white/45 uppercase">
                    Still curious?
                  </p>
                  <h3 className="mt-2 text-lg font-semibold text-white">
                    Talk to us directly
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-white/55">
                    Feedback, requests or a question we missed — we are happy
                    to help.
                  </p>
                  <Link
                    href="/contact"
                    className="group mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-violet-200 transition-colors hover:text-white"
                  >
                    Contact support
                    <ArrowRight
                      className="size-3.5 transition-transform duration-200 group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </Link>
                </div>
                <span className="relative flex size-20 shrink-0 rotate-6 items-center justify-center rounded-[1.4rem] bg-[linear-gradient(140deg,#C084FC,#7C5CFF_55%,#4F8CFF)] text-white shadow-[0_20px_50px_-18px_rgba(124,92,255,0.9)] ring-1 ring-white/30">
                  <HelpCircle className="size-9" aria-hidden="true" />
                  <span className="absolute -top-2 -right-2 flex size-6 items-center justify-center rounded-full bg-[#0b0718] text-violet-300 ring-1 ring-white/15">
                    <span className="text-xs font-bold">?</span>
                  </span>
                </span>
              </div>
            </div>
          </div>

          {/* Accordion */}
          <div className="rounded-3xl border border-white/[0.08] bg-[linear-gradient(155deg,rgba(255,255,255,0.045),rgba(255,255,255,0.012))] p-4 backdrop-blur sm:p-6">
            <div className="mb-4 flex items-center justify-between gap-3 px-1">
              <div>
                <p className="text-[10px] font-semibold tracking-[0.16em] text-violet-200 uppercase">
                  Frequently asked questions
                </p>
                <h3 className="mt-1.5 text-lg font-semibold text-white sm:text-xl">
                  Got questions? We&apos;ve got answers.
                </h3>
              </div>
              <span className="hidden rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-1 text-[10px] font-medium text-white/45 sm:inline">
                {faqItems.length} answers
              </span>
            </div>

            <div className="space-y-2">
              {faqItems.map((item, index) => {
                const isOpen = openIndex === index;
                const buttonId = `${baseId}-question-${index}`;
                const panelId = `${baseId}-answer-${index}`;

                return (
                  <div
                    key={item.question}
                    className={cn(
                      "overflow-hidden rounded-2xl border transition-all duration-200",
                      isOpen
                        ? "border-violet-400/25 bg-white/[0.05]"
                        : "border-white/[0.07] bg-white/[0.02] hover:border-white/15"
                    )}
                  >
                    <h3>
                      <button
                        type="button"
                        id={buttonId}
                        aria-expanded={isOpen}
                        aria-controls={panelId}
                        onClick={() => setOpenIndex(isOpen ? null : index)}
                        className="flex w-full items-center justify-between gap-4 px-4 py-3.5 text-left transition-colors hover:bg-white/[0.02]"
                      >
                        <span className="text-sm font-semibold text-white/90">
                          {item.question}
                        </span>
                        <span
                          className={cn(
                            "flex size-7 shrink-0 items-center justify-center rounded-full transition-all duration-200",
                            isOpen
                              ? "bg-gradient-to-br from-accent to-violet text-white shadow-[0_8px_20px_-8px_rgba(124,92,255,0.9)]"
                              : "border border-white/10 bg-white/[0.04] text-white/50"
                          )}
                        >
                          <ChevronDown
                            className={cn(
                              "size-3.5 transition-transform duration-200",
                              isOpen && "rotate-180"
                            )}
                            aria-hidden="true"
                          />
                        </span>
                      </button>
                    </h3>
                    <div
                      id={panelId}
                      role="region"
                      aria-labelledby={buttonId}
                      className={cn(
                        "grid transition-all duration-200 ease-in-out",
                        isOpen
                          ? "grid-rows-[1fr] opacity-100"
                          : "grid-rows-[0fr] opacity-0"
                      )}
                    >
                      <div className="overflow-hidden">
                        <p className="px-4 pb-4 text-[13px] leading-relaxed text-muted">
                          {item.answer}
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="mt-4 flex items-center justify-between gap-3 rounded-2xl border border-white/[0.07] bg-white/[0.02] px-4 py-3">
              <p className="text-[11px] text-faint">
                Everything is free, private and browser-based.
              </p>
              <Link
                href="/about"
                className="inline-flex items-center gap-1 text-[11px] font-semibold text-violet-200 transition-colors hover:text-white"
              >
                About FixShrink
                <ArrowRight className="size-3" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
