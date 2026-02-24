import { FadeIn } from "@/components/shared";

const CHART_IMAGE = "/tabs/items/Chart.svg";

export default function Analytics() {
  return (
    <div className="flex h-full flex-col">
      {/* Chart Header */}
      <div className="w-full mt-[114px] h-[115px]">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={CHART_IMAGE}
          alt="Analytics Chart"
          className="w-full h-full"
        />
      </div>

      {/* Blur Overlay with Text */}
      <div className="flex flex-1 flex-col items-center justify-center bg-black/20 px-3 lg:px-[60px] backdrop-blur-[2px]">
        <div className="flex w-full flex-col gap-1.5 text-center">
          <FadeIn delay={0}>
            <h3 className="text-[24px] lg:text-[32px] font-bold capitalize leading-normal tracking-[-0.12px] lg:tracking-[-0.16px] text-typo-active">
              Know Your Numbers. Sharpen Your Edge.
            </h3>
            <p className="text-[14px] lg:text-[20px] leading-[1.45] tracking-[-0.07px] lg:tracking-[-0.1px] text-typo-sec">
              PnL breakdowns, win rates, average hold times, best-performing
              tokens - all tracked automatically across every wallet. Spot
              what&apos;s working, cut what isn&apos;t, and make data-backed
              decisions instead of guessing.
            </p>
          </FadeIn>
        </div>
      </div>
    </div>
  );
}
