"use client";

import { useEffect, useRef, useSyncExternalStore } from "react";
import { FlipHorizontal, FlipVertical, RotateCw } from "lucide-react";
import { ToolWorkspace, type WorkspaceApi } from "@/components/tools/tool-workspace";
import {
  ACCEPTED_IMAGE_TYPES,
  canvasToBlob,
  createOutput,
  drawImageToCanvas,
  extForMime,
  fitToCanvasLimit,
  formatBytes,
  loadImageFromUrl,
  withExtension,
} from "@/lib/image/processing";
import { cn } from "@/lib/utils";

type Transform = {
  /** Cumulative rotation in degrees. */
  rotate: 0 | 90 | 180 | 270;
  flipX: boolean;
  flipY: boolean;
};

const DEFAULT_TRANSFORM: Transform = { rotate: 0, flipX: false, flipY: false };

/**
 * Transform state lives in a tiny external store so the preview (left
 * column) and the controls (right column) can share it, and so it can
 * be reset whenever a different image is chosen.
 */
let transformState: Transform = DEFAULT_TRANSFORM;
const listeners = new Set<() => void>();

function notify() {
  for (const listener of listeners) listener();
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

const getTransform = () => transformState;

function updateTransform(patch: Partial<Transform>) {
  transformState = { ...transformState, ...patch };
  notify();
}

function resetTransform() {
  transformState = DEFAULT_TRANSFORM;
  notify();
}

/** Image Rotator: rotate 90°/180°/270° and flip horizontally or
 * vertically, with a live canvas preview and full-resolution output.
 */
export function ImageRotatorTool() {
  return (
    <ToolWorkspace
      accept={ACCEPTED_IMAGE_TYPES}
      formatsLabel="JPG, PNG, WebP"
      renderPreview={(api) => <RotatorPreview api={api} />}
    >
      {(api) => <RotatorControls api={api} />}
    </ToolWorkspace>
  );
}

/** Live-transformed preview drawn onto a display-sized canvas. */
function RotatorPreview({ api }: { api: WorkspaceApi }) {
  const transform = useSyncExternalStore(subscribe, getTransform);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  // Reset the transform whenever a different image is loaded.
  useEffect(() => {
    resetTransform();
  }, [api.image.url]);

  useEffect(() => {
    let cancelled = false;
    const draw = async () => {
      try {
        const img = await loadImageFromUrl(api.image.url);
        if (cancelled) return;
        const fitted = drawImageToCanvas(img, transform);
        const canvas = canvasRef.current;
        if (!canvas) return;
        const maxSide = 640;
        const scale = Math.min(1, maxSide / Math.max(fitted.width, fitted.height));
        canvas.width = Math.max(1, Math.round(fitted.width * scale));
        canvas.height = Math.max(1, Math.round(fitted.height * scale));
        const ctx = canvas.getContext("2d");
        ctx?.drawImage(fitted, 0, 0, canvas.width, canvas.height);
      } catch {
        // Non-fatal: the apply path surfaces real errors.
      }
    };
    void draw();
    return () => {
      cancelled = true;
    };
  }, [api.image.url, transform]);

  return (
    <canvas
      ref={canvasRef}
      aria-label="Rotated preview"
      className="max-h-[420px] w-auto max-w-full rounded-lg shadow-sm"
    />
  );
}

function RotatorControls({ api }: { api: WorkspaceApi }) {
  const transform = useSyncExternalStore(subscribe, getTransform);

  const apply = async () => {
    const { image, setProcessing, setOutput, setError } = api;
    setProcessing(true);
    setError(null);
    try {
      const img = await loadImageFromUrl(image.url);
      const fitted = fitToCanvasLimit(image.width, image.height);
      const canvas = drawImageToCanvas(img, transform);
      const blob = await canvasToBlob(
        canvas,
        image.file.type as "image/jpeg" | "image/png" | "image/webp"
      );
      const output = await createOutput(
        blob,
        withExtension(image.file.name, extForMime(image.file.type)),
        canvas.width,
        canvas.height
      );
      const limitNote = fitted.limited
        ? ` · Scaled to ${canvas.width} × ${canvas.height} px to stay within browser canvas limits`
        : "";
      setOutput(
        output,
        `${formatBytes(blob.size)} · ${canvas.width} × ${canvas.height} px${limitNote}`
      );
    } catch (processError) {
      setError(
        processError instanceof Error
          ? processError.message
          : "Could not process the image. Please try again."
      );
    } finally {
      setProcessing(false);
    }
  };

  return (
    <>
      <p className="rounded-xl border border-white/[0.08] bg-white/[0.03] px-3.5 py-2.5 text-sm leading-relaxed text-muted">
        The preview updates as you rotate and flip. Rotations apply
        clockwise.
      </p>
      <div className="grid grid-cols-2 gap-2">
        {[90, 180, 270].map((degrees) => (
          <button
            key={degrees}
            type="button"
            disabled={api.isProcessing}
            onClick={() =>
              updateTransform({
                rotate: (((transform.rotate + degrees) % 360) as Transform["rotate"]),
              })
            }
            className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/10 bg-white/[0.04] px-3 py-2.5 text-sm font-medium text-white/70 shadow-sm transition-colors hover:border-white/25 hover:text-white disabled:cursor-not-allowed disabled:opacity-50"
          >
            <RotateCw
              className={cn("size-4", degrees === 180 && "-scale-x-100")}
              aria-hidden="true"
            />
            {degrees}°
          </button>
        ))}
      </div>
      <div className="grid grid-cols-2 gap-2">
        <button
          type="button"
          disabled={api.isProcessing}
          aria-pressed={transform.flipX}
          onClick={() => updateTransform({ flipX: !transform.flipX })}
          className={cn(
            "inline-flex items-center justify-center gap-2 rounded-xl border px-3 py-2.5 text-sm font-medium shadow-sm transition-colors disabled:cursor-not-allowed disabled:opacity-50",
            transform.flipX
              ? "border-violet-400/40 bg-violet-500/15 text-white"
              : "border-white/10 bg-white/[0.04] text-white/70 hover:border-white/25 hover:text-white"
          )}
        >
          <FlipHorizontal className="size-4" aria-hidden="true" />
          Flip H
        </button>
        <button
          type="button"
          disabled={api.isProcessing}
          aria-pressed={transform.flipY}
          onClick={() => updateTransform({ flipY: !transform.flipY })}
          className={cn(
            "inline-flex items-center justify-center gap-2 rounded-xl border px-3 py-2.5 text-sm font-medium shadow-sm transition-colors disabled:cursor-not-allowed disabled:opacity-50",
            transform.flipY
              ? "border-violet-400/40 bg-violet-500/15 text-white"
              : "border-white/10 bg-white/[0.04] text-white/70 hover:border-white/25 hover:text-white"
          )}
        >
          <FlipVertical className="size-4" aria-hidden="true" />
          Flip V
        </button>
      </div>
      <button
        type="button"
        onClick={apply}
        disabled={api.isProcessing}
        style={{
          backgroundImage:
            "linear-gradient(135deg, var(--tool-from, #7C5CFF), var(--tool-to, #A855F7))",
        }}
        className="inline-flex w-full items-center justify-center gap-2 rounded-xl px-5 py-2.5 text-sm font-semibold text-white shadow-[0_14px_34px_-14px_rgba(124,92,255,0.9)] transition-all duration-200 hover:-translate-y-0.5 disabled:cursor-not-allowed disabled:opacity-50"
      >
        <RotateCw className="size-4" aria-hidden="true" />
        Apply rotation
      </button>
    </>
  );
}
