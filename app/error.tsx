"use client";

import { useEffect } from "react";
import Link from "next/link";
import { AlertTriangle, Home, RotateCcw } from "lucide-react";
import { Container } from "@/components/container";

type ErrorPageProps = {
  error: unknown;
  /** Next.js 16 stable retry helper: re-fetches and re-renders the segment. */
  retry: () => void;
};

export default function ErrorPage({ error, retry }: ErrorPageProps) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  const digest =
    error instanceof Error && "digest" in error
      ? (error as Error & { digest?: string }).digest
      : undefined;

  return (
    <Container className="relative flex flex-1 flex-col items-center justify-center py-24 text-center">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 size-[24rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-rose-500/10 blur-[110px]"
      />
      <span className="relative flex size-16 items-center justify-center rounded-2xl border border-rose-400/25 bg-rose-500/10 text-rose-300 shadow-[0_20px_50px_-20px_rgba(244,63,94,0.7)]">
        <AlertTriangle className="size-7" aria-hidden="true" />
      </span>
      <h1 className="relative mt-6 text-3xl font-semibold tracking-[-0.03em] text-white sm:text-4xl">
        Something went wrong
      </h1>
      <p className="relative mt-3 max-w-md text-base leading-relaxed text-muted">
        An unexpected error stopped this page from loading. Try again, or head
        back to the homepage if the problem continues.
      </p>
      <div className="relative mt-8 flex flex-wrap items-center justify-center gap-3">
        <button
          type="button"
          onClick={() => retry()}
          className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-accent to-violet px-5 py-2.5 text-sm font-semibold text-white shadow-[0_14px_34px_-12px_rgba(124,92,255,0.9)] transition-all duration-200 hover:-translate-y-0.5"
        >
          <RotateCcw className="size-4" aria-hidden="true" />
          Try again
        </button>
        <Link
          href="/"
          className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.04] px-5 py-2.5 text-sm font-medium text-white/70 transition-colors hover:border-white/25 hover:text-white"
        >
          <Home className="size-4" aria-hidden="true" />
          Back to home
        </Link>
      </div>
      {digest ? (
        <p className="relative mt-6 text-xs text-faint">Reference: {digest}</p>
      ) : null}
    </Container>
  );
}
