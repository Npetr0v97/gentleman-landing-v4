import {
  ChevronDown,
  Settings,
  SlidersVertical,
  WalletMinimal,
  Zap,
} from "lucide-react";

import { SolanaLogoOriginal } from "@/components/icons";

export function GranularTradingDemo() {
  return (
    <div className="flex flex-wrap items-center justify-start gap-2 md:justify-end lg:gap-1 cursor-default select-none font-ibm-plex px-3 md:px-0 mr-3">
      {/* Wallets Dropdown */}
      <div className="glow-active-stroke flex gap-1 items-center justify-center rounded-[5px] h-[32px] lg:h-[28px] px-[6px] bg-btn-default border border-active-stroke-1">
        <span className="min-w-[10px] text-typo-active text-[12px] font-medium">
          2
        </span>
        <WalletMinimal className="w-4 h-4 text-typo-active" />
        <ChevronDown className="h-[14px] w-[14px] text-icon-light" />
      </div>

      {/* Presets Selector */}
      <div className="ml-1 lg:mr-1 flex items-center gap-1 p-[1px] bg-section-fill-2 border border-special-case-stroke glow-special-case rounded-[5px]">
        <div className="w-[28px] h-[28px] lg:w-[26px] lg:h-[26px] rounded-[3px] flex items-center justify-center bg-btn-default border border-active-stroke-1">
          <span className="text-[10px] font-medium text-typo-active">WS</span>
        </div>
        {["P1", "P2", "P3"].map((preset, index) => (
          <div
            key={preset}
            className="w-[28px] h-[28px] lg:w-[26px] lg:h-[26px] flex rounded-[3px] items-center justify-center"
          >
            <span
              className={`text-[10px] font-medium ${index === 0 ? "text-typo-active" : "text-icon-light"}`}
            >
              {preset}
            </span>
          </div>
        ))}
      </div>

      {/* Filter Settings Button */}
      <div className="h-8 w-8 lg:h-[30px] lg:w-[30px] rounded-[5px] border border-special-case-stroke glow-special-case flex items-center justify-center">
        <SlidersVertical className="w-[14px] h-[14px] text-icon-light" />
      </div>

      {/* Divider */}
      <div className="hidden lg:block h-[28px] w-[1px] bg-stroke-main mx-2" />

      {/* Buy Input */}
      <div className="flex items-center overflow-hidden rounded-[5px] border border-special-case-stroke glow-special-case">
        <div className="flex h-[32px] lg:h-[28px] items-center justify-center gap-2 bg-indigo-900 px-3">
          <Zap className="h-4 w-4 text-typo-active" />
          <span className="text-sm font-medium text-typo-active">Buy</span>
        </div>
        <div className="flex h-[32px] lg:h-[28px] w-[90px] items-center justify-between border-l border-stroke-main bg-section-fill-1 py-1 pl-1 pr-3">
          <SolanaLogoOriginal className="h-4 w-4" />
          <span className="text-xs font-semibold text-typo-active">0.05</span>
        </div>
      </div>

      {/* Settings Button */}
      <div className="h-[32px] w-[32px] md:h-[28px] md:w-[28px] flex items-center justify-center rounded-[5px] border border-special-case-stroke glow-special-case">
        <Settings className="h-3.5 w-3.5 text-icon-active" />
      </div>
    </div>
  );
}
