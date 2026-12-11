"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type DragEvent,
  type KeyboardEvent,
} from "react";
import Image from "next/image";
import Link from "next/link";
import {
  AlertCircle,
  ArrowRight,
  CheckCircle2,
  Crop,
  Download,
  Loader2,
  Maximize2,
  Minimize2,
  RefreshCw,
  Sparkles,
  Target,
  Upload,
  X,
} from "lucide-react";
import { siteConfig } from "@/config/site";
import {
  ACCEPTED_IMAGE_TYPES,
  MAX_INPUT_BYTES,
  canvasToBlob,
  createOutput,
  downloadBlob,
  drawImageRegion,
  extForMime,
  fitToCanvasLimit,
  formatBytes,
  isAcceptedType,
  labelForMime,
  loadImageFile,
  loadImageFromUrl,
  withExtension,
  type ToolOutput,
} from "@/lib/image/processing";
import { cn } from "@/lib/utils";

type SelectedFile = {
  file: File;
  /** Object URL for the preview; revoked when replaced or on unmount. */
  url: string;
  width: number;
  height: number;
};

const moreToolsList = [
  {
    name: "Image Resizer",
    desc: "Scale dimensions & pixels",
    href: "/tools/image-resizer",
    icon: Maximize2,
    from: "#14B8A6",
    to: "#22D3EE",
  },
  {
    name: "Image Cropper",
    desc: "Crop to 1:1, 16:9, or freeform",
    href: "/tools/image-cropper",
    icon: Crop,
    from: "#3B82F6",
    to: "#6366F1",
  },
  {
    name: "WebP Converter",
    desc: "Convert to modern WebP",
    href: "/tools/webp-converter",
    icon: RefreshCw,
    from: "#0EA5E9",
    to: "#6366F1",
  },
  {
    name: "Image to KB",
    desc: "Compress to an exact size",
    href: "/tools/image-to-kb",
    icon: Target,
    from: "#A855F7",
    to: "#7C3AED",
  },
];

const quickLinks = [
  { label: "Resize", href: "/tools/image-resizer" },
  { label: "Crop", href: "/tools/image-cropper" },
  { label: "WebP", href: "/tools/webp-converter" },
];

/**
 * Direct Image Compressor & Upload Area on the landing page hero.
 *
 * Allows users to upload an image, adjust compression settings,
 * preview byte savings, and download the compressed image directly on
 * the landing page, with instant access to more tools on the right.
 */
export function UploadArea() {
  const inputRef = useRef<HTMLInputElement>(null);
  const [dragActive, setDragActive] = useState(false);
  const [selectedFile, setSelectedFile] = useState<SelectedFile | null>(null);
  const [output, setOutput] = useState<ToolOutput | null>(null);
  const [quality, setQuality] = useState(80);
  const [isProcessing, setIsProcessing] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const previewUrl = selectedFile?.url;
  const outputUrl = output?.url;

  // Revoke object URLs on change or unmount
  useEffect(() => {
    if (!previewUrl) return;
    return () => URL.revokeObjectURL(previewUrl);
  }, [previewUrl]);

  useEffect(() => {
    if (!outputUrl) return;
    return () => URL.revokeObjectURL(outputUrl);
  }, [outputUrl]);

  const openFilePicker = () => {
    inputRef.current?.click();
  };

  const acceptFile = async (file: File | undefined | null) => {
    if (!file) return;
    setError(null);
    setOutput(null);

    if (!isAcceptedType(file.type)) {
      setError(
        `Unsupported file type. Please choose one of: ${siteConfig.formats.join(", ")}.`
      );
      return;
    }
    if (file.size > MAX_INPUT_BYTES) {
      setError(
        `This file is ${formatBytes(file.size)}, which is larger than the ${formatBytes(MAX_INPUT_BYTES)} limit. Please choose a smaller image.`
      );
      return;
    }

    setIsLoading(true);
    try {
      const loaded = await loadImageFile(file);
      setSelectedFile({ file, ...loaded });
    } catch (loadError) {
      setError(
        loadError instanceof Error
          ? loadError.message
          : "This image could not be opened. Please try a different file."
      );
    } finally {
      setIsLoading(false);
    }
  };

  const clearSelection = useCallback(() => {
    setSelectedFile(null);
    setOutput(null);
    setError(null);
  }, []);

  const handleDrop = (event: DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    setDragActive(false);
    void acceptFile(event.dataTransfer.files?.[0]);
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      openFilePicker();
    }
  };

  /** Direct browser compression */
  const handleCompress = async () => {
    if (!selectedFile) return;
    setIsProcessing(true);
    setError(null);

    try {
      const img = await loadImageFromUrl(selectedFile.url);
      const fitted = fitToCanvasLimit(img.naturalWidth, img.naturalHeight);
      const canvas = drawImageRegion(img, {
        width: fitted.width,
        height: fitted.height,
      });

      const mimeType = selectedFile.file.type as
        | "image/jpeg"
        | "image/png"
        | "image/webp";
      const blob = await canvasToBlob(
        canvas,
        mimeType,
        mimeType === "image/png" ? undefined : quality / 100
      );

      const out = await createOutput(
        blob,
        withExtension(selectedFile.file.name, extForMime(mimeType)),
        canvas.width,
        canvas.height
      );

      setOutput(out);
    } catch (processError) {
      setError(
        processError instanceof Error
          ? processError.message
          : "Compression failed. Please try again."
      );
    } finally {
      setIsProcessing(false);
    }
  };

  const reduction =
    selectedFile && output
      ? Math.round(
          ((selectedFile.file.size - output.blob.size) / selectedFile.file.size) *
            100
        )
      : 0;

  return (
    <div className="w-full">
      {/* Active tool bar + quick links */}
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-white/[0.08] bg-white/[0.03] px-4 py-3">
        <div className="flex min-w-0 items-center gap-3">
          <span className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-accent to-violet text-white ring-1 ring-white/20 shadow-[0_10px_24px_-10px_rgba(124,92,255,0.9)]">
            <Minimize2 className="size-4" aria-hidden="true" />
          </span>
          <div className="min-w-0">
            <div className="flex items-center gap-2">
              <span className="truncate text-sm font-semibold text-white">
                Image Compressor
              </span>
              <span className="rounded-full border border-emerald-400/20 bg-emerald-400/10 px-2 py-0.5 text-[9px] font-bold tracking-[0.1em] text-emerald-300 uppercase">
                Active
              </span>
            </div>
            <p className="mt-0.5 truncate text-[11px] text-faint">
              Drop once, optimize instantly — 100% in your browser
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-1">
          <span className="hidden text-[11px] text-faint sm:inline">More:</span>
          {quickLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="rounded-full px-2.5 py-1 text-[11px] font-medium text-white/55 transition-colors hover:bg-white/[0.06] hover:text-white"
            >
              {link.label}
            </Link>
          ))}
          <Link
            href="/all-tools"
            className="inline-flex items-center gap-1 rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-1 text-[11px] font-semibold text-violet-200 transition-colors hover:bg-white/10 hover:text-white"
          >
            All tools
            <ArrowRight className="size-3" aria-hidden="true" />
          </Link>
        </div>
      </div>

      {selectedFile ? (
        <div className="flex flex-col gap-4">
          {/* File summary bar */}
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-white/[0.08] bg-white/[0.03] px-5 py-3.5">
            <div className="min-w-0">
              <p className="max-w-md truncate text-sm font-semibold text-white">
                {selectedFile.file.name}
              </p>
              <p className="mt-0.5 text-xs text-faint">
                {formatBytes(selectedFile.file.size)} · {selectedFile.width} ×{" "}
                {selectedFile.height} px · {labelForMime(selectedFile.file.type)}
              </p>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={openFilePicker}
                disabled={isProcessing || isLoading}
                className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.04] px-3 py-1.5 text-xs font-medium text-white/70 transition-colors hover:border-white/25 hover:text-white disabled:opacity-50"
              >
                <Upload className="size-3.5" aria-hidden="true" />
                Change image
              </button>
              <button
                type="button"
                onClick={clearSelection}
                disabled={isProcessing || isLoading}
                className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.04] px-3 py-1.5 text-xs font-medium text-white/70 transition-colors hover:border-rose-400/40 hover:text-rose-200 disabled:opacity-50"
              >
                <X className="size-3.5" aria-hidden="true" />
                Remove
              </button>
            </div>
          </div>

          {/* Workspace: preview + controls */}
          <div className="grid gap-4 lg:grid-cols-[1fr_330px]">
            {/* Preview / result */}
            <div className="relative flex min-h-[280px] flex-col items-center justify-center overflow-hidden rounded-3xl border border-white/[0.08] bg-[#07040f] bg-dot-grid p-4 sm:min-h-[380px] sm:p-5">
              <div className="relative flex w-full flex-col items-center justify-center">
                {output ? (
                  <div className="flex flex-col items-center gap-3">
                    <Image
                      src={output.url}
                      alt="Compressed result"
                      width={output.width}
                      height={output.height}
                      unoptimized
                      className="max-h-[340px] w-auto max-w-full rounded-xl object-contain shadow-[0_24px_60px_-24px_rgba(0,0,0,0.9)]"
                    />
                    <div className="rounded-full border border-emerald-400/25 bg-emerald-400/10 px-4 py-1.5 text-center text-xs text-emerald-200 backdrop-blur">
                      <span className="font-semibold">
                        {formatBytes(selectedFile.file.size)} →{" "}
                        {formatBytes(output.blob.size)}
                      </span>
                      {" · "}
                      {reduction > 0 ? (
                        <span className="font-bold text-emerald-300">
                          {reduction}% smaller
                        </span>
                      ) : (
                        <span>Optimized file</span>
                      )}
                    </div>
                  </div>
                ) : (
                  <Image
                    src={selectedFile.url}
                    alt={`Preview of ${selectedFile.file.name}`}
                    width={selectedFile.width}
                    height={selectedFile.height}
                    unoptimized
                    className="max-h-[360px] w-auto max-w-full rounded-xl object-contain shadow-[0_24px_60px_-24px_rgba(0,0,0,0.9)]"
                  />
                )}
              </div>

              {(isProcessing || isLoading) && (
                <div
                  className="absolute inset-0 flex flex-col items-center justify-center gap-3 rounded-3xl bg-[#07040f]/85 backdrop-blur-sm"
                  role="status"
                  aria-live="polite"
                >
                  <Loader2
                    className="size-8 animate-spin text-violet-300"
                    aria-hidden="true"
                  />
                  <p className="text-sm font-medium text-white/80">
                    {isLoading ? "Reading image…" : "Compressing image locally…"}
                  </p>
                </div>
              )}

              {output ? (
                <span className="absolute top-3 left-3 inline-flex items-center gap-1.5 rounded-full border border-emerald-400/25 bg-emerald-400/10 px-3 py-1 text-xs font-medium text-emerald-300 backdrop-blur">
                  <CheckCircle2 className="size-3.5" aria-hidden="true" />
                  Compressed result ready
                </span>
              ) : (
                <span className="absolute top-3 left-3 inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-black/30 px-3 py-1 text-[11px] font-medium text-white/60 backdrop-blur">
                  <span
                    aria-hidden="true"
                    className="size-1.5 rounded-full bg-violet-400"
                  />
                  Live preview
                </span>
              )}
            </div>

            {/* Controls + more tools */}
            <div className="flex flex-col gap-4">
              <div className="flex flex-col gap-4 rounded-3xl border border-white/[0.08] bg-[linear-gradient(155deg,rgba(255,255,255,0.05),rgba(255,255,255,0.015))] p-5 shadow-[0_30px_70px_-40px_rgba(0,0,0,0.9)] backdrop-blur-xl">
                <div className="flex items-center justify-between border-b border-white/[0.08] pb-3">
                  <div className="flex items-center gap-2">
                    <Minimize2
                      className="size-4 text-violet-300"
                      aria-hidden="true"
                    />
                    <span className="text-xs font-semibold tracking-[0.14em] text-white/70 uppercase">
                      Compressor
                    </span>
                  </div>
                  <span className="rounded-full border border-white/10 bg-white/[0.05] px-2.5 py-1 text-[11px] font-semibold text-white/70 tabular-nums">
                    {quality}%
                  </span>
                </div>

                <div>
                  <label
                    htmlFor="hero-quality-slider"
                    className="mb-2 block text-xs font-medium text-white/75"
                  >
                    Compression quality
                  </label>
                  <input
                    id="hero-quality-slider"
                    type="range"
                    min={10}
                    max={100}
                    value={quality}
                    disabled={
                      isProcessing || selectedFile.file.type === "image/png"
                    }
                    onChange={(e) => setQuality(Number(e.target.value))}
                    aria-label={`Quality: ${quality}%`}
                    className="w-full disabled:cursor-not-allowed disabled:opacity-50"
                  />
                  {selectedFile.file.type === "image/png" ? (
                    <p className="mt-2 text-[11px] leading-relaxed text-amber-200/80">
                      PNG is lossless, so quality does not apply. Convert to JPG
                      or WebP for bigger savings.
                    </p>
                  ) : (
                    <p className="mt-2 text-[11px] leading-relaxed text-faint">
                      Lower quality reduces file size. 75–85% is the sweet spot.
                    </p>
                  )}
                </div>

                <button
                  type="button"
                  onClick={handleCompress}
                  disabled={isProcessing || isLoading}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-accent to-violet px-5 py-3 text-sm font-semibold text-white shadow-[0_14px_34px_-12px_rgba(124,92,255,0.9)] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_20px_44px_-14px_rgba(124,92,255,1)] disabled:translate-y-0 disabled:cursor-not-allowed disabled:opacity-50"
                >
                  {isProcessing ? (
                    <Loader2 className="size-4 animate-spin" aria-hidden="true" />
                  ) : (
                    <Sparkles className="size-4" aria-hidden="true" />
                  )}
                  {output ? "Re-compress image" : "Compress image now"}
                </button>

                {output ? (
                  <button
                    type="button"
                    onClick={() => downloadBlob(output.blob, output.name)}
                    className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-400 px-5 py-3 text-sm font-semibold text-[#04140d] shadow-[0_14px_34px_-12px_rgba(16,185,129,0.8)] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_20px_44px_-14px_rgba(16,185,129,0.9)]"
                  >
                    <Download className="size-4" aria-hidden="true" />
                    Download compressed image
                  </button>
                ) : null}

                {error ? (
                  <p
                    role="alert"
                    className="flex items-start gap-2 rounded-xl border border-rose-400/25 bg-rose-500/10 px-3.5 py-2.5 text-xs text-rose-200"
                  >
                    <AlertCircle
                      className="mt-0.5 size-3.5 shrink-0"
                      aria-hidden="true"
                    />
                    {error}
                  </p>
                ) : null}
              </div>

              {/* More tools */}
              <div className="rounded-3xl border border-white/[0.08] bg-white/[0.025] p-4">
                <div className="mb-3 flex items-center justify-between">
                  <h3 className="text-[10px] font-bold tracking-[0.16em] text-white/45 uppercase">
                    More tools
                  </h3>
                  <Link
                    href="/all-tools"
                    className="text-[11px] font-semibold text-violet-200 transition-colors hover:text-white"
                  >
                    View all 8 →
                  </Link>
                </div>
                <div className="grid gap-2">
                  {moreToolsList.map((t) => {
                    const Icon = t.icon;
                    return (
                      <Link
                        key={t.name}
                        href={t.href}
                        className="group flex items-center justify-between gap-2 rounded-xl border border-white/[0.07] bg-white/[0.02] p-2.5 transition-all hover:border-white/20 hover:bg-white/[0.05]"
                      >
                        <div className="flex min-w-0 items-center gap-2.5">
                          <span
                            className="flex size-8 shrink-0 items-center justify-center rounded-lg text-white ring-1 ring-white/15"
                            style={{
                              backgroundImage: `linear-gradient(135deg, ${t.from}, ${t.to})`,
                            }}
                          >
                            <Icon className="size-4" aria-hidden="true" />
                          </span>
                          <div className="min-w-0 text-left">
                            <p className="truncate text-xs font-semibold text-white/85 transition-colors group-hover:text-white">
                              {t.name}
                            </p>
                            <p className="truncate text-[10px] text-faint">
                              {t.desc}
                            </p>
                          </div>
                        </div>
                        <ArrowRight
                          className="size-3.5 shrink-0 text-white/25 transition-all group-hover:translate-x-0.5 group-hover:text-violet-200"
                          aria-hidden="true"
                        />
                      </Link>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>
      ) : (
        /* Idle dropzone */
        <div
          role="button"
          tabIndex={0}
          onClick={openFilePicker}
          onKeyDown={handleKeyDown}
          onDragEnter={(event) => {
            event.preventDefault();
            setDragActive(true);
          }}
          onDragOver={(event) => event.preventDefault()}
          onDragLeave={() => setDragActive(false)}
          onDrop={handleDrop}
          aria-label="Drag and drop an image here or browse files to compress"
          aria-busy={isLoading}
          className={cn(
            "group relative flex cursor-pointer flex-col items-center overflow-hidden rounded-2xl border border-dashed px-6 py-10 text-center transition-all duration-300 outline-none sm:py-12",
            dragActive
              ? "scale-[1.005] border-violet-400/70 bg-violet-500/[0.08]"
              : "border-white/15 bg-white/[0.02] hover:border-violet-400/50 hover:bg-white/[0.04]"
          )}
        >
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-1/4 top-0 h-32 rounded-full bg-violet-500/15 blur-[60px] transition-opacity duration-300 group-hover:opacity-100"
          />

          {isLoading ? (
            <div className="relative flex flex-col items-center">
              <span className="flex size-16 items-center justify-center rounded-2xl bg-gradient-to-br from-accent to-violet text-white shadow-[0_20px_50px_-16px_rgba(124,92,255,0.9)] ring-1 ring-white/20">
                <Loader2 className="size-7 animate-spin" aria-hidden="true" />
              </span>
              <p className="mt-5 text-lg font-semibold text-white sm:text-xl">
                Loading image…
              </p>
              <p className="mt-1 text-sm text-faint">
                Reading your file locally
              </p>
            </div>
          ) : (
            <div className="relative flex flex-col items-center">
              <span className="flex size-16 items-center justify-center rounded-2xl bg-gradient-to-br from-accent to-violet text-white shadow-[0_20px_50px_-16px_rgba(124,92,255,0.9)] ring-1 ring-white/20 animate-float-soft">
                <Upload className="size-7" aria-hidden="true" />
              </span>
              <p className="mt-5 text-lg font-semibold text-white sm:text-xl">
                Drag &amp; drop your image here
              </p>
              <p className="mt-1 text-sm text-faint">or choose a file below</p>
              <span className="mt-5 inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-accent to-violet px-5 py-3 text-sm font-semibold text-white shadow-[0_14px_34px_-12px_rgba(124,92,255,0.9)] transition-all duration-200 group-hover:-translate-y-0.5 group-hover:shadow-[0_20px_44px_-14px_rgba(124,92,255,1)]">
                <Upload className="size-4" aria-hidden="true" />
                Choose file
              </span>
              <p className="mt-4 text-[11px] text-faint">
                Supports {siteConfig.formats.join(", ")} · Max size 30 MB
              </p>
            </div>
          )}
        </div>
      )}

      {/* Hidden input */}
      <input
        ref={inputRef}
        type="file"
        accept={ACCEPTED_IMAGE_TYPES.join(",")}
        className="hidden"
        onChange={(event) => {
          void acceptFile(event.target.files?.[0]);
          event.target.value = "";
        }}
      />

      {/* Supported formats */}
      <ul className="mt-4 flex flex-wrap items-center justify-center gap-2">
        {siteConfig.formats.map((format) => (
          <li
            key={format}
            className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-[10px] font-semibold tracking-[0.12em] text-white/50 uppercase"
          >
            {format}
          </li>
        ))}
        <li className="inline-flex items-center gap-1.5 px-2 text-[10px] text-faint">
          <span
            aria-hidden="true"
            className="size-1.5 rounded-full bg-emerald-400"
          />
          Processed on your device
        </li>
      </ul>

      {error && !selectedFile ? (
        <p
          role="alert"
          className="mx-auto mt-3 flex max-w-xl items-center justify-center gap-2 rounded-xl border border-rose-400/25 bg-rose-500/10 px-4 py-2.5 text-sm text-rose-200"
        >
          <AlertCircle className="size-4 shrink-0" aria-hidden="true" />
          {error}
        </p>
      ) : null}
    </div>
  );
}
