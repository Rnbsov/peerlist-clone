"use client";

import { useState } from "react";
import { ArrowRight } from "@/components/icons";
import { cn } from "@/lib/utils";

export function CTASection() {
  const [username, setUsername] = useState("");

  const isButtonDisabled = username.trim().length === 0;

  return (
    <section className="max-w-[1200px] mx-auto py-16 px-6 flex flex-col items-center gap-4 bg-white">
      <h2 className="text-[40px] font-heading font-normal text-text-primary leading-[48px] text-center max-w-[568px]">
        Join a growing community of the most in(credible) people!
      </h2>

      <div className="flex items-center border border-slate-200 rounded-xl h-11 bg-white max-w-[400px] w-full">
        <span className="text-sm text-text-tertiary pl-3 shrink-0">
          peerlist.io/
        </span>
        <input
          type="text"
          placeholder="username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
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
          <ArrowRight />
        </button>
      </div>

      <p className="text-sm font-sans text-text-tertiary text-center">
        Claim your username before it&apos;s too late!
      </p>
    </section>
  );
}
