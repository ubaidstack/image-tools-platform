import type { Metadata } from "next";
import { LayoutGrid, Sparkles } from "lucide-react";
import { Container } from "@/components/container";
import { SectionHeader } from "@/components/section-header";
import { ToolCard } from "@/components/tool-card";
import { tools } from "@/config/tools";
import { createPageMetadata } from "@/lib/metadata";

export const metadata: Metadata = createPageMetadata({
  title: "All Tools",
  description:
    "Browse every free online image tool — compression, conversion, resizing and editing for JPG, PNG and WebP files.",
  path: "/all-tools",
});

export default function AllToolsPage() {
  return (
    <div className="relative overflow-hidden">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute inset-x-0 top-0 h-[30rem] bg-hero-grid opacity-40 [mask-image:radial-gradient(ellipse_at_top,black,transparent_72%)]" />
        <div className="absolute -top-32 left-1/2 size-[28rem] -translate-x-1/2 rounded-full bg-violet-600/15 blur-[120px]" />
        <div className="absolute right-0 top-80 size-[22rem] rounded-full bg-sky-500/10 blur-[120px]" />
      </div>

      <Container className="relative py-16 sm:py-20">
        <SectionHeader
          as="h1"
          eyebrow="All tools"
          title={
            <>
              Every image tool,{" "}
              <span className="text-gradient">one clean space.</span>
            </>
          }
          description="Free browser-based tools for compressing, converting, resizing and editing your images — no signup, no uploads."
        />

        <div className="mx-auto mt-8 flex max-w-xl flex-wrap items-center justify-center gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.04] px-3 py-1.5 text-[11px] font-medium text-white/60">
            <LayoutGrid className="size-3.5 text-violet-300" aria-hidden="true" />
            {tools.length} focused tools
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/20 bg-emerald-400/[0.07] px-3 py-1.5 text-[11px] font-medium text-emerald-300">
            <span
              aria-hidden="true"
              className="size-1.5 rounded-full bg-emerald-400"
            />
            100% browser-based
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.04] px-3 py-1.5 text-[11px] font-medium text-white/60">
            <Sparkles className="size-3.5 text-violet-300" aria-hidden="true" />
            Free forever
          </span>
        </div>

        <div className="mx-auto mt-12 grid max-w-6xl gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {tools.map((tool) => (
            <ToolCard key={tool.slug} tool={tool} />
          ))}
        </div>

        <div className="mx-auto mt-12 max-w-2xl text-center">
          <p className="text-sm leading-relaxed text-faint">
            Can&apos;t decide where to start? The Image Compressor is the
            fastest way to make any image lighter without a visible quality
            drop.
          </p>
        </div>
      </Container>
    </div>
  );
}
