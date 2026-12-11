import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  Gauge,
  MonitorSmartphone,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { Container } from "@/components/container";
import { SectionHeader } from "@/components/section-header";
import { siteConfig } from "@/config/site";
import { createPageMetadata } from "@/lib/metadata";

export const metadata: Metadata = createPageMetadata({
  title: "About",
  description: `Learn more about ${siteConfig.name} — a free, privacy-first suite of online image editing tools.`,
  path: "/about",
});

const aboutPoints = [
  {
    text: "Free core tools with no watermarks",
    icon: Sparkles,
    from: "#8B5CF6",
    to: "#6D5CFF",
  },
  {
    text: "Browser-based processing for privacy and speed",
    icon: ShieldCheck,
    from: "#34D399",
    to: "#059669",
  },
  {
    text: "Clean, focused interface with no distractions",
    icon: Gauge,
    from: "#38BDF8",
    to: "#6366F1",
  },
  {
    text: "Works on desktop, tablet and mobile",
    icon: MonitorSmartphone,
    from: "#EC4899",
    to: "#A855F7",
  },
];

export default function AboutPage() {
  return (
    <div className="relative overflow-hidden">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute inset-x-0 top-0 h-[30rem] bg-hero-grid opacity-40 [mask-image:radial-gradient(ellipse_at_top,black,transparent_72%)]" />
        <div className="absolute -top-32 left-1/2 size-[28rem] -translate-x-1/2 rounded-full bg-violet-600/15 blur-[120px]" />
        <div className="absolute bottom-0 left-0 size-[22rem] rounded-full bg-sky-500/10 blur-[120px]" />
      </div>

      <Container className="relative py-16 sm:py-20">
        <SectionHeader
          as="h1"
          eyebrow="About"
          title={
            <>
              Beautiful tools.{" "}
              <span className="text-gradient">Private by default.</span>
            </>
          }
          description={`${siteConfig.name} is a focused suite of free online image tools, built to be fast, private and effortless to use.`}
        />

        <div className="mx-auto mt-12 grid max-w-5xl gap-5 lg:grid-cols-[1.15fr_0.85fr]">
          <div className="rounded-3xl border border-white/[0.08] bg-[linear-gradient(155deg,rgba(255,255,255,0.05),rgba(255,255,255,0.015))] p-6 backdrop-blur sm:p-8">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-3 py-1.5 text-[10px] font-semibold tracking-[0.16em] text-violet-200 uppercase">
              <Sparkles className="size-3.5" aria-hidden="true" />
              Our approach
            </span>
            <div className="mt-5 space-y-4 text-base leading-relaxed text-muted">
              <p>
                {siteConfig.name} exists to make everyday image editing simple.
                Most people just need to compress a photo for a website, resize
                an image for a form, or convert a file to a different format —
                and they shouldn&apos;t need heavyweight software or an account
                to do it.
              </p>
              <p>
                Our approach is privacy-first: the core tools process images
                directly in your browser, so your files never leave your device.
                Everything is free, with no watermarks and no signup.
              </p>
            </div>

            <div className="mt-7 grid gap-3 sm:grid-cols-3">
              {[
                { value: "8", label: "Focused tools" },
                { value: "0", label: "Uploads" },
                { value: "100%", label: "Free" },
              ].map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-2xl border border-white/[0.07] bg-white/[0.03] px-4 py-3"
                >
                  <p className="text-xl font-semibold tracking-tight text-white">
                    {stat.value}
                  </p>
                  <p className="text-[11px] text-faint">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-3xl border border-white/[0.08] bg-[linear-gradient(150deg,rgba(124,92,255,0.16),rgba(10,6,22,0.9))] p-6 backdrop-blur sm:p-7">
            <div className="flex items-center gap-3">
              <span className="flex size-11 items-center justify-center rounded-2xl bg-gradient-to-br from-accent to-violet text-white ring-1 ring-white/25 shadow-[0_14px_34px_-14px_rgba(124,92,255,0.9)]">
                <ShieldCheck className="size-5" aria-hidden="true" />
              </span>
              <div>
                <p className="text-sm font-semibold text-white">
                  Privacy promise
                </p>
                <p className="text-[11px] text-faint">No servers. No storage.</p>
              </div>
            </div>
            <p className="mt-5 text-sm leading-relaxed text-muted">
              Your images are decoded, edited and encoded locally in your
              browser. Closing the tab clears the session completely.
            </p>
            <Link
              href="/privacy-policy"
              className="group mt-5 inline-flex items-center gap-2 text-sm font-semibold text-violet-200 transition-colors hover:text-white"
            >
              Read our privacy policy
              <ArrowRight
                className="size-4 transition-transform duration-200 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </Link>
          </div>
        </div>

        <ul className="mx-auto mt-5 grid max-w-5xl gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {aboutPoints.map((point) => {
            const Icon = point.icon;
            return (
              <li
                key={point.text}
                className="group flex items-start gap-3 rounded-2xl border border-white/[0.08] bg-white/[0.03] p-4 transition-all duration-300 hover:-translate-y-0.5 hover:border-white/20"
              >
                <span
                  className="flex size-9 shrink-0 items-center justify-center rounded-xl text-white ring-1 ring-white/20"
                  style={{
                    backgroundImage: `linear-gradient(140deg, ${point.from}, ${point.to})`,
                  }}
                >
                  <Icon className="size-4" aria-hidden="true" />
                </span>
                <p className="pt-1 text-sm leading-relaxed text-white/70">
                  {point.text}
                </p>
              </li>
            );
          })}
        </ul>

        <div className="mx-auto mt-10 flex max-w-5xl flex-col items-center justify-between gap-4 rounded-3xl border border-white/[0.08] bg-white/[0.025] px-6 py-5 sm:flex-row">
          <p className="text-sm text-muted">
            Ready to optimize your first image?
          </p>
          <Link
            href="/tools/image-compressor"
            className="group inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-accent to-violet px-5 py-2.5 text-sm font-semibold text-white shadow-[0_14px_34px_-12px_rgba(124,92,255,0.9)] transition-all duration-200 hover:-translate-y-0.5"
          >
            Start with the compressor
            <ArrowRight
              className="size-4 transition-transform duration-200 group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </Link>
        </div>
      </Container>
    </div>
  );
}
