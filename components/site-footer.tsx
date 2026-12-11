import Link from "next/link";
import { ArrowUp, Code2, Mail } from "lucide-react";
import { LogoMark } from "@/components/brand/logo-mark";
import { footerLinkGroups, siteConfig } from "@/config/site";
import { cacheLife } from "next/cache";

/** Cache the copyright year — it only changes when the site is rebuilt. */
async function getCopyrightYear(): Promise<number> {
  "use cache";
  cacheLife("max");
  return new Date().getFullYear();
}

const socialLinks = [
  {
    label: "GitHub repository",
    href: "https://github.com/ubaidstack/image-tools-platform",
    icon: Code2,
  },
  { label: "Contact us", href: "/contact", icon: Mail },
];

/** Global footer with brand column, link groups and copyright. */
export async function SiteFooter() {
  const year = await getCopyrightYear();

  return (
    <footer className="relative overflow-hidden border-t border-white/[0.07] bg-[#04020b]">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-48 left-1/2 h-80 w-[54rem] max-w-full -translate-x-1/2 rounded-full bg-accent/20 blur-[110px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-32 bottom-0 size-80 rounded-full bg-violet/10 blur-[100px]"
      />
      <div className="relative mx-auto w-full max-w-7xl px-4 pt-16 pb-8 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-6">
          {/* Brand column */}
          <div className="lg:col-span-2 lg:pr-8">
            <Link href="/" className="group inline-flex items-center gap-3">
              <LogoMark
                idPrefix="footer"
                className="size-10 shrink-0 drop-shadow-[0_6px_20px_rgb(124_92_255/0.4)] transition-transform duration-300 group-hover:-rotate-6"
              />
              <span className="flex flex-col">
                <span className="text-[1.05rem] font-semibold tracking-tight text-white">
                  {siteConfig.name}
                </span>
                <span className="text-[9px] font-semibold tracking-[0.22em] text-white/35 uppercase">
                  Image tools
                </span>
              </span>
            </Link>
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-muted">
              {siteConfig.description}
            </p>

            <div className="mt-6 inline-flex items-center gap-2 rounded-full border border-emerald-400/20 bg-emerald-400/[0.07] px-3 py-1.5 text-[11px] font-medium text-emerald-300">
              <span
                aria-hidden="true"
                className="size-1.5 rounded-full bg-emerald-400 shadow-[0_0_8px_rgb(52_211_153/0.9)]"
              />
              Your files stay on your device
            </div>

            <ul className="mt-6 flex items-center gap-2">
              {socialLinks.map((social) => {
                const Icon = social.icon;
                return (
                  <li key={social.label}>
                    <Link
                      href={social.href}
                      aria-label={social.label}
                      className="inline-flex size-9 items-center justify-center rounded-full border border-white/10 bg-white/[0.04] text-white/60 transition-all duration-200 hover:-translate-y-0.5 hover:border-white/25 hover:bg-white/10 hover:text-white"
                    >
                      <Icon className="size-4" aria-hidden="true" />
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>

          {/* Link groups */}
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-4 lg:col-span-4">
            {footerLinkGroups.map((group) => (
              <nav key={group.heading} aria-label={group.heading}>
                <h2 className="text-[11px] font-semibold tracking-[0.16em] text-white/40 uppercase">
                  {group.heading}
                </h2>
                <ul className="mt-4 space-y-3">
                  {group.links.map((link) => (
                    <li key={link.href}>
                      <Link
                        href={link.href}
                        className="text-sm text-muted transition-colors hover:text-white"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>
            ))}
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-4 border-t border-white/[0.07] pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm text-faint">
            © {year} {siteConfig.name}. All rights reserved.
          </p>
          <div className="flex items-center gap-4">
            <p className="text-xs text-faint">
              Free browser-based tools — no uploads, no accounts.
            </p>
            <Link
              href="#main-content"
              aria-label="Back to top"
              className="inline-flex size-8 items-center justify-center rounded-full border border-white/10 bg-white/[0.04] text-white/60 transition-colors hover:border-white/25 hover:text-white"
            >
              <ArrowUp className="size-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
