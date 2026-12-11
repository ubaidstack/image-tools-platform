import {
  ArrowRight,
  Check,
  Download,
  Gauge,
  Heart,
  MousePointerClick,
  Rocket,
  ShieldCheck,
  SlidersHorizontal,
} from "lucide-react";
import { Container } from "@/components/container";
import { SectionHeader } from "@/components/section-header";
import { howItWorksSteps } from "@/config/content";

const stepStyles = [
  {
    icon: MousePointerClick,
    from: "#8B5CF6",
    to: "#6D5CFF",
    glow: "rgba(139,92,246,0.45)",
  },
  {
    icon: SlidersHorizontal,
    from: "#7C5CFF",
    to: "#4F8CFF",
    glow: "rgba(124,92,255,0.4)",
  },
  {
    icon: Check,
    from: "#34D399",
    to: "#10B981",
    glow: "rgba(52,211,153,0.35)",
  },
];

const stats = [
  { value: "8", label: "Focused image tools", icon: Rocket },
  { value: "0", label: "Files uploaded", icon: ShieldCheck },
  { value: "100%", label: "Browser-based", icon: Gauge },
  { value: "Free", label: "Always & forever", icon: Heart },
];

/** Three-step walkthrough plus a compact proof strip. */
export function HowItWorks() {
  return (
    <section id="how-it-works" className="relative overflow-hidden py-20 sm:py-28">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/3 left-1/2 size-[30rem] -translate-x-1/2 rounded-full bg-violet-600/[0.08] blur-[130px]"
      />
      <Container className="relative">
        <SectionHeader
          eyebrow="How it works"
          title={
            <>
              Get started in{" "}
              <span className="text-gradient">3 simple steps</span>
            </>
          }
          description="No tutorials needed — the whole flow takes less than a minute."
        />

        <div className="relative mt-14">
          <div
            aria-hidden="true"
            className="absolute top-11 right-[17%] left-[17%] hidden h-px bg-gradient-to-r from-transparent via-white/15 to-transparent sm:block"
          />

          <ol className="grid gap-10 sm:grid-cols-3 sm:gap-6">
            {howItWorksSteps.map((step, index) => {
              const style = stepStyles[index];
              const Icon = style.icon;
              return (
                <li
                  key={step.title}
                  className="group relative flex flex-col items-center text-center"
                >
                  <span className="relative flex size-[5.5rem] items-center justify-center rounded-full border border-white/[0.08] bg-[#0a0616] shadow-[0_20px_50px_-24px_rgba(0,0,0,0.9)]">
                    <span
                      aria-hidden="true"
                      className="absolute inset-0 rounded-full opacity-60 blur-xl"
                      style={{ backgroundColor: style.glow }}
                    />
                    <span
                      className="relative flex size-14 items-center justify-center rounded-full text-white ring-1 ring-white/25 transition-transform duration-300 group-hover:scale-105"
                      style={{
                        backgroundImage: `linear-gradient(140deg, ${style.from}, ${style.to})`,
                        boxShadow: `0 16px 40px -14px ${style.from}`,
                      }}
                    >
                      <Icon className="size-6" aria-hidden="true" />
                    </span>
                  </span>

                  <span className="mt-5 inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-1 text-[10px] font-semibold tracking-[0.14em] text-white/55 uppercase">
                    Step {String(index + 1).padStart(2, "0")}
                  </span>
                  <h3 className="mt-3 text-lg font-semibold tracking-tight text-white">
                    {step.title}
                  </h3>
                  <p className="mt-2 max-w-[17rem] text-sm leading-relaxed text-muted">
                    {step.description}
                  </p>
                </li>
              );
            })}
          </ol>

          {/* Connector arrows (desktop only) */}
          {[33.33, 66.66].map((left) => (
            <span
              key={left}
              aria-hidden="true"
              className="absolute top-11 hidden size-8 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-white/10 bg-[#0b0718] text-violet-200 shadow-lg sm:flex"
              style={{ left: `${left}%` }}
            >
              <ArrowRight className="size-3.5" />
            </span>
          ))}
        </div>

        {/* Proof strip */}
        <div className="mt-16 grid overflow-hidden rounded-2xl border border-white/[0.08] bg-white/[0.025] sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <div
                key={stat.label}
                className={`flex items-center gap-3 px-5 py-5 ${
                  index > 0
                    ? "border-t border-white/[0.07] sm:border-t-0 sm:border-l lg:border-l"
                    : ""
                }`}
              >
                <span className="flex size-10 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-gradient-to-br from-white/[0.1] to-white/[0.02] text-violet-200">
                  <Icon className="size-4.5" aria-hidden="true" />
                </span>
                <div>
                  <p className="text-xl font-semibold tracking-tight text-white">
                    {stat.value}
                  </p>
                  <p className="text-[11px] text-faint">{stat.label}</p>
                </div>
              </div>
            );
          })}
        </div>

        <p className="mt-4 text-center text-[11px] text-faint">
          <Download className="mr-1 inline size-3.5 align-[-2px]" aria-hidden="true" />
          Results are generated on your device and download instantly.
        </p>
      </Container>
    </section>
  );
}
