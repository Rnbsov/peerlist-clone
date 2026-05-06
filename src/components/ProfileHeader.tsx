"use client";

import { cn } from "@/lib/utils";
import type { ProfileData, ProfileTab } from "@/types";
import Link from "next/link";

const SOCIAL_ABBREV: Record<string, string> = {
  youtube: "YT",
  medium: "M",
  github: "GH",
  twitter: "X",
  linkedin: "in",
  dribbble: "Dr",
  behance: "Be",
};

interface ProfileHeaderProps {
  profile: ProfileData;
  activeTab: ProfileTab;
  postsCount?: number;
}

const TABS: { key: ProfileTab; label: string; href: string }[] = [
  { key: "work", label: "WORK", href: "/derekgembus" },
  { key: "resume", label: "RESUME", href: "/derekgembus/resume" },
  { key: "posts", label: "POSTS • 4", href: "/derekgembus#posts" },
];

function getInitials(name: string): string {
  return name
    .split(" ")
    .map((w) => w[0])
    .join("")
    .toUpperCase()
    .slice(0, 2);
}

function getSocialAbbrev(platform: string): string {
  const lower = platform.toLowerCase();
  for (const [key, abbrev] of Object.entries(SOCIAL_ABBREV)) {
    if (lower.includes(key)) return abbrev;
  }
  return platform.slice(0, 2).toUpperCase();
}

export function ProfileHeader({
  profile,
  activeTab,
  postsCount = 4,
}: ProfileHeaderProps) {
  const initials = getInitials(profile.displayName);
  const tabs: { key: ProfileTab; label: string; href: string }[] = [
    { key: "work", label: "WORK", href: `/${profile.username}` },
    { key: "resume", label: "RESUME", href: `/${profile.username}/resume` },
    {
      key: "posts",
      label: `POSTS • ${postsCount}`,
      href: `/${profile.username}#posts`,
    },
  ];

  return (
    <header className="mx-auto max-w-[700px] px-6 py-12">
      <div className="flex items-start justify-between">
        <div className="flex items-start gap-4">
          <div className="flex h-24 w-24 shrink-0 items-center justify-center rounded-full bg-gray-400 text-2xl font-semibold text-white">
            {initials}
          </div>
          <div className="flex flex-col gap-1">
            <h1 className="font-sans text-2xl font-semibold text-text-primary">
              {profile.displayName}
            </h1>
            <p className="text-sm text-text-secondary">{profile.headline}</p>
            <p className="text-sm text-text-tertiary">
              {profile.followers} followers
            </p>
          </div>
        </div>

        <button
          className="shrink-0 rounded-xl bg-brand px-4 py-2 text-sm font-semibold text-white transition hover:bg-brand-dark"
          type="button"
        >
          Follow
        </button>
      </div>

      {profile.bio && (
        <p className="mt-4 max-w-[500px] text-sm text-text-secondary">
          {profile.bio}
        </p>
      )}

      {profile.website && (
        <Link
          href={`https://${profile.website}`}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-2 inline-flex items-center gap-1.5 text-sm text-brand hover:underline"
        >
          <svg
            className="h-4 w-4"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            strokeWidth={2}
            aria-hidden="true"
          >
            <path
              d="M10 6H6a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-4M14 4h6m0 0v6m0-6L10 14"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          {profile.website}
        </Link>
      )}

      {profile.tags.length > 0 && (
        <div className="mt-4 flex flex-wrap gap-2">
          {profile.tags.map((tag) => (
            <span
              key={tag}
              className="rounded-full border border-gray-200 bg-gray-100 px-3 py-1 text-xs font-medium text-text-secondary"
            >
              {tag}
            </span>
          ))}
        </div>
      )}

      {profile.socialLinks.length > 0 && (
        <div className="mt-4 flex gap-3">
          {profile.socialLinks.map((link) => (
            <Link
              key={link.platform}
              href={link.url}
              target="_blank"
              rel="noopener noreferrer"
              className="flex h-8 w-8 items-center justify-center rounded-full bg-gray-100 text-xs font-semibold text-text-secondary transition hover:bg-gray-200"
              aria-label={link.platform}
            >
              {getSocialAbbrev(link.platform)}
            </Link>
          ))}
        </div>
      )}

      <nav className="mt-8 flex gap-6 border-b border-gray-200">
        {tabs.map((tab) => (
          <Link
            key={tab.key}
            href={tab.href}
            className={cn(
              "border-b-2 pb-3 text-sm font-semibold transition",
              activeTab === tab.key
                ? "border-brand text-text-primary"
                : "border-transparent text-text-tertiary hover:text-text-secondary",
            )}
          >
            {tab.label}
          </Link>
        ))}
      </nav>
    </header>
  );
}
