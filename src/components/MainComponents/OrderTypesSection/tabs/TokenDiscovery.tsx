import { FadeIn } from "@/components/shared";
import TokenDiscoveryDemoCard from "./demos/TokenDiscoveryDemoCard";

export default function TokenDiscovery() {
  return (
    <div className="flex h-full flex-col">
      {/* Header with Demo Card */}
      <div className="flex shrink-0 justify-center pt-[130px]">
        <TokenDiscoveryDemoCard />
      </div>

      {/* Text Section */}
      <div className="flex flex-1 flex-col gap-1.5 px-3 lg:px-[60px] py-10">
        <FadeIn delay={0}>
          <h3 className="text-[24px] lg:text-[32px] font-bold capitalize leading-normal tracking-[-0.12px] lg:tracking-[-0.16px] text-typo-active">
            Every Chain. Every Launch. One Feed.
          </h3>
          <p className="text-[14px] lg:text-[20px] leading-[1.45] tracking-[-0.07px] lg:tracking-[-0.1px] text-typo-sec">
            Real-time aggregation from dozens of launchpads. Filter by chain,
            age, volume, liquidity.
            <br /> Surface opportunities the moment they deploy — before the
            crowd even knows they exist.
          </p>
        </FadeIn>
      </div>
    </div>
  );
}
