import Image from "next/image";

import { DiscordIcon, TelegramIcon, TwitterXIcon } from "@/components/icons";
import { MetricItem, MetricItemBordered } from "./MetricItems";

// Demo images
const TOKEN_IMAGE = "/tabs/items/TokenImage.webp";
const STATUS_BADGE = "/tabs/items/StatusBadge.webp";

export default function TokenDiscoveryDemoCard() {
  return (
    <div className="flex items-center gap-2.5 bg-bg-2 overflow-hidden border border-special-case-stroke glow-special-case rounded-[10px] p-2.5 font-ibm-plex">
      {/* Token Image */}
      <div className="relative h-[80px] w-[80px] shrink-0 overflow-hidden rounded-[5px]">
        <Image src={TOKEN_IMAGE} alt="Token" fill className="object-cover" />
        {/* Status Badge */}
        <div className="absolute bottom-0.5 right-0.5 flex h-5 w-5 items-center justify-center rounded-[3px] bg-[#141b37]">
          <Image src={STATUS_BADGE} alt="Status" width={12} height={12} />
        </div>
      </div>

      {/* Token Info */}
      <div className="flex min-w-0 flex-1 flex-col gap-[5px]">
        {/* Row 1: Name & Socials */}
        <div className="flex h-5 items-center gap-[5px] scale-[0.85] origin-left md:scale-100">
          <span className="text-xs font-semibold text-indigo-600">1s</span>
          <span className="text-sm font-bold text-typo-active">VYBEZ</span>
          <span className="text-sm font-semibold text-typo-sec">Jack...</span>
          {/* Social Icons */}
          <div className="flex items-center gap-1">
            <div className="flex h-[16px] w-[16px] items-center justify-center rounded-[5px] bg-discord">
              <DiscordIcon className="!h-[12px] !w-[12px] text-white" />
            </div>
            <div className="flex h-[16px] w-[16px] items-center justify-center rounded-[5px] bg-telegram">
              <TelegramIcon className="!h-[12px] !w-[12px] text-white" />
            </div>
            <div className="relative">
              <div className="flex h-[16px] w-[16px] items-center justify-center rounded-[5px] bg-twitter">
                <TwitterXIcon className="!h-[12px] !w-[12px] text-white" />
              </div>
              <div className="absolute -right-2 -top-1 flex h-[13px] w-[13px] items-center justify-center rounded-full bg-custom-yellow-700 text-[7px] font-bold">
                <span className="text-typo-active">5</span>
              </div>
            </div>
          </div>
        </div>

        {/* Row 2: Address & TX */}
        <div className="flex h-5 items-center gap-[5px]">
          <span className="w-[63px] text-xs text-typo-sec">HSc...pump</span>
          <div className="flex h-5 items-center gap-1">
            {/* Green/Red bar */}
            <div className="flex h-3.5 w-[3px] flex-col overflow-hidden rounded-full">
              <div className="h-1/2 bg-green-main" />
              <div className="h-1/2 bg-red-main" />
            </div>
            <div className="flex items-center gap-0.5 text-xs">
              <span className="font-medium text-icon-light">TX</span>
              <span className="font-semibold text-typo-active">999.99K</span>
            </div>
          </div>
        </div>

        {/* Row 3: Metrics */}
        <div className="flex h-5 items-center ml-0.5 gap-1">
          <MetricItem icon="chart" value="15%" />
          <MetricItem icon="chef" value="20%" />
          <MetricItem icon="users" value="2" />
        </div>

        {/* Row 4: Bordered Metrics */}
        <div className="flex h-5 items-center gap-1">
          <MetricItemBordered icon="crown" value="35%" />
          <MetricItemBordered icon="align" value="3" />
          <MetricItemBordered icon="locate" value="12" />
          <MetricItemBordered icon="package" value="5%" />
        </div>
      </div>

      {/* Right: Market Data */}
      <div className="flex h-full flex-col items-end justify-between self-stretch">
        <div className="flex flex-col items-end gap-[5px] text-xs">
          <div className="flex items-center gap-1">
            <span className="font-medium text-icon-light">MC</span>
            <span className="font-semibold text-typo-active">$999.99K</span>
          </div>
          <div className="flex items-center gap-1">
            <span className="font-medium text-icon-light">V</span>
            <span className="font-semibold text-typo-active">$999.99K</span>
          </div>
        </div>
      </div>
    </div>
  );
}
