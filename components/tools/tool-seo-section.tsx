import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  ChevronDown,
  Download,
  FileType,
  HelpCircle,
  Info,
  ShieldCheck,
  Sparkles,
  Upload,
} from "lucide-react";
import type { ToolSeoContent } from "@/config/tool-seo";
import { getToolBySlug, type Tool } from "@/config/tools";
import { ToolCard } from "@/components/tool-card";

type ToolSeoSectionProps = {
  content: ToolSeoContent;
  tool: Tool;
};

export function ToolSeoSection({ content, tool }: ToolSeoSectionProps) {
  const relatedTools = content.relatedSlugs
    .map((slug) => getToolBySlug(slug))
    .filter((t): t is Tool => t !== undefined);

  return (
    <article className="mt-16 border-t border-white/[0.07] pt-16 sm:mt-24">
      {/* Overview & Instructions Guide */}
      <div className="mx-auto max-w-4xl space-y-14">
        {/* About & In-depth Introduction */}
        <section aria-labelledby="about-tool-heading" className="space-y-4">
          <div className="flex items-center gap-2 text-[10px] font-semibold tracking-[0.16em] text-violet-200 uppercase">
            <Info className="size-4" aria-hidden="true" />
            Comprehensive guide
          </div>
          <h2
            id="about-tool-heading"
            className="text-2xl font-semibold tracking-[-0.02em] text-white sm:text-3xl"
          >
            About {tool.name}
          </h2>
          <p className="text-base leading-relaxed text-muted">{content.intro}</p>
        </section>

        {/* How to upload, adjust and download */}
        <section
          aria-labelledby="usage-guide-heading"
          className="rounded-3xl border border-white/[0.08] bg-white/[0.025] p-6 sm:p-8"
        >
          <h3
            id="usage-guide-heading"
            className="text-xl font-semibold text-white"
          >
            How to use {tool.name}
          </h3>
          <p className="mt-1 text-sm text-faint">
            Follow these straightforward steps to process and download your
            images:
          </p>

          <div className="mt-6 grid gap-4 md:grid-cols-3">
            <div className="flex flex-col gap-2 rounded-2xl border border-white/[0.07] bg-white/[0.03] p-5">
              <span className="flex size-10 items-center justify-center rounded-xl bg-gradient-to-br from-violet-500 to-indigo-500 text-white shadow-[0_12px_28px_-12px_rgba(124,92,255,0.9)] ring-1 ring-white/20">
                <Upload className="size-5" aria-hidden="true" />
              </span>
              <h4 className="font-semibold text-white">1. Upload image</h4>
              <p className="text-sm leading-relaxed text-muted">
                {content.uploadInstructions.upload}
              </p>
            </div>

            <div className="flex flex-col gap-2 rounded-2xl border border-white/[0.07] bg-white/[0.03] p-5">
              <span className="flex size-10 items-center justify-center rounded-xl bg-gradient-to-br from-sky-500 to-blue-500 text-white shadow-[0_12px_28px_-12px_rgba(59,130,246,0.9)] ring-1 ring-white/20">
                <Sparkles className="size-5" aria-hidden="true" />
              </span>
              <h4 className="font-semibold text-white">2. Adjust settings</h4>
              <p className="text-sm leading-relaxed text-muted">
                {content.uploadInstructions.adjust}
              </p>
            </div>

            <div className="flex flex-col gap-2 rounded-2xl border border-white/[0.07] bg-white/[0.03] p-5">
              <span className="flex size-10 items-center justify-center rounded-xl bg-gradient-to-br from-emerald-500 to-teal-500 text-white shadow-[0_12px_28px_-12px_rgba(16,185,129,0.9)] ring-1 ring-white/20">
                <Download className="size-5" aria-hidden="true" />
              </span>
              <h4 className="font-semibold text-white">3. Save &amp; download</h4>
              <p className="text-sm leading-relaxed text-muted">
                {content.uploadInstructions.download}
              </p>
            </div>
          </div>
        </section>

        {/* Step-by-Step Instructions */}
        <section aria-labelledby="steps-heading" className="space-y-6">
          <h3
            id="steps-heading"
            className="text-xl font-semibold text-white"
          >
            Step-by-step instructions
          </h3>
          <ol className="grid gap-4 sm:grid-cols-2">
            {content.steps.map((step) => (
              <li
                key={step.step}
                className="flex items-start gap-4 rounded-2xl border border-white/[0.07] bg-white/[0.03] p-5"
              >
                <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-accent to-violet text-sm font-semibold text-white shadow-[0_8px_20px_-8px_rgba(124,92,255,0.9)] ring-1 ring-white/20">
                  {step.step}
                </span>
                <div>
                  <h4 className="text-base font-semibold text-white">
                    {step.title}
                  </h4>
                  <p className="mt-1 text-sm leading-relaxed text-muted">
                    {step.description}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </section>

        {/* Supported Formats */}
        <section
          aria-labelledby="formats-heading"
          className="rounded-3xl border border-white/[0.08] bg-white/[0.025] p-6 sm:p-8"
        >
          <div className="flex items-center gap-2 text-[10px] font-semibold tracking-[0.16em] text-violet-200 uppercase">
            <FileType className="size-4" aria-hidden="true" />
            Compatibility
          </div>
          <h3
            id="formats-heading"
            className="mt-2 text-xl font-semibold text-white"
          >
            Supported formats
          </h3>
          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            <div className="rounded-2xl border border-white/[0.07] bg-white/[0.03] p-4">
              <span className="text-[10px] font-medium tracking-[0.12em] text-faint uppercase">
                Input formats
              </span>
              <p className="mt-1 font-semibold text-white">
                {content.supportedFormats.input.join(", ")}
              </p>
            </div>
            <div className="rounded-2xl border border-white/[0.07] bg-white/[0.03] p-4">
              <span className="text-[10px] font-medium tracking-[0.12em] text-faint uppercase">
                Output formats
              </span>
              <p className="mt-1 font-semibold text-white">
                {content.supportedFormats.output.join(", ")}
              </p>
            </div>
          </div>
          <p className="mt-3 text-sm text-faint italic">
            {content.supportedFormats.note}
          </p>
        </section>

        {/* Benefits & Limitations */}
        <section aria-labelledby="benefits-heading" className="space-y-6">
          <h3
            id="benefits-heading"
            className="text-xl font-semibold text-white"
          >
            Key benefits &amp; technical limitations
          </h3>

          <div className="grid gap-4 md:grid-cols-2">
            {/* Benefits */}
            <div className="rounded-3xl border border-emerald-400/20 bg-emerald-400/[0.05] p-6">
              <h4 className="flex items-center gap-2 font-semibold text-emerald-200">
                <CheckCircle2 className="size-5 text-emerald-400" aria-hidden="true" />
                Benefits &amp; advantages
              </h4>
              <ul className="mt-4 space-y-3">
                {content.benefits.map((benefit) => (
                  <li key={benefit.title} className="text-sm">
                    <strong className="font-semibold text-white">
                      {benefit.title}:
                    </strong>{" "}
                    <span className="text-muted">{benefit.description}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Limitations */}
            <div className="rounded-3xl border border-amber-400/20 bg-amber-400/[0.05] p-6">
              <h4 className="flex items-center gap-2 font-semibold text-amber-200">
                <ShieldCheck className="size-5 text-amber-400" aria-hidden="true" />
                Limitations &amp; browser notes
              </h4>
              <ul className="mt-4 space-y-3">
                {content.limitations.map((limit) => (
                  <li key={limit.title} className="text-sm">
                    <strong className="font-semibold text-white">
                      {limit.title}:
                    </strong>{" "}
                    <span className="text-muted">{limit.description}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* Frequently Asked Questions */}
        <section aria-labelledby="tool-faq-heading" className="space-y-6">
          <div className="flex items-center gap-2 text-[10px] font-semibold tracking-[0.16em] text-violet-200 uppercase">
            <HelpCircle className="size-4" aria-hidden="true" />
            Questions &amp; answers
          </div>
          <h3
            id="tool-faq-heading"
            className="text-2xl font-semibold text-white"
          >
            Frequently asked questions
          </h3>

          <div className="space-y-2.5">
            {content.faqs.map((faq) => (
              <details
                key={faq.question}
                className="group rounded-2xl border border-white/[0.07] bg-white/[0.03] shadow-xs transition-all open:border-violet-400/25 open:bg-white/[0.05]"
              >
                <summary className="flex cursor-pointer items-center justify-between gap-4 p-5 font-semibold text-white transition-colors select-none hover:text-violet-200 list-none [&::-webkit-details-marker]:hidden">
                  <span>{faq.question}</span>
                  <ChevronDown
                    className="size-5 shrink-0 text-white/35 transition-transform duration-200 group-open:rotate-180 group-open:text-violet-300"
                    aria-hidden="true"
                  />
                </summary>
                <div className="border-t border-white/[0.07] px-5 pt-3 pb-5 text-sm leading-relaxed text-muted">
                  {faq.answer}
                </div>
              </details>
            ))}
          </div>
        </section>

        {/* Related Tools */}
        {relatedTools.length > 0 ? (
          <section aria-labelledby="related-tools-heading" className="space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h3
                id="related-tools-heading"
                className="text-xl font-semibold text-white"
              >
                Related image tools
              </h3>
              <Link
                href="/all-tools"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-violet-200 transition-colors hover:text-white"
              >
                Explore all tools
                <ArrowRight className="size-4" aria-hidden="true" />
              </Link>
            </div>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {relatedTools.map((relTool) => (
                <ToolCard key={relTool.slug} tool={relTool} />
              ))}
            </div>
          </section>
        ) : null}
      </div>
    </article>
  );
}
