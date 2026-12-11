import type { CSSProperties } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { getToolHref, type Tool } from "@/config/tools";

/**
 * Card for a single tool, used on the homepage, All Tools and related
 * tool grids. Each tool keeps its own colour identity.
 */
export function ToolCard({ tool }: { tool: Tool }) {
  const Icon = tool.icon;

  const accentStyle = {
    "--tool-accent": tool.accent,
    "--tool-from": tool.gradientFrom,
    "--tool-to": tool.gradientTo,
  } as CSSProperties;

  return (
    <Link
      href={getToolHref(tool)}
      style={accentStyle}
      className="group relative flex min-h-[9.5rem] flex-col overflow-hidden rounded-2xl border border-white/[0.08] bg-[linear-gradient(155deg,rgba(255,255,255,0.055),rgba(255,255,255,0.015))] p-5 shadow-[inset_0_1px_0_0_rgb(255_255_255/0.05)] transition-all duration-300 hover:-translate-y-1 hover:border-white/20 hover:shadow-[0_28px_60px_-28px_var(--tool-accent)]"
    >
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -top-16 -right-14 size-36 rounded-full opacity-0 blur-[50px] transition-opacity duration-300 group-hover:opacity-40"
        style={{ backgroundColor: tool.accent }}
      />

      <div className="relative flex items-start justify-between gap-3">
        <span
          className="flex size-11 shrink-0 items-center justify-center rounded-[0.9rem] text-white ring-1 ring-white/20 transition-transform duration-300 group-hover:-rotate-3 group-hover:scale-105"
          style={{
            backgroundImage: `linear-gradient(135deg, ${tool.gradientFrom}, ${tool.gradientTo})`,
            boxShadow: `0 14px 30px -12px ${tool.accent}`,
          }}
        >
          <Icon className="size-5" aria-hidden="true" />
        </span>
        <span className="flex size-8 items-center justify-center rounded-full border border-white/10 bg-white/[0.03] text-white/40 transition-all duration-300 group-hover:border-white/25 group-hover:bg-white/10 group-hover:text-white">
          <ArrowRight
            className="size-3.5 transition-transform duration-300 group-hover:translate-x-0.5"
            aria-hidden="true"
          />
        </span>
      </div>

      <h3 className="relative mt-4 text-[0.95rem] font-semibold tracking-tight text-white">
        {tool.name}
      </h3>
      <p className="relative mt-1.5 text-[13px] leading-relaxed text-faint">
        {tool.description}
      </p>
    </Link>
  );
}
