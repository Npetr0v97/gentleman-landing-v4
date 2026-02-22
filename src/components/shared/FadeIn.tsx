"use client";

import { useIntersection } from "@/hooks";

interface FadeInProps {
  children: React.ReactNode;
  delay?: number;
  duration?: number;
  threshold?: number;
  className?: string;
}

export default function FadeIn({
  children,
  delay = 0,
  duration,
  threshold,
  className,
}: FadeInProps) {
  const { ref, isInView } = useIntersection(threshold);

  const style: React.CSSProperties = {};
  if (delay) style.animationDelay = `${delay}ms`;
  if (duration) style.animationDuration = `${duration}ms`;

  return (
    <div
      ref={ref}
      className={`${isInView ? "animate-fade-in-up" : "opacity-0"} ${className ?? ""}`}
      style={Object.keys(style).length ? style : undefined}
    >
      {children}
    </div>
  );
}
