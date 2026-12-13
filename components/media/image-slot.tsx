"use client";

import Image from "next/image";
import { useState, type ReactNode } from "react";
import { cn } from "@/lib/utils";

type ImageSlotProps = {
  /** Public path for the final asset, e.g. /images/fixshrink/hero-visual.png */
  src: string;
  alt: string;
  sizes: string;
  className?: string;
  /** Shown until the asset loads, and permanently if it is missing. */
  fallback?: ReactNode;
  /** Optional scrim rendered above the asset only once it has loaded. */
  overlayClassName?: string;
  loading?: "eager" | "lazy";
  fetchPriority?: "high" | "low" | "auto";
};

/**
 * Image placeholder that keeps the current illustration visible until the
 * real asset exists. Drop the PNG into `public/images/fixshrink/` and it
 * crossfades in automatically; no component changes are needed.
 */
export function ImageSlot({
  src,
  alt,
  sizes,
  className,
  fallback,
  overlayClassName,
  loading = "lazy",
  fetchPriority,
}: ImageSlotProps) {
  const [status, setStatus] = useState<"loading" | "loaded" | "error">(
    "loading"
  );
  const loaded = status === "loaded";

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      {fallback ? (
        <div
          aria-hidden={loaded}
          className={cn(
            "absolute inset-0 transition-opacity duration-700 ease-out",
            loaded ? "opacity-0" : "opacity-100"
          )}
        >
          {fallback}
        </div>
      ) : null}

      {status !== "error" ? (
        <Image
          src={src}
          alt={alt}
          fill
          sizes={sizes}
          loading={loading}
          fetchPriority={fetchPriority}
          aria-hidden={!loaded}
          onLoad={() => setStatus("loaded")}
          onError={() => setStatus("error")}
          className={cn(
            "object-cover transition-opacity duration-700 ease-out",
            loaded ? "opacity-100" : "opacity-0",
            className
          )}
        />
      ) : null}

      {loaded && overlayClassName ? (
        <div aria-hidden="true" className={cn("absolute inset-0", overlayClassName)} />
      ) : null}
    </div>
  );
}
