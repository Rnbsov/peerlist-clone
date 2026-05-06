"use client";

import { useState } from "react";
import { ExternalLinkIcon } from "@/components/icons";
import { cn } from "@/lib/utils";
import type { UsernameInputState } from "@/types";

const AVATAR_COLORS = [
  "#00aa45", "#0ea5e9", "#f59e0b", "#ef4444", "#8b5cf6",
  "#ec4899", "#14b8a6", "#f97316", "#6366f1", "#84cc16",
  "#06b6d4", "#d946ef", "#e11d48", "#10b981", "#a855f7",
  "#3b82f6", "#eab308", "#22c55e", "#f43f5e", "#818cf8",
];

const AVATAR_INITIALS = [
  "AK", "RS", "MJ", "PV", "SK", "NR", "DG", "AT", "VB", "SP",
  "AM", "KT", "JL", "HN", "MB", "YK", "TW", "FB", "ZC", "QP",
  "LW", "IX", "OE", "UD", "CF", "GY", "BJ", "EH", "NV", "MK",
  "AS", "DR", "TP", "WL", "FG", "IC", "JZ", "XH", "OU", "BN",
];

const AVATAR_POSITIONS = [
  { left: "0%", top: "10%" }, { left: "3%", top: "60%" }, { left: "6%", top: "30%" },
  { left: "9%", top: "75%" }, { left: "12%", top: "5%" }, { left: "15%", top: "50%" },
  { left: "18%", top: "85%" }, { left: "21%", top: "20%" }, { left: "24%", top: "65%" },
  { left: "27%", top: "40%" }, { left: "30%", top: "0%" }, { left: "33%", top: "55%" },
  { left: "36%", top: "80%" }, { left: "39%", top: "25%" }, { left: "42%", top: "70%" },
  { left: "45%", top: "15%" }, { left: "48%", top: "45%" }, { left: "51%", top: "90%" },
  { left: "54%", top: "35%" }, { left: "57%", top: "60%" }, { left: "60%", top: "10%" },
  { left: "63%", top: "75%" }, { left: "66%", top: "30%" }, { left: "69%", top: "50%" },
  { left: "72%", top: "85%" }, { left: "75%", top: "20%" }, { left: "78%", top: "65%" },
  { left: "81%", top: "5%" }, { left: "84%", top: "40%" }, { left: "87%", top: "80%" },
  { left: "90%", top: "55%" }, { left: "93%", top: "15%" }, { left: "96%", top: "70%" },
  { left: "1%", top: "45%" }, { left: "7%", top: "90%" }, { left: "13%", top: "35%" },
  { left: "19%", top: "60%" }, { left: "25%", top: "10%" }, { left: "31%", top: "75%" },
  { left: "37%", top: "50%" },
];

function AvatarPlaceholder({
  initials,
  color,
  style,
}: {
  initials: string;
  color: string;
  style: React.CSSProperties;
}) {
  return (
    <div
      className="absolute w-10 h-10 rounded-full border-2 border-white flex items-center justify-center text-white text-xs font-semibold"
      style={{ ...style, backgroundColor: color }}
    >
      {initials}
    </div>
  );
}

export function HeroSection() {
  const [inputState, setInputState] = useState<UsernameInputState>({
    value: "",
    status: "default",
  });

  function handleInputChange(e: React.ChangeEvent<HTMLInputElement>) {
    const value = e.target.value;
    if (!value) {
      setInputState({ value, status: "default" });
      return;
    }
    setInputState({ value, status: "available" });
  }

  const isButtonDisabled = inputState.value.trim().length === 0;

  return (
    <section className="relative z-0 flex flex-col items-center gap-4 bg-white sm:min-h-[calc(100vh-176px)] pt-28 sm:pt-28">
      <div className="flex flex-col items-center gap-10 max-w-[568px]">
        <a
          href="/ads"
          className="inline-flex items-center gap-2 bg-dark-bg text-white rounded-full h-9 px-4 text-sm font-medium"
        >
          <span>🎉 NEW: Introducing Peerlist Ads</span>
          <ExternalLinkIcon />
        </a>

        <div className="flex flex-col items-center gap-4">
          <h1 className="text-[48px] font-heading font-normal leading-[57.6px] text-black text-center">
            The Professional Network for builders to show &amp; tell!
          </h1>
          <h2 className="text-lg font-sans font-normal text-text-secondary leading-7 text-center">
            Showcase your work, launch projects, find jobs &amp; grow your network.
          </h2>
        </div>

        <div className="w-full">
          <div className="flex items-center border border-slate-200 rounded-xl h-11 bg-white">
            <span className="text-sm text-text-tertiary pl-3 shrink-0">
              peerlist.io/
            </span>
            <input
              type="text"
              placeholder="username"
              value={inputState.value}
              onChange={handleInputChange}
              className="text-sm font-medium flex-1 border-none outline-none bg-transparent min-w-0"
            />
            <button
              type="submit"
              disabled={isButtonDisabled}
              className={cn(
                "bg-brand text-white text-sm font-semibold rounded-lg px-4 py-2 mr-1.5 shrink-0",
                isButtonDisabled && "opacity-50",
              )}
            >
              →
            </button>
          </div>
          {inputState.status === "available" && inputState.value && (
            <p className="text-sm text-brand mt-1.5 pl-3">
              Username is available!
            </p>
          )}
          {inputState.status === "taken" && inputState.value && (
            <p className="text-sm text-error mt-1.5 pl-3">
              Username is taken
            </p>
          )}
        </div>
      </div>

      <div className="relative w-full max-w-[800px] h-[120px]">
        {AVATAR_POSITIONS.map((pos, i) => (
          <AvatarPlaceholder
            key={`${pos.left}-${pos.top}`}
            initials={AVATAR_INITIALS[i % AVATAR_INITIALS.length]}
            color={AVATAR_COLORS[i % AVATAR_COLORS.length]}
            style={{ left: pos.left, top: pos.top }}
          />
        ))}
      </div>

      <p className="text-sm font-sans text-text-tertiary text-center">
        210,826+ peers and counting...
      </p>
    </section>
  );
}
