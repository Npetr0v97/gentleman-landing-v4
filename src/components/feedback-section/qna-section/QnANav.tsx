"use client";

import { useCallback, useEffect, useRef, useState } from "react";

import FadeIn from "../../shared/FadeIn";
import DashedTrack from "./DashedTrack";

interface QnANavProps {
  questions: string[];
  selectedIndex: number;
  onSelect: (index: number) => void;
}

export default function QnANav({
  questions,
  selectedIndex,
  onSelect,
}: QnANavProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const buttonRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const [trackPos, setTrackPos] = useState({ top: 0, height: 0 });

  const updateTrackPos = useCallback(() => {
    const container = containerRef.current;
    const button = buttonRefs.current[selectedIndex];
    if (!container || !button) return;

    const containerRect = container.getBoundingClientRect();
    const buttonRect = button.getBoundingClientRect();
    const pad = window.innerWidth >= 1024 ? 20 : 10;

    setTrackPos({
      top: buttonRect.top - containerRect.top - pad,
      height: buttonRect.height + pad * 2,
    });
  }, [selectedIndex]);

  useEffect(() => {
    updateTrackPos();
    window.addEventListener("resize", updateTrackPos);
    return () => window.removeEventListener("resize", updateTrackPos);
  }, [updateTrackPos]);

  return (
    <div ref={containerRef} className="flex gap-5 items-start ml-5">
      <DashedTrack top={trackPos.top} height={trackPos.height} />
      {/* Questions */}
      <div className="flex flex-col gap-3 md:gap-5 lg:gap-10 py-5 lg:py-10 w-full">
        {questions.map((question, i) => (
          <FadeIn key={i} delay={0}>
            <button
              ref={(el) => {
                buttonRefs.current[i] = el;
              }}
              onClick={() => onSelect(i)}
              className={`font-sans text-left text-[14px] md:text-[16px] lg:text-[24px] leading-normal tracking-[-0.12px] cursor-pointer transition-colors duration-200 ${
                i === selectedIndex
                  ? "text-typo-special-case"
                  : "text-typo-kicker hover:text-typo-active"
              }`}
            >
              {question}
            </button>
          </FadeIn>
        ))}
      </div>
    </div>
  );
}
