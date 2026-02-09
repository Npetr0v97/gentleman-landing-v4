import CopyTradingDemoRow from "./CopyTradingDemoRow";

export default function CopyTrading() {
  return (
    <div className="flex h-full w-full flex-col items-center">
      {/* Demo Row - 145px from top */}
      <div className="mt-[145px] px-3 w-full">
        <CopyTradingDemoRow />
      </div>

      {/* Description Section */}
      <div className="flex w-full flex-col gap-1.5 px-[60px] py-10 backdrop-blur-sm bg-black/20">
        <h3 className="text-[32px] font-bold capitalize tracking-tight text-typo-active">
          Their Alpha. Your Gains.
        </h3>
        <p className="text-xl tracking-tight text-typo-sec leading-[1.45]">
          Copy buys and sells from any wallet with fully customizable
          parameters. Set position limits, filters, and risk controls – capture
          the edge without blind exposure.
        </p>
      </div>
    </div>
  );
}
