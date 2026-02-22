"use client";

import { useIntersection } from "@/hooks";
import CornerDecoration from "../../shared/CornerDecoration";
import { CornerDecorationColorVariant, CornerDecorationSize } from "@/types";

interface QnAAnswersProps {
  question: string;
}

export default function QnAAnswers({ question }: QnAAnswersProps) {
  const { ref, isInView } = useIntersection();

  return (
    <div ref={ref} className={`relative flex min-h-[300px] items-center justify-center backdrop-blur-sm ${isInView ? "animate-fade-in-up" : "opacity-0"}`}>
      <CornerDecoration
        colorVariant={CornerDecorationColorVariant.SPECIAL}
        size={CornerDecorationSize.LG}
      />
      <div className="mx-5 flex w-[calc(100%-40px)] md:w-[414px] min-h-[260px] h-[calc(100%-40px)] lg:w-[600px] items-center justify-center border border-stroke-main bg-base-2/20 px-3 md:px-[40px] lg:px-[60px]">
        <p className="text-[16px] md:text-[20px] lg:text-[24px] font-bold leading-normal tracking-[-0.12px] text-white text-center">
          {question}
        </p>
      </div>
    </div>
  );
}
