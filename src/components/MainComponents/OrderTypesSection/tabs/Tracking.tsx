import { ChevronLeft, ChevronRight, PanelTopOpen } from "lucide-react";

import TrackingDemoRow from "./TrackingDemoRow";
import TrackingTwitterDemo from "./TrackingTwitterDemo";

export default function Tracking() {
  return (
    <div className="flex h-full flex-row">
      {/* Left Section - Shrinkable */}
      <div className="flex min-w-0 flex-1 flex-col">
        {/* Demo Row */}
        <div className="mt-[55px] shrink-0 px-3">
          <TrackingDemoRow />
        </div>

        {/* Blur Overlay with Description */}
        <div className="flex flex-1 flex-col items-start overflow-hidden">
          <div className="flex flex-1 flex-col items-center gap-1.5 px-[60px] py-10 text-center">
            <h3 className="text-[24px] lg:text-[32px] font-bold capitalize leading-normal tracking-[-0.12px] lg:tracking-[-0.16px] text-typo-active">
              See everything. Miss nothing.
            </h3>
            <p className="text-[14px] lg:text-[20px] leading-[1.45] tracking-[-0.07px] lg:tracking-[-0.1px] text-typo-sec">
              Track any wallet with custom tags and real-time alerts. Monitor
              social feeds for breaking alpha. Follow developer wallets to spot
              rugs before they pull. All activity. One stream. Instant
              notifications.
            </p>
          </div>
        </div>
      </div>

      {/* Vertical Divider with Buttons */}
      <div className="flex h-full flex-col items-center justify-center w-0.5 bg-stroke-main" />

      {/* Right Section - Twitter Demo */}
      <div className="mt-[70px] shrink-0 px-3">
        <TrackingTwitterDemo />
      </div>
    </div>
  );
}
