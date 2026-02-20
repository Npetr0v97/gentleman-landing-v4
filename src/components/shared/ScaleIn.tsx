"use client";

import { useIntersection } from "@/hooks";

interface ScaleInProps {
  children: React.ReactNode;
  delay?: number;
  threshold?: number;
  className?: string;
}

export default function ScaleIn({
  children,
  delay = 0,
  threshold,
  className,
}: ScaleInProps) {
  const { ref, isInView } = useIntersection(threshold);

  return (
    <div
      ref={ref}
      className={`${isInView ? "animate-scale-in-up" : "opacity-0"} ${className ?? ""}`}
      style={delay ? { animationDelay: `${delay}ms` } : undefined}
    >
      {children}
    </div>
  );
}
