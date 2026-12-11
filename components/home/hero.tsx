import { Check, ShieldCheck, Sparkles, Zap } from "lucide-react";
import { Container } from "@/components/container";
import { HeroVisual } from "@/components/home/hero-visual";
import { UploadArea } from "@/components/home/upload-area";
import { siteConfig } from "@/config/site";

const heroHighlights = [
  { label: "100% free", icon: Check },
  { label: "No signup", icon: Zap },
  { label: "Files stay on your device", icon: ShieldCheck },
];

/** Homepage hero: headline, artwork and the large image workspace. */
export function Hero() {
  return (
    <section className="relative overflow-hidden pt-14 pb-20 sm:pt-20 sm:pb-24 lg:pt-24">
      {/* Ambient background */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute inset-0 bg-hero-grid opacity-70 [mask-image:radial-gradient(ellipse_at_top,black,transparent_74%)]" />
        <div className="absolute -top-40 -left-32 size-[34rem] rounded-full bg-accent/20 blur-[120px]" />
        <div className="absolute top-10 right-0 size-[30rem] rounded-full bg-sky-500/10 blur-[120px]" />
        <div className="absolute top-[38rem] left-1/3 size-[24rem] rounded-full bg-fuchsia-500/10 blur-[120px]" />
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/15 to-transparent" />
      </div>

      <Container className="relative">
        <div className="grid items-center gap-14 lg:grid-cols-[1.02fr_0.98fr] lg:gap-10">
          {/* Copy */}
          <div className="text-center lg:text-left">
            <span className="inline-flex items-center gap-2 rounded-full border border-violet-400/20 bg-violet-500/[0.08] px-3.5 py-1.5 text-[10px] font-semibold tracking-[0.2em] text-violet-200 uppercase shadow-[inset_0_1px_0_0_rgb(255_255_255/0.08)] backdrop-blur">
              <Zap className="size-3.5 text-violet-300" aria-hidden="true" />
              All-in-one image tools
            </span>

            <h1 className="mt-6 text-[2.7rem] leading-[1.02] font-semibold tracking-[-0.045em] text-white text-balance sm:text-6xl lg:text-[4.3rem]">
              Your Images.
              <br />
              Perfectly <span className="text-gradient">Optimized.</span>
            </h1>

            <p className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-muted text-pretty sm:text-lg lg:mx-0">
              Compress, resize, convert and edit images in seconds. Fast,
              secure and completely free — built for the way you work, right in
              your browser.
            </p>

            <ul className="mt-7 flex flex-wrap items-center justify-center gap-2 lg:justify-start">
              {heroHighlights.map((highlight) => {
                const Icon = highlight.icon;
                return (
                  <li
                    key={highlight.label}
                    className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.04] px-3 py-1.5 text-[11px] font-medium text-white/70 shadow-[inset_0_1px_0_0_rgb(255_255_255/0.05)] backdrop-blur"
                  >
                    <Icon
                      className="size-3.5 text-violet-300"
                      aria-hidden="true"
                    />
                    {highlight.label}
                  </li>
                );
              })}
            </ul>

            <p className="mx-auto mt-5 flex max-w-md flex-wrap items-center justify-center gap-x-2 gap-y-1 text-xs text-faint lg:mx-0 lg:justify-start">
              <Sparkles className="size-3.5 shrink-0 text-violet-300" aria-hidden="true" />
              <span>Built for creators, marketers and developers.</span>
              <span className="whitespace-nowrap font-semibold text-white/70">
                Works with {siteConfig.formats.join(" · ")}
              </span>
            </p>
          </div>

          <HeroVisual />
        </div>

        {/* Upload workspace */}
        <div className="relative mt-14 sm:mt-16 lg:mt-20">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -inset-x-6 -top-5 -bottom-8 rounded-[2.5rem] bg-gradient-to-b from-violet-500/15 via-accent/5 to-transparent blur-2xl"
          />
          <div className="relative rounded-[1.9rem] border border-white/12 bg-white/[0.045] p-1.5 shadow-[0_50px_120px_-50px_rgba(124,92,255,0.55)] backdrop-blur-xl sm:p-2.5">
            <div className="rounded-[1.55rem] border border-white/[0.07] bg-[#07040f]/90 p-3 sm:p-5 lg:p-6">
              <UploadArea />
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
