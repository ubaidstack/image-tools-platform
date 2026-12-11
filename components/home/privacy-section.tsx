import { HardDrive, Lock, ShieldCheck, Sparkles } from "lucide-react";
import { Container } from "@/components/container";
import { SectionHeader } from "@/components/section-header";
import { privacyPoints } from "@/config/content";

const pointVisuals = [
  {
    icon: ShieldCheck,
    from: "#34D399",
    to: "#059669",
    accent: "#10B981",
  },
  {
    icon: Lock,
    from: "#60A5FA",
    to: "#6366F1",
    accent: "#3B82F6",
  },
  {
    icon: HardDrive,
    from: "#C084FC",
    to: "#7C5CFF",
    accent: "#A855F7",
  },
];

/** Privacy promise: browser-side processing, no server uploads. */
export function PrivacySection() {
  return (
    <section
      id="privacy"
      className="relative overflow-hidden border-y border-white/[0.06] bg-white/[0.015] py-20 sm:py-28"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-1/2 h-px w-1/2 -translate-x-1/2 bg-gradient-to-r from-transparent via-emerald-400/30 to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 left-1/4 size-[24rem] rounded-full bg-emerald-500/[0.06] blur-[120px]"
      />

      <Container className="relative">
        <SectionHeader
          eyebrow="Privacy & security"
          title={
            <>
              Private by design.{" "}
              <span className="text-gradient">Secure by default.</span>
            </>
          }
          description="Most online editors upload your photos to a server before processing them. We take a different approach: every core tool runs entirely in your browser."
        />

        <ul className="mt-12 grid gap-4 md:grid-cols-3">
          {privacyPoints.map((point, index) => {
            const visual = pointVisuals[index];
            const Icon = visual.icon;
            return (
              <li
                key={point.title}
                className="group relative overflow-hidden rounded-3xl border border-white/[0.08] bg-[linear-gradient(155deg,rgba(255,255,255,0.05),rgba(255,255,255,0.015))] p-6 transition-all duration-300 hover:-translate-y-1 hover:border-white/20"
              >
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -top-16 -right-12 size-36 rounded-full opacity-0 blur-[50px] transition-opacity duration-300 group-hover:opacity-40"
                  style={{ backgroundColor: visual.accent }}
                />
                <div className="relative flex items-start justify-between">
                  <span
                    className="flex size-12 items-center justify-center rounded-2xl text-white ring-1 ring-white/25 transition-transform duration-300 group-hover:-rotate-3 group-hover:scale-105"
                    style={{
                      backgroundImage: `linear-gradient(140deg, ${visual.from}, ${visual.to})`,
                      boxShadow: `0 16px 36px -14px ${visual.accent}`,
                    }}
                  >
                    <Icon className="size-5" aria-hidden="true" />
                  </span>
                  <span className="text-3xl font-semibold tracking-tight text-white/10 tabular-nums">
                    0{index + 1}
                  </span>
                </div>
                <h3 className="relative mt-5 text-base font-semibold text-white">
                  {point.title}
                </h3>
                <p className="relative mt-2 text-sm leading-relaxed text-muted">
                  {point.description}
                </p>
              </li>
            );
          })}
        </ul>

        <div className="mt-6 flex flex-col items-center justify-between gap-4 rounded-2xl border border-white/[0.08] bg-white/[0.025] px-5 py-4 sm:flex-row">
          <p className="inline-flex items-center gap-2.5 text-sm text-muted">
            <span className="flex size-8 items-center justify-center rounded-full bg-emerald-400/10 text-emerald-300 ring-1 ring-emerald-400/20">
              <Lock className="size-3.5" aria-hidden="true" />
            </span>
            Processing happens locally — there is no upload step, no account and
            no data trail.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-2">
            {["No uploads", "No account", "100% local"].map((chip) => (
              <span
                key={chip}
                className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-[11px] font-medium text-white/60"
              >
                {chip}
              </span>
            ))}
            <Sparkles className="size-3.5 text-violet-300" aria-hidden="true" />
          </div>
        </div>
      </Container>
    </section>
  );
}
