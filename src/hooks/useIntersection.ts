"use client";

import { useEffect, useRef, useState } from "react";

import { FADE_IN_INTERSECTION_THRESHOLD } from "@/constants/animations";

export default function useIntersection(threshold = FADE_IN_INTERSECTION_THRESHOLD) {
  const ref = useRef<HTMLDivElement>(null);
  const [isInView, setIsInView] = useState(false);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsInView(true);
          observer.unobserve(element);
        }
      },
      { threshold },
    );

    observer.observe(element);

    return () => {
      observer.disconnect();
    };
  }, [threshold]);

  return { ref, isInView };
}
