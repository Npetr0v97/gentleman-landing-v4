import { FadeIn } from "@/components/shared";
import TrackingDemoRow from "./demos/TrackingDemoRow";
import TrackingTwitterDemo from "./demos/TrackingTwitterDemo";

export default function Tracking() {
  return (
    <div className="flex h-full flex-col lg:flex-row">
      {/* Left Section - Shrinkable */}
      <div className="flex min-w-0 flex-col">
        {/* Demo Row */}
        <div className="mt-[90px] md:mt-[55px] flex justify-center lg:justify-end shrink-0 px-0 md:px-3">
          <TrackingDemoRow />
        </div>

        {/* Description */}
        <div className="flex flex-col items-start overflow-hidden">
          <div className="flex flex-col items-center gap-1.5 px-3 lg:px-[60px] py-3 md:py-10 text-center">
            <FadeIn delay={0}>
              <h3 className="text-center md:text-left text-[24px] lg:text-[32px] font-bold capitalize leading-normal tracking-[-0.12px] lg:tracking-[-0.16px] text-typo-active">
                See everything.
                <br className="md:hidden" /> Miss nothing.
              </h3>
              <p className="text-[14px] lg:text-[20px] tracking-[-0.07px] lg:tracking-[-0.1px] text-typo-sec">
                Track any wallet with custom tags and real-time alerts. Monitor
                social feeds for breaking alpha. Follow developer wallets to
                spot rugs before they pull. All activity. One stream. Instant
                notifications.
              </p>
            </FadeIn>
          </div>
        </div>
      </div>

      {/* Vertical Divider - hidden on small */}
      <div className="hidden lg:flex h-full flex-col items-center justify-center w-0.5 bg-stroke-main" />

      {/* Twitter Demo - full width on small, right side on lg */}
      <div className="flex mt-6 lg:mt-[70px] shrink-0 px-0 lg:px-3 w-full justify-center lg:justify-start lg:w-auto">
        <TrackingTwitterDemo />
      </div>
    </div>
  );
}
