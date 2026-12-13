"use client";

import {
  useCallback,
  useEffect,
  useRef,
  type ReactNode,
  type RefObject,
} from "react";
import { cn } from "@/lib/utils";

export type TiltLayerConfig = {
  /** Maximum rotation on the X axis, in degrees. */
  maxRotateX?: number;
  /** Maximum rotation on the Y axis, in degrees. */
  maxRotateY?: number;
  /** Maximum horizontal travel, in pixels. */
  maxTranslateX?: number;
  /** Maximum vertical travel, in pixels. */
  maxTranslateY?: number;
  /** Scale applied while the pointer is inside the scene. */
  hoverScale?: number;
  /** Depth applied while the pointer is inside the scene, in pixels. */
  hoverTranslateZ?: number;
};

type SpringValue = {
  value: number;
  velocity: number;
  target: number;
};

type LayerState = {
  rotateX: SpringValue;
  rotateY: SpringValue;
  translateX: SpringValue;
  translateY: SpringValue;
  scale: SpringValue;
  translateZ: SpringValue;
};

type TiltScene = {
  sceneRef: RefObject<HTMLDivElement | null>;
  registerLayer: (index: number) => (node: HTMLDivElement | null) => void;
};

const STIFFNESS = 95;
const DAMPING = 17;
const MASS = 1;
const SETTLE_DISTANCE = 0.005;
const SETTLE_VELOCITY = 0.005;

function spring(value = 0): SpringValue {
  return { value, velocity: 0, target: value };
}

function createLayerState(): LayerState {
  return {
    rotateX: spring(),
    rotateY: spring(),
    translateX: spring(),
    translateY: spring(),
    scale: spring(1),
    translateZ: spring(),
  };
}

function clamp(value: number, min: number, max: number) {
  return Math.min(max, Math.max(min, value));
}

/**
 * Semi-implicit spring integration. Returns true once the value has settled
 * on its target so the render loop can stop completely when idle.
 */
function advance(value: SpringValue, delta: number) {
  const force = (value.target - value.value) * STIFFNESS;
  const damping = value.velocity * DAMPING;
  value.velocity += ((force - damping) / MASS) * delta;
  value.value += value.velocity * delta;

  if (
    Math.abs(value.target - value.value) < SETTLE_DISTANCE &&
    Math.abs(value.velocity) < SETTLE_VELOCITY
  ) {
    value.value = value.target;
    value.velocity = 0;
    return true;
  }

  return false;
}

/**
 * Tracks the pointer inside a scene and drives one or more layers with a
 * spring. Each layer receives its own config, so a foreground card can move
 * further and faster than a background card while sharing the same pointer
 * position.
 *
 * Values are written straight to the DOM inside a requestAnimationFrame loop,
 * so React never re-renders while the pointer moves.
 */
export function useTiltScene(
  layers: readonly TiltLayerConfig[]
): TiltScene {
  const sceneRef = useRef<HTMLDivElement>(null);
  const layerRefs = useRef<Array<HTMLDivElement | null>>([]);

  const registerLayer = useCallback(
    (index: number) => (node: HTMLDivElement | null) => {
      layerRefs.current[index] = node;
    },
    []
  );

  useEffect(() => {
    const scene = sceneRef.current;
    if (!scene) return;

    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    let reducedMotion = motionQuery.matches;
    let hovering = false;
    let frame = 0;
    let lastTime = 0;

    const states = layers.map(createLayerState);

    const setTargets = (nx: number, ny: number, active: boolean) => {
      states.forEach((state, index) => {
        const config = layers[index] ?? {};

        state.rotateX.target = active ? -ny * (config.maxRotateX ?? 8) : 0;
        state.rotateY.target = active ? nx * (config.maxRotateY ?? 8) : 0;
        state.translateX.target = active ? nx * (config.maxTranslateX ?? 10) : 0;
        state.translateY.target = active ? ny * (config.maxTranslateY ?? 10) : 0;
        state.scale.target = active ? (config.hoverScale ?? 1) : 1;
        state.translateZ.target = active
          ? (config.hoverTranslateZ ?? 0)
          : 0;
      });
    };

    const writeLayer = (index: number) => {
      const element = layerRefs.current[index];
      if (!element) return;

      const state = states[index];
      if (!state) return;

      element.style.transform = [
        `translate3d(${state.translateX.value.toFixed(2)}px, ${state.translateY.value.toFixed(2)}px, ${state.translateZ.value.toFixed(2)}px)`,
        `rotateX(${state.rotateX.value.toFixed(3)}deg)`,
        `rotateY(${state.rotateY.value.toFixed(3)}deg)`,
        `scale(${state.scale.value.toFixed(4)})`,
      ].join(" ");
    };

    const clearLayers = () => {
      states.forEach((_, index) => {
        const element = layerRefs.current[index];
        if (element) element.style.transform = "";
      });
    };

    const stop = () => {
      if (frame) window.cancelAnimationFrame(frame);
      frame = 0;
      lastTime = 0;
    };

    const tick = (time: number) => {
      const delta = lastTime
        ? Math.min((time - lastTime) / 1000, 1 / 30)
        : 1 / 60;
      lastTime = time;

      let moving = false;

      states.forEach((state, index) => {
        const values = [
          state.rotateX,
          state.rotateY,
          state.translateX,
          state.translateY,
          state.scale,
          state.translateZ,
        ];

        for (const value of values) {
          if (!advance(value, delta)) moving = true;
        }

        writeLayer(index);
      });

      if (moving) {
        frame = window.requestAnimationFrame(tick);
      } else {
        frame = 0;
        lastTime = 0;

        if (!hovering) {
          states.forEach((_, index) => {
            const element = layerRefs.current[index];
            if (element) element.style.transform = "";
          });
        }
      }
    };

    const start = () => {
      if (reducedMotion || frame) return;
      lastTime = 0;
      frame = window.requestAnimationFrame(tick);
    };

    const trackPointer = (event: PointerEvent) => {
      if (reducedMotion || event.pointerType === "touch") return;

      const rect = scene.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) return;

      const nx = clamp(((event.clientX - rect.left) / rect.width) * 2 - 1, -1, 1);
      const ny = clamp(((event.clientY - rect.top) / rect.height) * 2 - 1, -1, 1);

      hovering = true;
      setTargets(nx, ny, true);
      start();
    };

    const onPointerLeave = () => {
      if (reducedMotion) return;
      hovering = false;
      setTargets(0, 0, false);
      start();
    };

    const onMotionChange = (event: MediaQueryListEvent) => {
      reducedMotion = event.matches;
      if (reducedMotion) {
        stop();
        hovering = false;
        setTargets(0, 0, false);
        clearLayers();
      }
    };

    scene.addEventListener("pointerenter", trackPointer);
    scene.addEventListener("pointermove", trackPointer, { passive: true });
    scene.addEventListener("pointerleave", onPointerLeave);
    scene.addEventListener("pointercancel", onPointerLeave);
    motionQuery.addEventListener("change", onMotionChange);

    return () => {
      stop();
      clearLayers();
      scene.removeEventListener("pointerenter", trackPointer);
      scene.removeEventListener("pointermove", trackPointer);
      scene.removeEventListener("pointerleave", onPointerLeave);
      scene.removeEventListener("pointercancel", onPointerLeave);
      motionQuery.removeEventListener("change", onMotionChange);
    };
  }, [layers]);

  return { sceneRef, registerLayer };
}

type Tilt3DProps = {
  children: ReactNode;
  className?: string;
  /** Layer 0 is the content; layer 1 is the optional glow. */
  layers: readonly TiltLayerConfig[];
  perspective?: number;
  glowClassName?: string;
  floatOnTouch?: boolean;
};

/**
 * Single-card 3D tilt surface used by the hero artwork. The glow is its own
 * parallax layer so it drifts against the card and sells the depth.
 */
export function Tilt3D({
  children,
  className,
  layers,
  perspective = 1200,
  glowClassName,
  floatOnTouch = false,
}: Tilt3DProps) {
  const { sceneRef, registerLayer } = useTiltScene(layers);

  return (
    <div className={cn("group relative", className)}>
      <div
        ref={sceneRef}
        className="relative [transform-style:preserve-3d]"
        style={{ perspective: `${perspective}px` }}
      >
        {glowClassName ? (
          <div
            ref={registerLayer(1)}
            aria-hidden="true"
            className={cn(
              "pointer-events-none absolute opacity-60 transition-opacity duration-500 group-hover:opacity-95 [transform-style:preserve-3d] will-change-transform",
              glowClassName
            )}
          />
        ) : null}

        <div
          ref={registerLayer(0)}
          className="relative [transform-style:preserve-3d] [backface-visibility:hidden] will-change-transform"
        >
          <div className={floatOnTouch ? "tilt-float" : undefined}>
            {children}
          </div>
        </div>
      </div>
    </div>
  );
}
