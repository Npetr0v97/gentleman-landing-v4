import { FadeIn, SlideInLeft } from "@/components/shared";
import AnimatedExeDecor from "./AnimatedExeDecor";
import Divider from "./Divider";
import InviteTradeEarnCard from "./InviteTradeEarnCard";

export default function LastFeaturesSection() {
  return (
    <div>
      <div className="flex bg-black flex-col gap-3 px-5 pb-[60px] lg:flex-row lg:px-[60px] mt-[80px]">
        {/* API Card */}
        <FadeIn delay={0}>
          <div className="flex h-[215px] lg:h-[160px] w-full gap-3 md:gap-5 flex-col items-center justify-center overflow-hidden rounded-[10px] border-2 border-section-fill-1 bg-black px-3 md:px-5 py-10 lg:min-w-[250px] lg:flex-1">
            <h3 className="text-center font-fyodor text-[24px] md:text-[32px] leading-normal tracking-[-0.16px] text-white">
              Complete Programmatic Access
            </h3>
            <p className="text-center text-[14px] md:text-[16px] font-bold leading-normal tracking-[-0.08px] text-typo-sec">
              Full read/write API access to every Execute feature. Build custom
              dashboards, integrate with your existing stack, or automate entire
              workflows. Your strategy, your code, our infrastructure.
            </p>
          </div>
        </FadeIn>

        {/* Support Card */}
        <FadeIn delay={600}>
          <div className="flex h-[215px] lg:h-[160px] w-full flex-col items-center gap-3 md:gap-5 overflow-hidden rounded-[10px] border-2 border-section-fill-1 bg-black px-3 md:px-5 py-10 text-center lg:min-w-[250px] lg:flex-1">
            <h3 className="font-fyodor text-[24px] md:text-[32px] leading-normal tracking-[-0.16px] text-white">
              24/7 Support
            </h3>
            <p className="text-center text-[14px] md:text-[16px] font-bold leading-normal tracking-[-0.08px] text-typo-sec">
              Got a question? Our team is standing by around the clock - ready to
              help you move forward, not sit on hold.
            </p>
          </div>
        </FadeIn>
      </div>

      {/* They Trade, You Earn Section */}
      <div className="flex flex-col-reverse gap-3 px-5 pt-[10px] lg:flex-row lg:items-end lg:justify-between lg:px-[60px]">
        <SlideInLeft>
          <h2 className="font-fyodor text-[32px] md:text-[64px] leading-normal tracking-[-0.32px] text-white">
            They Trade, You Earn.
          </h2>
        </SlideInLeft>
        <AnimatedExeDecor />
      </div>

      <div className="px-5 lg:px-[60px] mt-1">
        <Divider />
      </div>

      <div className="mt-[60px] mb-[40px] lg:mb-[140px]">
        <InviteTradeEarnCard />
      </div>
    </div>
  );
}
