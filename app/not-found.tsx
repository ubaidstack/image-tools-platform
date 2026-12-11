import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ImageOff, LayoutGrid } from "lucide-react";
import { Container } from "@/components/container";

export const metadata: Metadata = {
  title: "Page not found",
  description: "The page you are looking for does not exist or has moved.",
};

export default function NotFound() {
  return (
    <Container className="relative flex flex-1 flex-col items-center justify-center py-24 text-center">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 size-[24rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-violet-600/15 blur-[110px]"
      />
      <span className="relative flex size-16 items-center justify-center rounded-2xl bg-gradient-to-br from-accent to-violet text-white shadow-[0_20px_50px_-18px_rgba(124,92,255,0.9)] ring-1 ring-white/25">
        <ImageOff className="size-7" aria-hidden="true" />
      </span>
      <p className="relative mt-6 text-[11px] font-semibold tracking-[0.2em] text-violet-200 uppercase">
        404
      </p>
      <h1 className="relative mt-2 text-3xl font-semibold tracking-[-0.03em] text-white sm:text-4xl">
        Page not found
      </h1>
      <p className="relative mt-3 max-w-md text-base leading-relaxed text-muted">
        The page you are looking for does not exist, or it may have moved. Try
        one of the links below instead.
      </p>
      <div className="relative mt-8 flex flex-wrap items-center justify-center gap-3">
        <Link
          href="/"
          className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-accent to-violet px-5 py-2.5 text-sm font-semibold text-white shadow-[0_14px_34px_-12px_rgba(124,92,255,0.9)] transition-all duration-200 hover:-translate-y-0.5"
        >
          <ArrowLeft className="size-4" aria-hidden="true" />
          Back to home
        </Link>
        <Link
          href="/all-tools"
          className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.04] px-5 py-2.5 text-sm font-medium text-white/70 transition-colors hover:border-white/25 hover:text-white"
        >
          <LayoutGrid className="size-4" aria-hidden="true" />
          Browse all tools
        </Link>
      </div>
    </Container>
  );
}
