"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { PeerlistLogo } from "@/components/icons";
import {
  ScrollIcon,
  RocketLaunchIcon,
  ArticleIcon,
  BriefcaseIcon,
  MagnifyingGlassIcon,
  NoteIcon,
  MegaphoneIcon,
} from "@phosphor-icons/react";
import type { Icon } from "@phosphor-icons/react";

const mainNavItems: { label: string; href: string; icon: Icon }[] = [
  { label: "Scroll", href: "/scroll", icon: ScrollIcon },
  { label: "Launchpad", href: "/launchpad", icon: RocketLaunchIcon },
  { label: "Articles", href: "/articles", icon: ArticleIcon },
  { label: "Jobs", href: "/jobs", icon: BriefcaseIcon },
  { label: "Search", href: "/search", icon: MagnifyingGlassIcon },
  { label: "Blog", href: "/blog", icon: NoteIcon },
];

const footerLinks = {
  top: [
    { label: "Blog", href: "/blog" },
    { label: "Tools", href: "/tools" },
    { label: "Store", href: "/store" },
    { label: "Help", href: "/help" },
  ],
  bottom: [
    { label: "Support", href: "/support" },
    { label: "Legal", href: "/legal" },
  ],
};

interface AppSidebarProps {
  className?: string;
}

export function AppSidebar({ className }: AppSidebarProps) {
  const pathname = usePathname();

  return (
    <aside
      className={cn(
        "flex h-screen w-[260px] flex-col border-r border-gray-200 bg-white",
        className
      )}
    >
      <div className="flex h-14 items-center border-b border-gray-200 px-5">
        <Link href="/" className="flex items-center gap-2">
          <PeerlistLogo className="h-8 w-auto" />
        </Link>
      </div>

      <nav className="flex-1 px-3 py-4">
        <ul className="flex flex-col gap-1">
          {mainNavItems.map((item) => {
            const isActive =
              pathname === item.href ||
              pathname?.startsWith(item.href + "/");
            const IconComponent = item.icon;
            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className={cn(
                    "flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors",
                    isActive
                      ? "bg-gray-100 text-text-primary"
                      : "text-text-tertiary hover:bg-gray-50 hover:text-text-primary"
                  )}
                >
                  <IconComponent
                    size={20}
                    weight="duotone"
                    className={cn(
                      "shrink-0",
                      isActive
                        ? "text-text-primary"
                        : "text-text-tertiary"
                    )}
                  />
                  {item.label}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>

      <div className="px-3">
        <Link
          href="/ads"
          className="flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium text-text-tertiary transition-colors hover:bg-gray-50 hover:text-text-primary"
        >
          <MegaphoneIcon size={20} weight="duotone" className="shrink-0" />
          Advertise
        </Link>
      </div>
      <div className="border-t border-gray-200 px-5 py-4">
        <div className="flex flex-wrap gap-x-3 gap-y-1">
          {footerLinks.top.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-xs text-text-tertiary transition-colors hover:text-text-secondary"
            >
              {link.label}
            </Link>
          ))}
        </div>
        <div className="mt-1 flex flex-wrap gap-x-3 gap-y-1">
          {footerLinks.bottom.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-xs text-text-tertiary transition-colors hover:text-text-secondary"
            >
              {link.label}
            </Link>
          ))}
        </div>
        <p className="mt-2 text-xs text-text-light">
          © 2026 Peerlist, Inc.
        </p>
      </div>
    </aside>
  );
}