import { GranularTradingDemo } from "./GranularTradingDemo";

export default function GranularTrading() {
  return (
    <div className="flex h-full flex-col">
      {/* Header */}
      <div className="shrink-0 py-5">
        <GranularTradingDemo />
      </div>

      {/* Content */}
      <div className="flex px-[77px] flex-1 flex-col items-center justify-center text-center">
        <h3 className="text-[32px] leading-tight text-typo-active">
          Dial In Every Detail.
        </h3>
        <p className="mt-1.5 text-[32px] font-bold leading-normal tracking-[-0.16px] capitalize text-typo-active">
          Slippage, priority fees, gas limits, position sizing, auto-sell
          triggers - configure everything down to the decimal. Save presets for
          different strategies and switch between them instantly. Nothing is
          hardcoded. Everything is yours to tune.
        </p>
      </div>
    </div>
  );
}
