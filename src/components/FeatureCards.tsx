"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "@/components/icons";
import { cn } from "@/lib/utils";
import type { FeatureCard } from "@/types";

const cards: FeatureCard[] = [
  {
    title: "All your work at one place",
    description:
      "Connect your GitHub, Twitter, LinkedIn, and more to showcase your best work automatically.",
    imageLight: "/images/sections/integrations-light.webp",
    imageDark: "/images/sections/integrations-dark.webp",
    ctaText: "Try it",
    ctaHref: "/signup",
    reverse: false,
  },
  {
    title: "Resume with Verified Credentials!",
    description:
      "Get a verified resume backed by your actual work. No more empty claims.",
    imageLight: "/images/sections/resume-light.webp",
    imageDark: "/images/sections/resume-dark.webp",
    ctaText: "Try it",
    ctaHref: "/signup",
    reverse: true,
  },
  {
    title: "Collection of Favorites",
    description:
      "Curate and share collections of your favorite projects, articles, and resources.",
    imageLight: "/images/sections/collections-light.webp",
    imageDark: "/images/sections/collections-dark.webp",
    ctaText: "Try it",
    ctaHref: "/signup",
    reverse: false,
  },
  {
    title: "Write Articles",
    description:
      "Share your knowledge and insights with built-in writing and publishing tools.",
    imageLight: "/images/sections/article-light.webp",
    imageDark: "/images/sections/article-dark.webp",
    ctaText: "Try it",
    ctaHref: "/signup",
    reverse: true,
  },
  {
    title: "Your Profile. Your Domain!",
    description:
      "Use your own custom domain for your Peerlist profile and stand out.",
    imageLight: "/images/sections/custom-domain-light.webp",
    imageDark: "/images/sections/custom-domain-dark.webp",
    ctaText: "Try it",
    ctaHref: "/signup",
    reverse: false,
  },
];

function FeatureCardItem({
  card,
  dark,
  onToggle,
}: {
  card: FeatureCard;
  dark: boolean;
  onToggle: () => void;
}) {
  return (
    <div
      className={cn(
        "flex flex-col sm:flex-row gap-4 items-center",
        card.reverse && "sm:flex-row-reverse"
      )}
    >
      <div className="sm:w-1/2 flex flex-col gap-2 justify-center">
        <h4 className="text-base font-sans font-semibold text-text-primary leading-[22px] text-start">
          {card.title}
        </h4>
        <p className="text-sm font-sans text-text-secondary leading-5">
          {card.description}
        </p>
        <div className="flex items-center gap-3">
          <Link
            href={card.ctaHref}
            className="inline-flex items-center gap-1 text-sm font-semibold text-brand hover:text-brand-dark transition-colors"
          >
            {card.ctaText}
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
          <button
            type="button"
            onClick={onToggle}
            className="text-xs font-medium text-text-tertiary inline-flex items-center gap-1 bg-slate-100 rounded-lg px-2.5 py-1 hover:bg-slate-200 transition-colors"
          >
            {dark ? "☀️ Light" : "🌙 Dark"}
          </button>
        </div>
      </div>
      <div className="sm:w-1/2 rounded-2xl bg-white">
        <Image
          src={dark ? card.imageDark : card.imageLight}
          alt={card.title}
          width={2272}
          height={1281}
          className="rounded-2xl w-full h-auto object-cover"
        />
      </div>
    </div>
  );
}

export function FeatureCards() {
  const darkModes = cards.map(() => false);
  const [darkState, setDarkState] = React.useState<boolean[]>(darkModes);

  const toggle = (index: number) =>
    setDarkState((prev) =>
      prev.map((v, i) => (i === index ? !v : v))
    );

  return (
    <section className="max-w-[1200px] mx-auto py-12 px-6">
      <div className="flex flex-col gap-8">
        {cards.map((card, i) => (
          <FeatureCardItem
            key={card.title}
            card={card}
            dark={darkState[i]}
            onToggle={() => toggle(i)}
          />
        ))}
      </div>
    </section>
  );
}
