import type { Metadata } from "next";
import { Briefcase, Mail, Scale, ShieldCheck } from "lucide-react";
import { Container } from "@/components/container";
import { SectionHeader } from "@/components/section-header";
import { createPageMetadata } from "@/lib/metadata";

export const metadata: Metadata = createPageMetadata({
  title: "Contact",
  description:
    "Contact details for support, privacy requests, legal questions and business enquiries about FixShrink.",
  path: "/contact",
});

const contactChannels = [
  {
    icon: Mail,
    title: "General support",
    description:
      "Questions about a tool, help with a result, or feedback on the website.",
    detail: "[SUPPORT EMAIL PLACEHOLDER]",
    from: "#8B5CF6",
    to: "#6D5CFF",
  },
  {
    icon: ShieldCheck,
    title: "Privacy requests",
    description:
      "Access, correction, deletion or other data-protection requests.",
    detail: "[PRIVACY EMAIL PLACEHOLDER]",
    from: "#34D399",
    to: "#059669",
  },
  {
    icon: Scale,
    title: "Legal",
    description:
      "Questions about the Terms of Service, intellectual property or legal notices.",
    detail: "[LEGAL EMAIL PLACEHOLDER]",
    from: "#38BDF8",
    to: "#6366F1",
  },
  {
    icon: Briefcase,
    title: "Business and partnerships",
    description:
      "Partnerships, integrations, media enquiries and other business matters.",
    detail: "[BUSINESS EMAIL PLACEHOLDER]",
    from: "#EC4899",
    to: "#A855F7",
  },
];

export default function ContactPage() {
  return (
    <div className="relative overflow-hidden">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute inset-x-0 top-0 h-[30rem] bg-hero-grid opacity-40 [mask-image:radial-gradient(ellipse_at_top,black,transparent_72%)]" />
        <div className="absolute -top-32 left-1/2 size-[28rem] -translate-x-1/2 rounded-full bg-violet-600/15 blur-[120px]" />
      </div>

      <Container className="relative py-16 sm:py-20">
        <SectionHeader
          as="h1"
          eyebrow="Contact"
          title={
            <>
              We&apos;d love to{" "}
              <span className="text-gradient">hear from you.</span>
            </>
          }
          description="We welcome feedback, tool requests, bug reports and privacy questions. Choose the channel that fits your enquiry."
        />

        <div className="mx-auto mt-10 max-w-3xl">
          <div className="rounded-2xl border border-amber-400/20 bg-amber-400/[0.06] px-4 py-3 text-sm leading-relaxed text-amber-200/90">
            <strong className="font-semibold text-amber-200">
              Contact details are placeholders.
            </strong>{" "}
            Replace each bracketed entry with a monitored address before the
            site is published. No email address, phone number or postal address
            has been invented for this draft.
          </div>
        </div>

        <div className="mx-auto mt-8 grid max-w-5xl gap-4 sm:grid-cols-2">
          {contactChannels.map((channel) => {
            const Icon = channel.icon;
            return (
              <div
                key={channel.title}
                className="group rounded-3xl border border-white/[0.08] bg-[linear-gradient(155deg,rgba(255,255,255,0.045),rgba(255,255,255,0.015))] p-6 transition-all duration-300 hover:-translate-y-1 hover:border-white/20"
              >
                <span
                  className="flex size-11 items-center justify-center rounded-2xl text-white ring-1 ring-white/20 transition-transform duration-300 group-hover:-rotate-3"
                  style={{
                    backgroundImage: `linear-gradient(140deg, ${channel.from}, ${channel.to})`,
                  }}
                >
                  <Icon className="size-5" aria-hidden="true" />
                </span>
                <h2 className="mt-4 text-base font-semibold text-white">
                  {channel.title}
                </h2>
                <p className="mt-1.5 text-sm leading-relaxed text-muted">
                  {channel.description}
                </p>
                <p className="mt-4 rounded-xl border border-white/[0.07] bg-white/[0.04] px-3 py-2 text-sm font-medium text-white/65">
                  {channel.detail}
                </p>
              </div>
            );
          })}
        </div>

        <div className="mx-auto mt-5 grid max-w-5xl gap-4 sm:grid-cols-2">
          <section className="rounded-3xl border border-white/[0.08] bg-white/[0.025] p-6">
            <h2 className="text-base font-semibold text-white">
              Before you write
            </h2>
            <p className="mt-1.5 text-sm leading-relaxed text-muted">
              To help us respond quickly, include:
            </p>
            <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-relaxed text-muted marker:text-violet-400">
              <li>the tool you were using and what you expected to happen;</li>
              <li>your browser, operating system and device type;</li>
              <li>the image format and approximate file size;</li>
              <li>the exact error message, if one appeared; and</li>
              <li>steps that reproduce the problem.</li>
            </ul>
          </section>

          <section className="rounded-3xl border border-white/[0.08] bg-white/[0.025] p-6">
            <h2 className="text-base font-semibold text-white">
              A note about images
            </h2>
            <p className="mt-1.5 text-sm leading-relaxed text-muted">
              The core tools process images locally in your browser, so we
              cannot see the image you were working on. Please do not send
              sensitive or confidential images unless they are necessary to
              explain the problem.
            </p>
            <p className="mt-3 text-sm leading-relaxed text-muted">
              We aim to respond within{" "}
              <strong className="font-semibold text-white/80">
                [RESPONSE TIME PLACEHOLDER]
              </strong>
              . Support is provided in{" "}
              <strong className="font-semibold text-white/80">
                [LANGUAGE PLACEHOLDER]
              </strong>
              .
            </p>
          </section>
        </div>

        <p className="mx-auto mt-8 max-w-3xl text-center text-sm text-faint">
          Postal address and company registration details:{" "}
          <strong className="font-semibold text-white/70">
            [POSTAL ADDRESS / COMPANY NUMBER PLACEHOLDER]
          </strong>
          .
        </p>
      </Container>
    </div>
  );
}
