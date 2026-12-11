"use client";

import {
  useRef,
  useState,
  type KeyboardEvent,
  type PointerEvent,
  type ReactNode,
} from "react";
import { CheckCircle2, Move, ShieldCheck } from "lucide-react";
import { PhotoScene } from "@/components/illustrations/photo-scene";
import { cn } from "@/lib/utils";

function clamp(value: number, min: number, max: number) {
  return Math.min(max, Math.max(min, value));
}

type DraggableCardProps = {
  children: ReactNode;
  className?: string;
  label: string;
  /** Maximum travel from the resting position, in pixels. */
  limitX: number;
  limitY: number;
};

/**
 * Pointer- and keyboard-draggable wrapper for the decorative illustration
 * cards. Offset is clamped so the cards stay near the stack, and it resets
 * on double-click, Home or Escape.
 */
function DraggableCard({
  children,
  className,
  label,
  limitX,
  limitY,
}: DraggableCardProps) {
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const [dragging, setDragging] = useState(false);
  const drag = useRef<{
    id: number;
    startX: number;
    startY: number;
    baseX: number;
    baseY: number;
  } | null>(null);

  const reset = () => setOffset({ x: 0, y: 0 });

  const handlePointerDown = (event: PointerEvent<HTMLDivElement>) => {
    if (event.button !== 0) return;
    event.preventDefault();
    event.currentTarget.focus({ preventScroll: true });
    try {
      event.currentTarget.setPointerCapture(event.pointerId);
    } catch {
      // Capture is a convenience; dragging still works without it.
    }
    drag.current = {
      id: event.pointerId,
      startX: event.clientX,
      startY: event.clientY,
      baseX: offset.x,
      baseY: offset.y,
    };
    setDragging(true);
  };

  const handlePointerMove = (event: PointerEvent<HTMLDivElement>) => {
    const state = drag.current;
    if (!state || state.id !== event.pointerId) return;

    setOffset({
      x: clamp(state.baseX + event.clientX - state.startX, -limitX, limitX),
      y: clamp(state.baseY + event.clientY - state.startY, -limitY, limitY),
    });
  };

  const endDrag = (event: PointerEvent<HTMLDivElement>) => {
    if (drag.current?.id !== event.pointerId) return;
    drag.current = null;
    setDragging(false);
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === "Escape" || event.key === "Home") {
      event.preventDefault();
      reset();
      return;
    }

    const step = event.shiftKey ? 24 : 8;
    let dx = 0;
    let dy = 0;

    if (event.key === "ArrowLeft") dx = -step;
    else if (event.key === "ArrowRight") dx = step;
    else if (event.key === "ArrowUp") dy = -step;
    else if (event.key === "ArrowDown") dy = step;
    else return;

    event.preventDefault();
    setOffset((current) => ({
      x: clamp(current.x + dx, -limitX, limitX),
      y: clamp(current.y + dy, -limitY, limitY),
    }));
  };

  return (
    <div
      role="group"
      tabIndex={0}
      aria-label={`${label}. Drag, or use the arrow keys to move. Double-click or press Escape to reset.`}
      title="Drag to move — double-click to reset"
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={endDrag}
      onPointerCancel={endDrag}
      onDoubleClick={reset}
      onKeyDown={handleKeyDown}
      className={cn(
        "absolute cursor-grab touch-none select-none transition-[transform] duration-200 ease-out outline-none focus-visible:ring-2 focus-visible:ring-violet-400/70 focus-visible:ring-offset-2 focus-visible:ring-offset-[#0b0718] active:cursor-grabbing",
        dragging && "z-40 transition-none",
        className
      )}
      style={{ transform: `translate3d(${offset.x}px, ${offset.y}px, 0)` }}
    >
      {children}
    </div>
  );
}

/**
 * Layered photo/output illustration for the features panel. Both cards can
 * be dragged around with a mouse, pen, touch or the arrow keys.
 */
export function FeatureStack() {
  return (
    <div className="relative mx-auto w-full max-w-[460px]">
      <div className="relative h-[300px] w-full sm:h-[340px]">
        <div
          aria-hidden="true"
          className="absolute top-1/2 left-1/2 size-56 -translate-x-1/2 -translate-y-1/2 rounded-full bg-violet-500/25 blur-[70px]"
        />

        <DraggableCard
          label="Photo preview card"
          limitX={60}
          limitY={50}
          className="top-8 left-0 z-10 w-[58%]"
        >
          <div className="h-44 w-full rotate-[-12deg] overflow-hidden rounded-2xl border border-white/15 bg-white/[0.06] p-1.5 shadow-[0_30px_60px_-30px_rgba(0,0,0,0.9)] backdrop-blur sm:h-52">
            <div className="h-full overflow-hidden rounded-xl">
              <PhotoScene
                idPrefix="feature-a"
                className="h-full w-full object-cover"
              />
            </div>
          </div>
          <div className="absolute -bottom-5 -left-3 rounded-xl border border-white/12 bg-[#120B27]/90 px-3 py-2 text-[10px] font-semibold text-white/75 shadow-xl backdrop-blur sm:text-xs">
            100% local
          </div>
        </DraggableCard>

        <DraggableCard
          label="Optimized output card"
          limitX={45}
          limitY={50}
          className="top-4 right-0 z-20 w-[58%]"
        >
          <div className="h-48 w-full rotate-[8deg] overflow-hidden rounded-2xl border border-white/15 bg-white/[0.06] p-1.5 shadow-[0_30px_60px_-30px_rgba(0,0,0,0.9)] backdrop-blur sm:h-56">
            <div className="flex h-full flex-col justify-between rounded-xl border border-white/10 bg-[linear-gradient(145deg,#221046,#0b0718)] p-4">
              <div className="flex items-center justify-between">
                <span className="rounded-full border border-white/10 bg-white/[0.05] px-2 py-1 text-[9px] font-semibold tracking-[0.14em] text-white/60 uppercase">
                  Optimized
                </span>
                <span className="text-[10px] font-semibold text-emerald-300">
                  −82%
                </span>
              </div>
              <div>
                <p className="text-[10px] tracking-[0.14em] text-white/40 uppercase">
                  output.webp
                </p>
                <p className="mt-1 text-sm font-semibold text-white">216 KB</p>
                <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-white/10">
                  <div className="h-full w-1/5 rounded-full bg-gradient-to-r from-emerald-400 to-teal-300" />
                </div>
              </div>
            </div>
          </div>
          <div className="absolute top-1/2 -right-3 -translate-y-1/2 rounded-xl border border-white/12 bg-[#120B27]/90 px-3 py-2 text-[10px] font-semibold text-white/75 shadow-xl backdrop-blur sm:text-xs">
            No uploads
          </div>
        </DraggableCard>

        {/* Shield badge */}
        <div className="absolute bottom-0 left-1/2 z-30 -translate-x-1/2">
          <span className="absolute inset-0 -m-6 rounded-full border border-white/10" />
          <span className="absolute inset-0 -m-12 rounded-full border border-white/[0.06]" />
          <span className="relative flex size-24 items-center justify-center rounded-[1.75rem] bg-[linear-gradient(145deg,#A78BFA,#7C5CFF_45%,#4F8CFF)] text-white shadow-[0_24px_60px_-18px_rgba(124,92,255,0.9)] ring-1 ring-white/30">
            <ShieldCheck className="size-11" aria-hidden="true" />
          </span>
          <span className="absolute -right-1 -bottom-1 flex size-8 items-center justify-center rounded-full border border-emerald-300/30 bg-emerald-400 text-[#042018] shadow-lg">
            <CheckCircle2 className="size-4" aria-hidden="true" />
          </span>
        </div>
      </div>

      <p className="mt-2 flex items-center justify-center gap-1.5 text-[10px] font-medium tracking-[0.12em] text-white/35 uppercase">
        <Move className="size-3" aria-hidden="true" />
        Drag the cards to move them
      </p>
    </div>
  );
}
