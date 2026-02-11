import CornerDecoration from "../../shared/CornerDecoration";
import { CornerDecorationColorVariant, CornerDecorationSize } from "@/types";

interface QnAAnswersProps {
  question: string;
}

export default function QnAAnswers({ question }: QnAAnswersProps) {
  return (
    <div className="relative flex-1 backdrop-blur-sm">
      <CornerDecoration
        colorVariant={CornerDecorationColorVariant.SPECIAL}
        size={CornerDecorationSize.LG}
      />
      <div className="flex items-center justify-center border border-stroke-main bg-base-2/20 mx-5 h-full min-h-[300px] px-5 lg:px-[60px]">
        <p className="text-[24px] font-bold leading-normal tracking-[-0.12px] text-white text-center">
          {question}
        </p>
      </div>
    </div>
  );
}
