"use client";

import { useEffect, useState } from "react";
import Image from "next/image";

import { FIVE_MARKS_FRAMES, FIVE_MARKS_DELAY_IN_MILLISECONDS } from "@/constants";

export default function FiveXMarks({ className }: { className?: string }) {
  const [frameIndex, setFrameIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setFrameIndex((prev) => (prev + 1) % FIVE_MARKS_FRAMES.length);
    }, FIVE_MARKS_DELAY_IN_MILLISECONDS);

    return () => clearInterval(timer);
  }, []);

  return (
    <div className={className ?? "flex"}>
      <Image
        src={FIVE_MARKS_FRAMES[frameIndex]}
        alt=""
        width={140}
        height={28}
        className="shrink-0"
      />
    </div>
  );
}
