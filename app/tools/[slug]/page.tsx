import type { CSSProperties } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Check, ChevronRight, Lock, Sparkles } from "lucide-react";
import { Container } from "@/components/container";
import { ImageCompressorTool } from "@/components/tools/image-compressor-tool";
import { ImageResizerTool } from "@/components/tools/image-resizer-tool";
import { ImageCropperTool } from "@/components/tools/image-cropper-tool";
import { JpgToPngTool } from "@/components/tools/jpg-to-png-tool";
import { PngToJpgTool } from "@/components/tools/png-to-jpg-tool";
import { WebpConverterTool } from "@/components/tools/webp-converter-tool";
import { ImageToKbTool } from "@/components/tools/image-to-kb-tool";
import { ImageRotatorTool } from "@/components/tools/image-rotator-tool";
import { ToolSeoSection } from "@/components/tools/tool-seo-section";
import { JsonLd, getToolJsonLd } from "@/components/seo/json-ld";
import { getToolBySlug, tools } from "@/config/tools";
import { toolSeoData } from "@/config/tool-seo";
import { siteConfig } from "@/config/site";
import { createPageMetadata } from "@/lib/metadata";

/**
 * Tool pages resolve `params` before rendering, so their static shell is
 * intentionally allowed to block during navigation.
 */
export const instant = false;

type ToolPageProps = {
  params: Promise<{ slug: string }>;
};

/** Pre-render a page for every tool defined in the config. */
export function generateStaticParams() {
  return tools.map((tool) => ({ slug: tool.slug }));
}

export async function generateMetadata({ params }: ToolPageProps): Promise<Metadata> {
  const { slug } = await params;
  const tool = getToolBySlug(slug);
  if (!tool) return {};

  const seo = toolSeoData[slug];

  return createPageMetadata({
    title: seo ? seo.seoTitle : tool.name,
    description: seo
      ? seo.seoDescription
      : `${tool.description} Free and fully browser-based on ${siteConfig.name}.`,
    path: `/tools/${tool.slug}`,
    keywords: [
      tool.name,
      `${tool.name.toLowerCase()} online`,
      "free image tool",
      "browser image processing",
      "no upload image tool",
    ],
  });
}

/** Tool slug → client component. Every entry processes images locally. */
const toolComponents: Record<string, React.ComponentType> = {
  "image-compressor": ImageCompressorTool,
  "image-resizer": ImageResizerTool,
  "image-cropper": ImageCropperTool,
  "jpg-to-png": JpgToPngTool,
  "png-to-jpg": PngToJpgTool,
  "webp-converter": WebpConverterTool,
  "image-to-kb": ImageToKbTool,
  "image-rotator": ImageRotatorTool,
};

export default async function ToolPage({ params }: ToolPageProps) {
  const { slug } = await params;
  const tool = getToolBySlug(slug);
  const ToolComponent = tool ? toolComponents[tool.slug] : undefined;
  if (!tool || !ToolComponent) notFound();

  const seo = toolSeoData[tool.slug];
  const Icon = tool.icon;
  const schemas = seo ? getToolJsonLd(tool, seo) : null;

  const accentStyle = {
    "--tool-accent": tool.accent,
    "--tool-from": tool.gradientFrom,
    "--tool-to": tool.gradientTo,
  } as CSSProperties;

  return (
    <div
      className="relative overflow-hidden"
      style={accentStyle}
    >
      {/* Tool-tinted ambiance */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute inset-x-0 top-0 h-[32rem] bg-hero-grid opacity-40 [mask-image:radial-gradient(ellipse_at_top,black,transparent_72%)]" />
        <div
          className="absolute -top-24 left-1/2 size-[30rem] -translate-x-1/2 rounded-full opacity-20 blur-[120px]"
          style={{ backgroundColor: tool.accent }}
        />
        <div className="absolute right-0 top-[26rem] size-[22rem] rounded-full bg-violet-600/10 blur-[120px]" />
      </div>

      <Container className="relative py-10 sm:py-14">
        {schemas ? (
          <>
            <JsonLd data={schemas.webAppSchema} />
            <JsonLd data={schemas.breadcrumbSchema} />
            <JsonLd data={schemas.faqSchema} />
          </>
        ) : null}

        {/* Breadcrumb */}
        <nav
          aria-label="Breadcrumb"
          className="mb-8 flex items-center gap-1.5 text-[11px] font-medium text-faint"
        >
          <Link href="/" className="transition-colors hover:text-white">
            Home
          </Link>
          <ChevronRight className="size-3" aria-hidden="true" />
          <Link href="/all-tools" className="transition-colors hover:text-white">
            Tools
          </Link>
          <ChevronRight className="size-3" aria-hidden="true" />
          <span aria-current="page" className="text-white/75">
            {tool.name}
          </span>
        </nav>

        {/* Tool header */}
        <div className="relative mx-auto mb-10 max-w-3xl text-center">
          <div className="relative mx-auto w-fit">
            <span
              aria-hidden="true"
              className="absolute inset-0 -m-4 rounded-[2rem] opacity-40 blur-2xl"
              style={{ backgroundColor: tool.accent }}
            />
            <span
              className="relative mx-auto flex size-20 items-center justify-center rounded-[1.6rem] text-white ring-1 ring-white/25"
              style={{
                backgroundImage: `linear-gradient(140deg, ${tool.gradientFrom}, ${tool.gradientTo})`,
                boxShadow: `0 26px 60px -20px ${tool.accent}`,
              }}
            >
              <Icon className="size-8" aria-hidden="true" />
            </span>
          </div>

          <h1 className="relative mt-6 text-3xl font-semibold tracking-[-0.035em] text-white text-balance sm:text-4xl lg:text-[2.9rem] lg:leading-[1.08]">
            {seo ? seo.h1 : tool.name}
          </h1>
          <p className="relative mx-auto mt-3 max-w-2xl text-base leading-relaxed text-muted text-pretty">
            {tool.description}
          </p>

          <ul className="relative mt-5 flex flex-wrap items-center justify-center gap-2">
            <li className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/20 bg-emerald-400/[0.08] px-3 py-1.5 text-[11px] font-medium text-emerald-300">
              <Lock className="size-3.5" aria-hidden="true" />
              Processes locally in your browser
            </li>
            <li className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.04] px-3 py-1.5 text-[11px] font-medium text-white/60">
              <Check className="size-3.5 text-violet-300" aria-hidden="true" />
              No signup
            </li>
            <li className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.04] px-3 py-1.5 text-[11px] font-medium text-white/60">
              <Sparkles className="size-3.5 text-violet-300" aria-hidden="true" />
              Free forever
            </li>
          </ul>
        </div>

        {/* Shared workspace with tool-specific controls */}
        <div className="mx-auto max-w-5xl">
          <ToolComponent />
        </div>

        {/* Unique Tool SEO Content Section */}
        {seo ? <ToolSeoSection content={seo} tool={tool} /> : null}
      </Container>
    </div>
  );
}
