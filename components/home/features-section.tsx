import Link from "next/link";
import {
  ArrowRight,
  Gauge,
  ShieldCheck,
  Sparkles,
  Zap,
} from "lucide-react";
import { Container } from "@/components/container";
import { FeatureStack } from "@/components/home/feature-stack";

const features = [
  {
    title: "100% private",
    description: "Files never leave your browser.",
    icon: ShieldCheck,
  },
  {
    title: "Lightning fast",
    description: "Instant local processing, zero queues.",
    icon: Zap,
  },
  {
    title: "No signup required",
    description: "Open a tool and start editing.",
    icon: Gauge,
  },
  {
    title: "Free forever",
    description: "No watermarks, no hidden limits.",
    icon: Sparkles,
  },
];

/**
 * Premium feature highlight: a glass panel pairing a layered photo
 * illustration with the product's privacy and speed promises.
 */
export function FeaturesSection() {
  return (
    <section id="features" className="relative py-20 sm:py-28">
      <Container>
        <div className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-[linear-gradient(135deg,rgba(124,92,255,0.16),rgba(10,6,22,0.92)_42%,rgba(59,130,246,0.12))] p-5 shadow-[0_50px_120px_-60px_rgba(124,92,255,0.6)] sm:p-8 lg:p-12">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-hero-grid opacity-30 [mask-image:radial-gradient(ellipse_at_center,black,transparent_78%)]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-32 -left-20 size-[24rem] rounded-full bg-violet-500/20 blur-[110px]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-24 -bottom-28 size-[24rem] rounded-full bg-sky-500/15 blur-[110px]"
          />

          <div className="relative grid items-center gap-12 lg:grid-cols-[0.95fr_1.05fr] lg:gap-10">
            {/* Layered illustration */}
            <FeatureStack />

            {/* Copy */}
            <div>
              <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.05] px-3 py-1.5 text-[10px] font-semibold tracking-[0.16em] text-violet-200 uppercase">
                <ShieldCheck className="size-3.5" aria-hidden="true" />
                Why choose FixShrink?
              </span>
              <h2 className="mt-5 text-3xl font-semibold tracking-[-0.03em] text-white text-balance sm:text-4xl lg:text-[2.85rem]">
                Powerful. Private.{" "}
                <span className="text-gradient">Free.</span>
              </h2>
              <p className="mt-4 max-w-xl text-base leading-relaxed text-muted text-pretty">
                Your privacy matters. Every core tool processes images directly
                in your browser — no uploads, no servers, no data storage. Just
                fast, professional results you can trust.
              </p>

              <ul className="mt-7 grid gap-3 sm:grid-cols-2">
                {features.map((feature) => {
                  const Icon = feature.icon;
                  return (
                    <li
                      key={feature.title}
                      className="flex items-start gap-3 rounded-2xl border border-white/[0.08] bg-white/[0.03] p-3.5"
                    >
                      <span className="mt-0.5 flex size-7 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-violet-500/25 to-sky-500/20 text-violet-200 ring-1 ring-white/10">
                        <Icon className="size-3.5" aria-hidden="true" />
                      </span>
                      <span>
                        <span className="block text-sm font-semibold text-white">
                          {feature.title}
                        </span>
                        <span className="mt-0.5 block text-[11px] leading-relaxed text-faint">
                          {feature.description}
                        </span>
                      </span>
                    </li>
                  );
                })}
              </ul>

              <Link
                href="/#privacy"
                className="group mt-6 inline-flex items-center gap-2 text-sm font-semibold text-violet-200 transition-colors hover:text-white"
              >
                See how privacy works
                <ArrowRight
                  className="size-4 transition-transform duration-200 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </Link>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
