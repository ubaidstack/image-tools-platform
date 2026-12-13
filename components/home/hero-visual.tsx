import {
  Crop,
  Image as ImageIcon,
  Sparkles,
  TrendingDown,
  Wand2,
  Zap,
} from "lucide-react";
import { PhotoScene } from "@/components/illustrations/photo-scene";
import { ImageSlot } from "@/components/media/image-slot";
import {
  Tilt3D,
  type TiltLayerConfig,
} from "@/components/motion/tilt-scene";

const heroTiltLayers = [
  {
    maxRotateX: 8,
    maxRotateY: 11,
    maxTranslateX: 12,
    maxTranslateY: 9,
    hoverScale: 1.015,
    hoverTranslateZ: 18,
  },
  {
    maxRotateX: 3,
    maxRotateY: 4,
    maxTranslateX: -9,
    maxTranslateY: -7,
    hoverScale: 1.02,
    hoverTranslateZ: -8,
  },
] as const satisfies readonly TiltLayerConfig[];

/**
 * Hero artwork: a floating photo card, gradient orbit, tool chips and a
 * hand-written quality note. The photo card is a spring-driven 3D surface
 * that follows the pointer, with a counter-moving glow for depth.
 */
export function HeroVisual() {
  return (
    <div className="relative mx-auto mt-6 w-full max-w-[34rem] sm:mt-10 lg:mt-0 lg:max-w-[36rem]">
      {/* Orbit rings and ambient glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 flex items-center justify-center"
      >
        <div className="size-[19rem] rounded-full border border-white/[0.08] sm:size-[24rem]" />
        <div className="absolute size-[25rem] rounded-full border border-white/[0.045] sm:size-[31rem]" />
        <div className="absolute size-[18rem] rounded-full bg-accent/25 blur-[90px] sm:size-[22rem]" />
      </div>

      {/* Gradient swoosh wrapping the card */}
      <svg
        aria-hidden="true"
        viewBox="0 0 600 520"
        fill="none"
        className="pointer-events-none absolute inset-0 h-full w-full"
      >
        <defs>
          <linearGradient
            id="hero-swoosh"
            x1="120"
            y1="450"
            x2="520"
            y2="110"
            gradientUnits="userSpaceOnUse"
          >
            <stop stopColor="#7C5CFF" stopOpacity=".15" />
            <stop offset=".45" stopColor="#A78BFA" />
            <stop offset="1" stopColor="#60A5FA" stopOpacity=".9" />
          </linearGradient>
        </defs>
        <path
          d="M86 448c86 70 224 48 326-40 60-52 94-124 104-206"
          stroke="url(#hero-swoosh)"
          strokeWidth="3"
          strokeLinecap="round"
        />
        <path
          d="m506 218 13-18 7 21"
          stroke="#93C5FD"
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>

      {/* Main photo card — interactive 3D surface */}
      <Tilt3D
        className="relative z-10 mx-auto w-[84%] sm:w-[80%]"
        layers={heroTiltLayers}
        perspective={1300}
        glowClassName="-inset-6 rounded-[3rem] bg-[radial-gradient(circle_at_32%_22%,rgba(139,92,246,0.5),rgba(96,165,250,0.18)_48%,transparent_72%)] blur-2xl"
        floatOnTouch
      >
        <div className="rotate-[-5deg]">
          <div className="rounded-[2rem] border border-white/25 bg-white/[0.09] p-2 shadow-[0_60px_120px_-40px_rgba(124,92,255,0.75)] backdrop-blur-xl">
            <div className="overflow-hidden rounded-[1.55rem] border border-white/10 bg-[#0a0616]">
              <div className="relative aspect-[4/3]">
                <ImageSlot
                  src="/images/fixshrink/hero-visual.png"
                  alt="Mountain lake photo preview"
                  sizes="(min-width: 1024px) 34rem, 84vw"
                  loading="eager"
                  fetchPriority="high"
                  fallback={
                    <PhotoScene idPrefix="hero" className="h-full w-full" />
                  }
                />
                <span className="absolute top-3 left-3 inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-black/35 px-2.5 py-1 text-[10px] font-medium text-white/80 backdrop-blur">
                  <span
                    aria-hidden="true"
                    className="size-1.5 rounded-full bg-emerald-400"
                  />
                  Optimized preview
                </span>
              </div>
              <div className="flex items-center justify-between gap-3 border-t border-white/[0.08] bg-[#0a0616] px-3 py-3 sm:px-4">
                <div className="min-w-0">
                  <p className="truncate text-[9px] font-medium tracking-[0.2em] text-white/35 uppercase">
                    mountain-lake.jpg
                  </p>
                  <p className="mt-1 text-xs font-semibold text-white sm:text-sm">
                    2.4 MB <span className="text-white/30">→</span>{" "}
                    <span className="text-emerald-300">420 KB</span>
                  </p>
                </div>
                <span className="inline-flex shrink-0 items-center gap-1 rounded-full border border-emerald-400/25 bg-emerald-400/10 px-2.5 py-1 text-[10px] font-bold text-emerald-300">
                  <TrendingDown className="size-3" aria-hidden="true" />
                  82%
                </span>
              </div>
            </div>
          </div>
        </div>
      </Tilt3D>

      {/* Floating tool chip — top left */}
      <div className="absolute top-4 -left-1 z-20 animate-float-soft sm:top-8 sm:left-0">
        <span
          className="flex size-12 items-center justify-center rounded-2xl text-white shadow-[0_18px_40px_-14px_rgba(124,92,255,0.9)] ring-1 ring-white/25 sm:size-14"
          style={{
            backgroundImage: "linear-gradient(135deg, #8B5CF6, #6D5CFF)",
          }}
        >
          <ImageIcon className="size-5 sm:size-6" aria-hidden="true" />
        </span>
      </div>

      {/* Floating tool chip — right edge */}
      <div
        className="absolute top-1/3 -right-1 z-20 animate-float-slow sm:-right-2"
        style={{ animationDelay: "1.2s" }}
      >
        <span
          className="flex size-11 items-center justify-center rounded-2xl text-white shadow-[0_18px_40px_-14px_rgba(96,165,250,0.9)] ring-1 ring-white/25 sm:size-13"
          style={{
            backgroundImage: "linear-gradient(135deg, #38BDF8, #6366F1)",
          }}
        >
          <Wand2 className="size-5" aria-hidden="true" />
        </span>
      </div>

      {/* Compression stat pill */}
      <div
        className="absolute top-0 right-2 z-20 animate-float-soft sm:right-4"
        style={{ animationDelay: ".6s" }}
      >
        <span className="inline-flex items-center gap-1.5 rounded-xl border border-white/15 bg-[#120B27]/90 px-3 py-2 text-[10px] font-semibold text-white shadow-[0_18px_40px_-16px_rgba(0,0,0,0.9)] backdrop-blur sm:text-xs">
          <Zap className="size-3.5 text-amber-300" aria-hidden="true" />
          2× faster
        </span>
      </div>

      {/* Crop chip — lower left */}
      <div
        className="absolute bottom-16 -left-1 z-20 animate-float-soft sm:bottom-20 sm:-left-4"
        style={{ animationDelay: "1.8s" }}
      >
        <span className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-[#120B27]/90 px-3 py-2 text-[10px] font-semibold text-white/85 shadow-[0_18px_40px_-16px_rgba(0,0,0,0.9)] backdrop-blur sm:text-xs">
          <Crop className="size-3.5 text-rose-300" aria-hidden="true" />
          Pixel perfect
        </span>
      </div>

      {/* Sparkles */}
      <Sparkles
        aria-hidden="true"
        className="absolute top-[16%] left-[24%] z-20 size-5 text-violet-200/70 animate-pulse-glow"
      />
      <Sparkles
        aria-hidden="true"
        className="absolute top-[58%] right-[4%] z-20 size-4 text-sky-200/70 animate-pulse-glow"
        style={{ animationDelay: "1.4s" }}
      />
    </div>
  );
}
