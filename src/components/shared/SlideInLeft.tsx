"use client";

import { useIntersection } from "@/hooks";

interface SlideInLeftProps {
  children: React.ReactNode;
  delay?: number;
  threshold?: number;
  className?: string;
}

export default function SlideInLeft({
  children,
  delay = 0,
  threshold,
  className,
}: SlideInLeftProps) {
  const { ref, isInView } = useIntersection(threshold);

  return (
    <div
      ref={ref}
      className={`${isInView ? "animate-slide-in-left" : "opacity-0"} ${className ?? ""}`}
      style={delay ? { animationDelay: `${delay}ms` } : undefined}
    >
      {children}
    </div>
  );
}
