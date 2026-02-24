"use client";

import { useEffect, useState } from "react";
import Image from "next/image";

import { ANIMATED_DECOR_FRAMES, ANIMATED_DECOR_DELAY_IN_MILLISECONDS } from "@/constants";

interface AnimatedExeDecorProps {
  className?: string;
}

export default function AnimatedExeDecor({ className }: AnimatedExeDecorProps) {
  const [frameIndex, setFrameIndex] = useState(0);
  const [direction, setDirection] = useState(1);

  useEffect(() => {
    const timer = setInterval(() => {
      setFrameIndex((prev) => {
        const next = prev + direction;
        if (next >= ANIMATED_DECOR_FRAMES.length - 1) {
          setDirection(-1);
          return ANIMATED_DECOR_FRAMES.length - 1;
        }
        if (next <= 0) {
          setDirection(1);
          return 0;
        }
        return next;
      });
    }, ANIMATED_DECOR_DELAY_IN_MILLISECONDS);

    return () => clearInterval(timer);
  }, [direction]);

  return (
    <Image
      src={ANIMATED_DECOR_FRAMES[frameIndex]}
      alt=""
      width={70}
      height={70}
      className={`shrink-0 ${className ?? ""}`}
    />
  );
}
