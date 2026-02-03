import TokenDiscoveryDemoCard from "./TokenDiscoveryDemoCard";

export default function TokenDiscovery() {
  return (
    <div className="flex h-full flex-col">
      {/* Header with Demo Card */}
      <div className="flex shrink-0 justify-center pt-[130px]">
        <TokenDiscoveryDemoCard />
      </div>

      {/* Text Section */}
      <div className="flex flex-1 flex-col gap-1.5 px-[60px] py-10">
        <h3 className="text-[32px] font-bold capitalize leading-normal tracking-[-0.16px] text-typo-active">
          Every Chain. Every Launch. One Feed.
        </h3>
        <p className="text-[20px] leading-[145%] tracking-[-0.1px] text-typo-sec">
          Real-time aggregation from dozens of launchpads. Filter by chain, age,
          volume, liquidity.
          <br /> Surface opportunities the moment they deploy — before the crowd
          even knows they exist.
        </p>
      </div>
    </div>
  );
}
