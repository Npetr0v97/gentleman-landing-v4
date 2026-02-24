"use client";

import { FadeIn } from "@/components/shared";

import Divider from "../shared/Divider";

export default function Header() {
  return (
    <div className="sticky top-0 z-50">
      <header className="flex flex-col items-center justify-center gap-1 overflow-hidden bg-black pt-2.5 pb-2.5">
        <FadeIn threshold={1}>
          <h2 className="font-sans font-bold text-[32px] leading-normal tracking-tight text-typo-active text-center lg:text-5xl">
            Precision, Layer by Layer
          </h2>
        </FadeIn>
        <div className="h-2.5 w-full" />
        <FadeIn threshold={1} className="w-full">
          <Divider />
        </FadeIn>
      </header>

      {/* Gradient fade overlay - sticks below header */}
      <div
        className="pointer-events-none absolute left-0 right-0 top-full h-24"
        style={{
          background:
            "linear-gradient(to bottom, hsl(var(--black)) 0%, transparent 100%)",
        }}
      />
    </div>
  );
}
