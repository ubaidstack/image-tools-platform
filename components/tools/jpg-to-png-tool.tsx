"use client";

import { Replace } from "lucide-react";
import { ToolWorkspace, type WorkspaceApi } from "@/components/tools/tool-workspace";
import {
  canvasToBlob,
  createOutput,
  drawImageRegion,
  fitToCanvasLimit,
  formatBytes,
  loadImageFromUrl,
  withExtension,
} from "@/lib/image/processing";

const ACCEPT = ["image/jpeg"] as const;

/** JPG to PNG: re-encodes a JPEG as a lossless PNG, fully in-browser. */
export function JpgToPngTool() {
  const convert = async (api: WorkspaceApi) => {
    const { image, setProcessing, setOutput, setError } = api;
    setProcessing(true);
    setError(null);
    try {
      const img = await loadImageFromUrl(image.url);
      const fitted = fitToCanvasLimit(img.naturalWidth, img.naturalHeight);
      const canvas = drawImageRegion(img, {
        width: fitted.width,
        height: fitted.height,
      });
      const blob = await canvasToBlob(canvas, "image/png");
      const output = await createOutput(
        blob,
        withExtension(image.file.name, "png"),
        canvas.width,
        canvas.height
      );
      const delta = blob.size - image.file.size;
      const sizeNote =
        delta > 0
          ? `${formatBytes(image.file.size)} → ${formatBytes(blob.size)} · PNG files are usually larger than JPG`
          : `${formatBytes(image.file.size)} → ${formatBytes(blob.size)}`;
      const limitNote = fitted.limited
        ? ` · Scaled down to ${canvas.width} × ${canvas.height} px to stay within browser canvas limits`
        : "";
      setOutput(output, `${sizeNote}${limitNote}`);
    } catch (processError) {
      setError(
        processError instanceof Error
          ? processError.message
          : "Conversion failed. Please try again."
      );
    } finally {
      setProcessing(false);
    }
  };

  return (
    <ToolWorkspace accept={ACCEPT} formatsLabel="JPG">
      {(api) => (
        <>
          <p className="rounded-xl border border-white/[0.08] bg-white/[0.03] px-3.5 py-2.5 text-sm leading-relaxed text-muted">
            Convert your JPG photo into a high-quality PNG. The output keeps
            the original dimensions.
          </p>
          <button
            type="button"
            onClick={() => convert(api)}
            disabled={api.isProcessing}
            className="inline-flex w-full items-center justify-center gap-2 rounded-xl px-5 py-2.5 text-sm font-semibold text-white shadow-[0_14px_34px_-14px_rgba(124,92,255,0.9)] transition-all duration-200 hover:-translate-y-0.5 disabled:cursor-not-allowed disabled:opacity-50"
            style={{
              backgroundImage:
                "linear-gradient(135deg, var(--tool-from, #7C5CFF), var(--tool-to, #A855F7))",
            }}
          >
            <Replace className="size-4" aria-hidden="true" />
            Convert to PNG
          </button>
        </>
      )}
    </ToolWorkspace>
  );
}
