import { GranularTradingDemo } from "./GranularTradingDemo";

export default function GranularTrading() {
  return (
    <div className="flex h-full flex-col">
      {/* Header */}
      <div className="shrink-0 py-5">
        <GranularTradingDemo />
      </div>

      {/* Content */}
      <div className="flex flex-1 flex-col items-center justify-center text-center">
        <h3 className="text-[40px] leading-tight text-typo-active">
          Dial in every detail.
        </h3>
        <p className="mt-1.5 max-w-[580px] text-lg leading-relaxed text-typo-sec">
          Slippage, priority fees, gas limits, position sizing, auto-sell
          triggers - configure everything down to the decimal. Save presets for
          different strategies and switch between them instantly. Nothing is
          hardcoded. Everything is yours to tune.
        </p>
      </div>
    </div>
  );
}
