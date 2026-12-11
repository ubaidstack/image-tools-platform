import type { ReactNode } from "react";
import { Container } from "@/components/container";
import { SectionHeader } from "@/components/section-header";

type LegalPageProps = {
  eyebrow: string;
  title: string;
  description: string;
  lastUpdated: string;
  children: ReactNode;
};

/**
 * Shared layout for legal pages. The draft banner and review date make it
 * obvious that the text still needs legal approval before publication.
 */
export function LegalPage({
  eyebrow,
  title,
  description,
  lastUpdated,
  children,
}: LegalPageProps) {
  return (
    <div className="relative overflow-hidden">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute inset-x-0 top-0 h-[26rem] bg-hero-grid opacity-35 [mask-image:radial-gradient(ellipse_at_top,black,transparent_72%)]" />
        <div className="absolute -top-32 left-1/2 size-[26rem] -translate-x-1/2 rounded-full bg-violet-600/12 blur-[120px]" />
      </div>

      <Container className="relative py-16 sm:py-20">
        <SectionHeader
          as="h1"
          eyebrow={eyebrow}
          title={title}
          description={description}
        />
        <div className="mx-auto mt-10 max-w-3xl">
          <div className="rounded-2xl border border-amber-400/20 bg-amber-400/[0.06] px-4 py-3 text-sm leading-relaxed text-amber-200/90">
            <strong className="font-semibold text-amber-200">
              Draft for review.
            </strong>{" "}
            This document is a first draft prepared for review. It must be
            checked and approved by qualified legal counsel before publication.
          </div>
          <p className="mt-6 text-sm text-faint">Last updated: {lastUpdated}</p>
          <div className="mt-6 rounded-3xl border border-white/[0.08] bg-white/[0.025] p-6 sm:p-9">
            <div className="space-y-8 text-sm leading-relaxed text-muted [&_a]:font-medium [&_a]:text-violet-300 [&_a]:underline [&_a]:underline-offset-2 [&_a]:transition-colors hover:[&_a]:text-violet-200 [&_h2]:text-lg [&_h2]:font-semibold [&_h2]:tracking-tight [&_h2]:text-white [&_h3]:text-base [&_h3]:font-semibold [&_h3]:text-white [&_li]:pl-1 [&_strong]:text-white/85 [&_ul]:list-disc [&_ul]:space-y-2 [&_ul]:pl-5 [&_ul]:marker:text-violet-400">
              {children}
            </div>
          </div>
        </div>
      </Container>
    </div>
  );
}
