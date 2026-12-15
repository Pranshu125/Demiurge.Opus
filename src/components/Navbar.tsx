"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { ArrowUpRight, Command, Menu, Sparkles, X } from "lucide-react";

const NAV_LINKS = [
  { label: "Overview", href: "/" },
  { label: "Projects", href: "/projects" },
  { label: "Ranking", href: "/projects#ranking" },
  { label: "Profiles", href: "/profiles" },
] as const;

export function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  const openConcierge = () => {
    setMobileOpen(false);
    window.dispatchEvent(new CustomEvent("prismlab:open-concierge"));
  };

  const isLinkActive = (href: string) => {
    if (href === "/") return pathname === "/";
    if (href.includes("#")) return false;
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-white/[0.08] bg-[#050507]/75 backdrop-blur-xl">
      <div className="prism-hairline-top h-[1px] w-full opacity-55" aria-hidden="true" />
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="group flex shrink-0 items-center gap-3 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2b7fff]/70"
          onClick={() => setMobileOpen(false)}
        >
          <div className="h-8 w-8 overflow-hidden rounded-lg ring-1 ring-white/15 shadow-[0_0_20px_rgba(91,61,245,0.22)] transition-transform duration-200 group-hover:scale-[1.03]">
            <Image
              src="/images/prismlab-logo.jpg"
              alt="PrismLab obsidian prism mark"
              width={32}
              height={32}
              loading="eager"
              className="h-full w-full object-cover"
            />
          </div>
          <div className="flex items-center gap-2.5">
            <span className="text-[15px] font-semibold tracking-tight text-[#f4f6fb]">
              PrismLab
            </span>
            <span className="hidden rounded-full border border-white/10 bg-white/[0.04] px-2 py-0.5 font-mono text-[11px] text-[#a1a8bc] sm:inline-flex">
              Pranshu125
            </span>
          </div>
        </Link>

        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-1 rounded-full border border-white/[0.08] bg-[#0b0c12]/70 p-1 md:flex"
        >
          {NAV_LINKS.map((item) => {
            const active = isLinkActive(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={`rounded-full px-3.5 py-1.5 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2b7fff]/70 ${
                  active
                    ? "bg-white/[0.1] text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.16)]"
                    : "text-[#a1a8bc] hover:bg-white/[0.05] hover:text-white"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={openConcierge}
            className="prism-border-glow inline-flex items-center gap-2 rounded-full bg-[#0d0f17]/90 px-3.5 py-1.5 text-xs font-medium text-[#f4f6fb] shadow-[inset_0_1px_0_rgba(255,255,255,0.14)] transition-colors hover:bg-[#141726] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2b7fff]/70"
            aria-label="Open Project Concierge (Command+K)"
          >
            <Sparkles className="h-3.5 w-3.5 text-[#ff6b2b]" aria-hidden="true" />
            <span>Concierge</span>
            <kbd className="hidden items-center gap-0.5 rounded border border-white/15 bg-white/[0.06] px-1.5 py-0.5 font-mono text-[10px] text-[#a1a8bc] sm:inline-flex">
              <Command className="h-2.5 w-2.5" aria-hidden="true" />
              <span>K</span>
            </kbd>
          </button>

          <a
            href="https://github.com/Pranshu125"
            target="_blank"
            rel="noopener noreferrer"
            className="hidden items-center gap-1.5 rounded-full border border-white/20 bg-[#f4f6fb] px-3.5 py-1.5 text-xs font-semibold text-[#050507] shadow-[0_0_24px_rgba(255,255,255,0.14)] transition-all hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2b7fff]/70 sm:inline-flex"
          >
            <span>GitHub</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-white/[0.04] text-[#f4f6fb] transition-colors hover:bg-white/[0.08] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2b7fff]/70 md:hidden"
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-panel"
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
          >
            {mobileOpen ? (
              <X className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Menu className="h-4 w-4" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div
          id="mobile-nav-panel"
          className="border-t border-white/[0.08] bg-[#07080d]/95 px-4 py-4 backdrop-blur-2xl md:hidden"
        >
          <nav aria-label="Mobile navigation" className="flex flex-col gap-1.5">
            {NAV_LINKS.map((item) => {
              const active = isLinkActive(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  onClick={() => setMobileOpen(false)}
                  className={`flex items-center justify-between rounded-xl px-3.5 py-2.5 text-sm font-medium transition-colors ${
                    active
                      ? "border border-white/12 bg-white/[0.08] text-white"
                      : "text-[#a1a8bc] hover:bg-white/[0.04] hover:text-white"
                  }`}
                >
                  <span>{item.label}</span>
                  <ArrowUpRight className="h-3.5 w-3.5 text-white/35" aria-hidden="true" />
                </Link>
              );
            })}
            <div className="mt-2 flex items-center gap-2 border-t border-white/[0.08] pt-3">
              <button
                type="button"
                onClick={openConcierge}
                className="prism-border-glow flex flex-1 items-center justify-center gap-2 rounded-xl bg-[#0d0f17] px-3.5 py-2.5 text-xs font-medium text-white"
              >
                <Sparkles className="h-3.5 w-3.5 text-[#ff6b2b]" aria-hidden="true" />
                <span>Open Concierge</span>
              </button>
              <a
                href="https://github.com/Pranshu125"
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMobileOpen(false)}
                className="flex items-center justify-center gap-1.5 rounded-xl bg-[#f4f6fb] px-4 py-2.5 text-xs font-semibold text-[#050507]"
              >
                <span>GitHub</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
