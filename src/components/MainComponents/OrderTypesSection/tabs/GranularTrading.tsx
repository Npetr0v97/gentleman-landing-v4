import { FadeIn } from "@/components/shared";
import { GranularTradingDemo } from "./GranularTradingDemo";

export default function GranularTrading() {
  return (
    <div className="flex h-full flex-col">
      {/* Header */}
      <div className="shrink-0 py-5">
        <GranularTradingDemo />
      </div>

      {/* Content */}
      <div className="flex px-3 lg:px-[77px] flex-1 flex-col items-center justify-center text-center">
        <FadeIn delay={0}>
          <h3 className="text-[24px] lg:text-[32px] font-bold lg:font-normal leading-normal lg:leading-tight tracking-[-0.12px] lg:tracking-normal capitalize text-typo-active">
            Dial In Every Detail.
          </h3>
          <p className="mt-1.5 text-[14px] lg:text-xl leading-[1.45] tracking-[-0.07px] lg:tracking-tight text-typo-sec">
            Slippage, priority fees, gas limits, position sizing, auto-sell
            triggers - configure everything down to the decimal. Save presets for
            different strategies and switch between them instantly. Nothing is
            hardcoded. Everything is yours to tune.
          </p>
        </FadeIn>
      </div>
    </div>
  );
}
