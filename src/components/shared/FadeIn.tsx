"use client";

import { Children } from "react";

import { useIntersection } from "@/hooks";
import { FADE_IN_DELAY_IN_MILLISECONDS } from "@/constants/animations";

interface FadeInProps {
  children: React.ReactNode;
  staggerAnimation?: boolean;
  className?: string;
}

export default function FadeIn({
  children,
  staggerAnimation = false,
  className,
}: FadeInProps) {
  const { ref, isInView } = useIntersection();

  if (staggerAnimation) {
    return (
      <div ref={ref} className={className}>
        {Children.toArray(children).map((child, index) => (
          <div
            key={index}
            className={isInView ? "animate-fade-in-up" : "opacity-0"}
            style={{
              animationDelay: `${index * FADE_IN_DELAY_IN_MILLISECONDS}ms`,
            }}
          >
            {child}
          </div>
        ))}
      </div>
    );
  }

  return (
    <div
      ref={ref}
      className={`${isInView ? "animate-fade-in-up" : "opacity-0"} ${className ?? ""}`}
    >
      {children}
    </div>
  );
}
