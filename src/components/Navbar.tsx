"use client";

import { useState } from "react";
import Link from "next/link";
import { PeerlistLogo, PeerlistLogoMark, MenuIcon } from "@/components/icons";
import { cn } from "@/lib/utils";

const navLinks = [
  { href: "/scroll", label: "Scroll" },
  { href: "/jobs", label: "Jobs" },
  { href: "/launchpad", label: "Launchpad" },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-50 border-b border-[#e2e8f0] bg-white/80 backdrop-blur-md">
      <div className="mx-auto flex h-14 max-w-[1200px] items-center justify-between px-6">
        <div className="flex items-center gap-x-4">
          <Link href="/" aria-label="Peerlist home">
            <PeerlistLogo className="hidden h-7 lg:block" />
            <PeerlistLogoMark className="block h-8 w-8 lg:hidden" />
          </Link>

          <div className="hidden items-center gap-x-3 lg:flex">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-sm font-medium text-text-primary font-sans transition-colors duration-75 hover:text-text-secondary"
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>

        <div className="hidden items-center gap-x-3 lg:flex">
          <a
            href="/login"
            className="inline-flex items-center justify-center rounded-xl border border-slate-200 bg-white px-4 py-1.5 text-sm font-semibold text-text-primary shadow-sm transition-colors duration-75 hover:bg-slate-50"
          >
            Log in
          </a>
          <Link
            href="/create-profile"
            className="inline-flex items-center justify-center rounded-xl border border-[#1e874b] bg-brand px-4 py-1.5 text-sm font-semibold text-white transition-colors duration-75 hover:bg-brand-dark"
          >
            Create Profile
          </Link>
        </div>

        <button
          type="button"
          className="inline-flex items-center justify-center rounded p-1 lg:hidden"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          aria-expanded={mobileOpen}
        >
          <MenuIcon />
        </button>
      </div>

      <div
        className={cn(
          "absolute left-0 right-0 top-14 z-50 w-full overflow-hidden bg-white shadow-md transition-all duration-300 ease-[cubic-bezier(0.4,0,0.2,1)] lg:hidden",
          mobileOpen
            ? "pointer-events-auto max-h-80 opacity-100"
            : "pointer-events-none max-h-0 opacity-0"
        )}
      >
        <div className="flex flex-col gap-y-3 px-6 py-4">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-text-primary font-sans"
              onClick={() => setMobileOpen(false)}
            >
              {link.label}
            </Link>
          ))}
          <a
            href="/login"
            className="inline-flex items-center justify-center rounded-xl border border-slate-200 bg-white px-4 py-1.5 text-sm font-semibold text-text-primary shadow-sm"
            onClick={() => setMobileOpen(false)}
          >
            Log in
          </a>
          <Link
            href="/create-profile"
            className="inline-flex items-center justify-center rounded-xl border border-[#1e874b] bg-brand px-4 py-1.5 text-sm font-semibold text-white"
            onClick={() => setMobileOpen(false)}
          >
            Create Profile
          </Link>
        </div>
      </div>
    </nav>
  );
}
