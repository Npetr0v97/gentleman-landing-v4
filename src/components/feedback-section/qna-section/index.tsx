"use client";

import { useState } from "react";

import FadeIn from "../../shared/FadeIn";
import FiveXMarks from "../../shared/FiveXMarks";
import QnANav from "./QnANav";
import QnAAnswers from "./QnAAnswers";

const QUESTIONS = [
  "How do I get started with the platform?",
  "Is my account fully on-chain and secure?",
  "How fast are trades executed on the platform?",
  "What trading tools does Execute offer?",
  "Is customer support available 24/7?",
];

export default function QnASection() {
  const [selectedIndex, setSelectedIndex] = useState(0);

  return (
    <div>
      <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between py-5 px-5 md:px-10 lg:px-[60px]">
        <FadeIn delay={0}>
          <h2 className="font-sans text-nowrap font-bold text-[34px] md:text-[36px] md:text-[48px] leading-normal tracking-[-0.32px] text-white">
            Questions Answered
          </h2>
        </FadeIn>
        <div className="hidden md:flex items-center gap-0">
          <FiveXMarks />
        </div>
      </div>
      <section className="flex flex-col md:justify-between gap-3 md:flex-row py-5 px-5 md:px-10 lg:px-[60px]">
        <QnANav
          questions={QUESTIONS}
          selectedIndex={selectedIndex}
          onSelect={setSelectedIndex}
        />
        <QnAAnswers question={QUESTIONS[selectedIndex]} />
      </section>
    </div>
  );
}
