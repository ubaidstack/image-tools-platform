import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type SectionHeaderProps = {
  eyebrow?: string;
  title: ReactNode;
  description?: string;
  className?: string;
  align?: "center" | "left";
  /** Use "h1" when this block is the page's main heading. */
  as?: "h1" | "h2";
};

/** Consistent heading block for each page and homepage section. */
export function SectionHeader({
  eyebrow,
  title,
  description,
  className,
  align = "center",
  as: Heading = "h2",
}: SectionHeaderProps) {
  return (
    <div
      className={cn(
        "max-w-2xl",
        align === "center" && "mx-auto text-center",
        className
      )}
    >
      {eyebrow ? (
        <p className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-3.5 py-1.5 text-[11px] font-semibold tracking-[0.16em] text-violet-200 uppercase shadow-[inset_0_1px_0_0_rgb(255_255_255/0.06)] backdrop-blur">
          <span
            aria-hidden="true"
            className="size-1.5 rounded-full bg-gradient-to-r from-violet-300 to-sky-400 shadow-[0_0_10px_rgb(167_139_250/0.9)]"
          />
          {eyebrow}
        </p>
      ) : null}
      <Heading className="text-3xl font-semibold tracking-[-0.03em] text-white text-balance sm:text-4xl lg:text-[2.75rem] lg:leading-[1.1]">
        {title}
      </Heading>
      {description ? (
        <p className="mt-4 text-base leading-relaxed text-muted text-pretty sm:text-lg">
          {description}
        </p>
      ) : null}
    </div>
  );
}
