"use client";

import { useRef, useState, type DragEvent, type KeyboardEvent } from "react";
import { AlertCircle, ShieldCheck, Upload } from "lucide-react";
import { cn } from "@/lib/utils";

type DropzoneProps = {
  /** Space-separated MIME types accepted, e.g. "image/jpeg,image/png". */
  accept: string;
  /** Human-readable format list shown under the dropzone. */
  formatsLabel: string;
  /** Max size shown under the dropzone, e.g. "30 MB". */
  maxSizeLabel: string;
  onFileAccepted: (file: File) => void;
  /** Shown when validation fails (unsupported type, too large…). */
  error?: string | null;
};

/**
 * Drag-and-drop upload card for tool workspaces. The whole card is a
 * single keyboard-accessible control, matching the hero upload style.
 */
export function Dropzone({
  accept,
  formatsLabel,
  maxSizeLabel,
  onFileAccepted,
  error,
}: DropzoneProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [dragActive, setDragActive] = useState(false);

  const openFilePicker = () => {
    inputRef.current?.click();
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      openFilePicker();
    }
  };

  const handleDrop = (event: DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    setDragActive(false);
    const file = event.dataTransfer.files?.[0];
    if (file) onFileAccepted(file);
  };

  return (
    <div className="w-full">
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
        aria-label="Drag and drop an image here or browse files"
        className={cn(
          "group relative flex cursor-pointer flex-col items-center overflow-hidden rounded-3xl border-2 border-dashed bg-[linear-gradient(160deg,rgba(255,255,255,0.035),rgba(255,255,255,0.01))] px-6 py-12 text-center transition-all duration-300 outline-none sm:py-16",
          dragActive
            ? "scale-[1.005] border-violet-400/70 bg-violet-500/[0.08]"
            : "border-white/12 hover:border-white/25 hover:bg-white/[0.035]"
        )}
      >
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-1/4 top-0 h-40 rounded-full bg-violet-500/10 blur-[70px] transition-opacity duration-300 group-hover:opacity-100"
        />

        <span
          className="relative flex size-16 items-center justify-center rounded-2xl text-white ring-1 ring-white/20 animate-float-soft"
          style={{
            backgroundImage:
              "linear-gradient(140deg, var(--tool-from, #7C5CFF), var(--tool-to, #A855F7))",
            boxShadow: "0 20px 50px -16px var(--tool-accent, #7C5CFF)",
          }}
        >
          <Upload className="size-7" aria-hidden="true" />
        </span>

        <p className="relative mt-5 text-lg font-semibold text-white sm:text-xl">
          Drag &amp; drop your image here
        </p>
        <p className="relative mt-1 text-sm text-faint">
          or choose a file from your device
        </p>

        <span
          className="relative mt-5 inline-flex items-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold text-white shadow-[0_14px_34px_-12px_rgba(124,92,255,0.9)] transition-all duration-200 group-hover:-translate-y-0.5"
          style={{
            backgroundImage:
              "linear-gradient(135deg, var(--tool-from, #7C5CFF), var(--tool-to, #A855F7))",
          }}
        >
          <Upload className="size-4" aria-hidden="true" />
          Browse files
        </span>

        <div className="relative mt-5 flex flex-wrap items-center justify-center gap-2">
          <span className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-[10px] font-semibold tracking-[0.12em] text-white/50 uppercase">
            {formatsLabel}
          </span>
          <span className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-[10px] font-semibold tracking-[0.12em] text-white/50 uppercase">
            Up to {maxSizeLabel}
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/15 bg-emerald-400/[0.06] px-3 py-1 text-[10px] font-semibold text-emerald-300/90">
            <ShieldCheck className="size-3" aria-hidden="true" />
            Local processing
          </span>
        </div>
      </div>

      <input
        ref={inputRef}
        type="file"
        accept={accept}
        className="hidden"
        onChange={(event) => {
          const file = event.target.files?.[0];
          if (file) onFileAccepted(file);
          event.target.value = "";
        }}
      />

      {error ? (
        <p
          role="alert"
          className="mx-auto mt-4 flex max-w-xl items-center justify-center gap-2 rounded-xl border border-rose-400/25 bg-rose-500/10 px-4 py-2.5 text-sm text-rose-200"
        >
          <AlertCircle className="size-4 shrink-0" aria-hidden="true" />
          {error}
        </p>
      ) : null}
    </div>
  );
}
