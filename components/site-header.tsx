"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  ChevronDown,
  Menu,
  Sparkles,
  X,
} from "lucide-react";
import { LogoMark } from "@/components/brand/logo-mark";
import { siteConfig } from "@/config/site";
import { tools } from "@/config/tools";
import { cn } from "@/lib/utils";

const desktopLinks = [
  { label: "Home", href: "/" },
  { label: "Features", href: "/#features" },
  { label: "FAQ", href: "/#faq" },
  { label: "About", href: "/about" },
];

/** Top navigation bar with a tools dropdown and responsive mobile menu. */
export function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [toolsOpen, setToolsOpen] = useState(false);
  const toolsRef = useRef<HTMLDivElement>(null);
  const pathname = usePathname();

  const isActiveLink = (href: string) => {
    if (href === "/") return pathname === "/";
    if (href === "/all-tools" || href === "/tools") {
      return pathname.startsWith("/tools") || pathname === "/all-tools";
    }
    if (href.startsWith("/#")) return false;
    return pathname.startsWith(href);
  };

  const toolsActive = isActiveLink("/tools");

  useEffect(() => {
    if (!menuOpen) return;

    const handleMenuKeyDown = (event: globalThis.KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };

    document.addEventListener("keydown", handleMenuKeyDown);
    return () => document.removeEventListener("keydown", handleMenuKeyDown);
  }, [menuOpen]);

  useEffect(() => {
    if (!toolsOpen) return;

    const handlePointerDown = (event: PointerEvent) => {
      if (
        toolsRef.current &&
        !toolsRef.current.contains(event.target as Node)
      ) {
        setToolsOpen(false);
      }
    };

    const handleKeyDown = (event: globalThis.KeyboardEvent) => {
      if (event.key === "Escape") setToolsOpen(false);
    };

    document.addEventListener("pointerdown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("pointerdown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [toolsOpen]);

  return (
    <header className="sticky top-0 z-50 border-b border-white/[0.07] bg-[#05030e]/80 backdrop-blur-xl">
      <div className="mx-auto flex h-18 w-full max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:h-20 lg:px-8">
        {/* Logo */}
        <Link
          href="/"
          className="group flex shrink-0 items-center gap-2.5"
          aria-label={`${siteConfig.name} — home`}
        >
          <LogoMark
            idPrefix="header"
            className="size-9 shrink-0 drop-shadow-[0_6px_18px_rgb(124_92_255/0.45)] transition-transform duration-300 group-hover:-rotate-6 group-hover:scale-105"
          />
          <span className="flex flex-col">
            <span className="text-[1.05rem] font-semibold tracking-tight text-white">
              {siteConfig.name}
            </span>
            <span className="mt-0.5 hidden text-[9px] font-semibold tracking-[0.22em] text-white/35 uppercase sm:block">
              Image tools
            </span>
          </span>
        </Link>

        {/* Desktop navigation */}
        <nav
          aria-label="Main navigation"
          className="hidden items-center gap-0.5 rounded-full border border-white/10 bg-white/[0.035] p-1 shadow-[inset_0_1px_0_0_rgb(255_255_255/0.05)] backdrop-blur lg:flex"
        >
          <Link
            href="/"
            aria-current={isActiveLink("/") ? "page" : undefined}
            className={cn(
              "rounded-full px-4 py-2 text-sm font-medium transition-all duration-200",
              isActiveLink("/")
                ? "bg-white/10 text-white shadow-sm"
                : "text-white/65 hover:bg-white/5 hover:text-white"
            )}
          >
            Home
          </Link>

          <div
            ref={toolsRef}
            className="relative"
            onMouseEnter={() => setToolsOpen(true)}
            onMouseLeave={() => {
              if (
                !toolsRef.current?.contains(document.activeElement as Node)
              ) {
                setToolsOpen(false);
              }
            }}
          >
            <button
              type="button"
              aria-expanded={toolsOpen}
              aria-controls="tools-menu"
              onClick={() => setToolsOpen((open) => !open)}
              className={cn(
                "inline-flex items-center gap-1 rounded-full px-4 py-2 text-sm font-medium transition-all duration-200",
                toolsOpen || toolsActive
                  ? "bg-white/10 text-white shadow-sm"
                  : "text-white/65 hover:bg-white/5 hover:text-white"
              )}
            >
              Tools
              <ChevronDown
                className={cn(
                  "size-3.5 transition-transform duration-200",
                  toolsOpen && "rotate-180"
                )}
                aria-hidden="true"
              />
            </button>

            <div
              id="tools-menu"
              inert={!toolsOpen}
              className={cn(
                "absolute top-full left-1/2 z-50 w-[36rem] -translate-x-1/2 pt-3 transition-all duration-200",
                toolsOpen
                  ? "visible translate-y-0 opacity-100"
                  : "invisible -translate-y-1 opacity-0"
              )}
            >
              <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#0a0616]/95 shadow-[0_40px_90px_-30px_rgb(0_0_0/0.9)] backdrop-blur-2xl">
                <div className="grid grid-cols-2 gap-1.5 p-3">
                  {tools.map((tool) => {
                    const Icon = tool.icon;
                    return (
                      <Link
                        key={tool.slug}
                        href={`/tools/${tool.slug}`}
                        onClick={() => setToolsOpen(false)}
                        className="group flex items-start gap-3 rounded-xl p-2.5 transition-colors hover:bg-white/[0.06]"
                      >
                        <span
                          className="flex size-9 shrink-0 items-center justify-center rounded-xl text-white shadow-lg"
                          style={{
                            backgroundImage: `linear-gradient(135deg, ${tool.gradientFrom}, ${tool.gradientTo})`,
                            boxShadow: `0 8px 22px -8px ${tool.accent}`,
                          }}
                        >
                          <Icon className="size-4" aria-hidden="true" />
                        </span>
                        <span className="min-w-0">
                          <span className="block text-sm font-semibold text-white">
                            {tool.name}
                          </span>
                          <span className="mt-0.5 block truncate text-[11px] text-faint">
                            {tool.description}
                          </span>
                        </span>
                      </Link>
                    );
                  })}
                </div>
                <div className="flex items-center justify-between gap-3 border-t border-white/[0.07] bg-white/[0.02] px-4 py-3">
                  <span className="text-xs text-faint">
                    Eight focused tools. One clean workspace.
                  </span>
                  <Link
                    href="/all-tools"
                    onClick={() => setToolsOpen(false)}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-violet-200 transition-colors hover:text-white"
                  >
                    View all tools
                    <ArrowUpRight className="size-3.5" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </div>
          </div>

          {desktopLinks.slice(1).map((link) => (
            <Link
              key={link.href}
              href={link.href}
              aria-current={isActiveLink(link.href) ? "page" : undefined}
              className={cn(
                "rounded-full px-4 py-2 text-sm font-medium transition-all duration-200",
                isActiveLink(link.href)
                  ? "bg-white/10 text-white shadow-sm"
                  : "text-white/65 hover:bg-white/5 hover:text-white"
              )}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        {/* Primary action + mobile menu toggle */}
        <div className="flex items-center gap-2.5">
          <Link
            href="/tools/image-compressor"
            className="group hidden items-center gap-2 rounded-full bg-gradient-to-r from-accent to-violet px-4.5 py-2.5 text-sm font-semibold text-white shadow-[0_10px_30px_-10px_rgb(124_92_255/0.8)] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_16px_40px_-12px_rgb(124_92_255/0.9)] sm:inline-flex"
          >
            <Sparkles
              className="size-4 transition-transform duration-300 group-hover:rotate-12"
              aria-hidden="true"
            />
            Start Free
          </Link>

          <button
            type="button"
            className="inline-flex size-10 items-center justify-center rounded-full border border-white/10 bg-white/[0.04] text-white/80 backdrop-blur transition-colors hover:bg-white/10 hover:text-white lg:hidden"
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? (
              <X className="size-5" aria-hidden="true" />
            ) : (
              <Menu className="size-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile navigation panel */}
      <div
        id="mobile-menu"
        inert={!menuOpen}
        className={cn(
          "overflow-hidden border-t border-white/[0.07] bg-[#07040f]/95 backdrop-blur-xl transition-all duration-300 lg:hidden",
          menuOpen ? "max-h-[calc(100vh-4.5rem)] overflow-y-auto" : "max-h-0"
        )}
      >
        <nav aria-label="Mobile navigation" className="px-4 py-5 sm:px-6">
          <ul className="space-y-1">
            {desktopLinks.slice(0, 1).map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className="block rounded-xl px-3.5 py-2.5 text-sm font-medium text-white/80 transition-colors hover:bg-white/5 hover:text-white"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>

          <p className="mt-5 mb-2 px-3.5 text-[10px] font-semibold tracking-[0.18em] text-white/35 uppercase">
            Image tools
          </p>
          <div className="grid grid-cols-2 gap-1.5">
            {tools.map((tool) => {
              const Icon = tool.icon;
              return (
                <Link
                  key={tool.slug}
                  href={`/tools/${tool.slug}`}
                  onClick={() => setMenuOpen(false)}
                  className="flex items-center gap-2 rounded-xl border border-white/[0.07] bg-white/[0.03] px-2.5 py-2.5 text-xs font-medium text-white/75 transition-colors hover:bg-white/[0.07] hover:text-white"
                >
                  <span
                    className="flex size-6 shrink-0 items-center justify-center rounded-lg text-white"
                    style={{
                      backgroundImage: `linear-gradient(135deg, ${tool.gradientFrom}, ${tool.gradientTo})`,
                    }}
                  >
                    <Icon className="size-3" aria-hidden="true" />
                  </span>
                  {tool.name}
                </Link>
              );
            })}
          </div>

          <ul className="mt-4 space-y-1 border-t border-white/[0.07] pt-3">
            {desktopLinks.slice(1).map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className="block rounded-xl px-3.5 py-2.5 text-sm font-medium text-white/70 transition-colors hover:bg-white/5 hover:text-white"
                >
                  {link.label}
                </Link>
              </li>
            ))}
            <li>
              <Link
                href="/all-tools"
                onClick={() => setMenuOpen(false)}
                className="block rounded-xl px-3.5 py-2.5 text-sm font-medium text-white/70 transition-colors hover:bg-white/5 hover:text-white"
              >
                All tools
              </Link>
            </li>
          </ul>

          <Link
            href="/tools/image-compressor"
            onClick={() => setMenuOpen(false)}
            className="mt-4 flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-accent to-violet px-4 py-3 text-sm font-semibold text-white shadow-lg shadow-accent/25"
          >
            <Sparkles className="size-4" aria-hidden="true" />
            Start Free
            <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
        </nav>
      </div>
    </header>
  );
}
