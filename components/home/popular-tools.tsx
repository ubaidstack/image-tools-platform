import Link from "next/link";
import { ArrowRight, Sparkles } from "lucide-react";
import { Container } from "@/components/container";
import { SectionHeader } from "@/components/section-header";
import { ToolCard } from "@/components/tool-card";
import { tools } from "@/config/tools";

/** Grid of the eight focused image tools. */
export function PopularTools() {
  return (
    <section id="popular-tools" className="relative overflow-hidden py-20 sm:py-28">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-1/2 h-px w-2/3 -translate-x-1/2 bg-gradient-to-r from-transparent via-violet-400/30 to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-40 -left-40 size-[26rem] rounded-full bg-violet-600/10 blur-[120px]"
      />

      <Container className="relative">
        <SectionHeader
          eyebrow="Powerful tools"
          title={
            <>
              Popular <span className="text-gradient">Image Tools</span>
            </>
          }
          description="Everything you need to work with images, all in one place. Pick a tool and start editing in seconds."
        />

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {tools.map((tool) => (
            <ToolCard key={tool.slug} tool={tool} />
          ))}
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-4 rounded-2xl border border-white/[0.08] bg-white/[0.025] px-5 py-4 sm:flex-row">
          <p className="inline-flex items-center gap-2 text-sm text-muted">
            <Sparkles className="size-4 text-violet-300" aria-hidden="true" />
            Eight focused tools, one consistent workspace — no signup required.
          </p>
          <Link
            href="/all-tools"
            className="group inline-flex items-center gap-2 rounded-full border border-white/12 bg-white/[0.04] px-4 py-2 text-sm font-semibold text-white/80 transition-all duration-200 hover:-translate-y-0.5 hover:border-white/25 hover:bg-white/[0.08] hover:text-white"
          >
            View all tools
            <ArrowRight
              className="size-4 transition-transform duration-200 group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </Link>
        </div>
      </Container>
    </section>
  );
}
