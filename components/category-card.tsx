import type { CSSProperties } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { getToolCount, type ToolCategory } from "@/config/tools";

/** Colourful gradient per category, matching the tool cards. */
const categoryGradients: Record<
  string,
  { from: string; to: string; accent: string }
> = {
  compression: { from: "#8B5CF6", to: "#4F8CFF", accent: "#8B5CF6" },
  conversion: { from: "#EC4899", to: "#A855F7", accent: "#EC4899" },
  resizing: { from: "#14B8A6", to: "#22D3EE", accent: "#14B8A6" },
  editing: { from: "#F59E0B", to: "#D946EF", accent: "#D946EF" },
};

/** Card for a tool category, linking into the All Tools overview. */
export function CategoryCard({ category }: { category: ToolCategory }) {
  const Icon = category.icon;
  const toolCount = getToolCount(category.id);
  const gradient =
    categoryGradients[category.id] ??
    { from: "#7C5CFF", to: "#A855F7", accent: "#7C5CFF" };

  const style = {
    "--tool-accent": gradient.accent,
  } as CSSProperties;

  return (
    <Link
      href="/all-tools"
      style={style}
      className="group relative flex flex-col overflow-hidden rounded-2xl border border-white/[0.08] bg-[linear-gradient(155deg,rgba(255,255,255,0.05),rgba(255,255,255,0.015))] p-5 transition-all duration-300 hover:-translate-y-1 hover:border-white/20 hover:shadow-[0_28px_60px_-28px_var(--tool-accent)]"
    >
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -top-14 -right-10 size-32 rounded-full opacity-0 blur-[45px] transition-opacity duration-300 group-hover:opacity-40"
        style={{ backgroundColor: gradient.accent }}
      />
      <div className="relative flex items-center justify-between">
        <span
          className="flex size-11 items-center justify-center rounded-[0.9rem] text-white ring-1 ring-white/20 transition-transform duration-300 group-hover:-rotate-3 group-hover:scale-105"
          style={{
            backgroundImage: `linear-gradient(135deg, ${gradient.from}, ${gradient.to})`,
            boxShadow: `0 14px 30px -12px ${gradient.accent}`,
          }}
        >
          <Icon className="size-5" aria-hidden="true" />
        </span>
        <span className="rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-1 text-[11px] font-semibold text-white/55">
          {toolCount} {toolCount === 1 ? "tool" : "tools"}
        </span>
      </div>
      <h3 className="relative mt-4 text-[0.95rem] font-semibold tracking-tight text-white">
        {category.name}
      </h3>
      <p className="relative mt-1.5 text-[13px] leading-relaxed text-faint">
        {category.description}
      </p>
      <span className="relative mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-violet-200">
        Explore
        <ArrowRight
          className="size-3.5 transition-transform duration-200 group-hover:translate-x-0.5"
          aria-hidden="true"
        />
      </span>
    </Link>
  );
}
