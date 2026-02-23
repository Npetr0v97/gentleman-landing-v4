import { ScaleIn } from "@/components/shared";

import AnimatedExeDecor from "./AnimatedExeDecor";

export default function TradersDemandSection() {
  return (
    <div
      className="flex flex-col items-center text-center py-[100px] lg:py-[160px]
                 md:flex-row md:justify-around md:items-center
                 lg:flex-row lg:items-center lg:relative"
    >
      <div className="flex lg:absolute lg:left-27 items-center justify-center">
        <AnimatedExeDecor />
      </div>

      <div className="flex flex-col items-center gap-1 px-5 lg:px-40 lg:flex-1">
        <ScaleIn delay={0}>
          <h2 className="text-[24px] font-semibold leading-[50px] tracking-tight text-typo-active md:text-[32px]">
            Built for traders who demand{" "}
            <span className="text-typo-special-case">more</span>.
          </h2>
        </ScaleIn>
        <ScaleIn delay={0}>
          <p className="text-lg leading-[50px] tracking-tight text-typo-sec lg:text-2xl">
            That&apos;s just the engine. And here&apos;s what you can do with
            it.
          </p>
        </ScaleIn>
      </div>
    </div>
  );
}
