"use client";

interface QnANavProps {
  questions: string[];
  selectedIndex: number;
  onSelect: (index: number) => void;
}

export default function QnANav({
  questions,
  selectedIndex,
  onSelect,
}: QnANavProps) {
  return (
    <div className="flex gap-5 items-start ml-5">
      {/* Dashed line + track indicator */}
      <div className="relative shrink-0 self-stretch w-[3px]">
        <div className="absolute inset-0 border-l-[4px] border-dashed border-stroke-main" />
        <div
          className="absolute left-0 w-[3px] h-[40px] bg-indigo-600 rounded-full transition-all duration-300"
          style={{ top: `${selectedIndex * (100 / questions.length)}%` }}
        />
      </div>
      {/* Questions */}
      <div className="flex flex-col gap-10 py-10 w-full lg:w-[390px]">
        {questions.map((question, i) => (
          <button
            key={i}
            onClick={() => onSelect(i)}
            className={`text-left text-[14px] md:text-[16px] lg:text-[24px] font-bold leading-normal tracking-[-0.12px] cursor-pointer transition-colors duration-200 ${
              i === selectedIndex
                ? "text-typo-special-case"
                : "text-typo-kicker"
            }`}
          >
            {question}
          </button>
        ))}
      </div>
    </div>
  );
}
