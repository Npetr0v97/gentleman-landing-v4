"use client";

import { useIntersection } from "@/hooks";

interface FadeInProps {
  children: React.ReactNode;
  delay?: number;
  threshold?: number;
  className?: string;
}

export default function FadeIn({
  children,
  delay = 0,
  threshold,
  className,
}: FadeInProps) {
  const { ref, isInView } = useIntersection(threshold);

  return (
    <div
      ref={ref}
      className={`${isInView ? "animate-fade-in-up" : "opacity-0"} ${className ?? ""}`}
      style={delay ? { animationDelay: `${delay}ms` } : undefined}
    >
      {children}
    </div>
  );
}
