import {
  ChevronDown,
  Filter,
  Settings,
  SlidersVertical,
  WalletMinimal,
  Zap,
} from "lucide-react";

import { SolanaLogoOriginal } from "@/components/icons";

export function GranularTradingDemo() {
  return (
    <div className="flex flex-col sm:flex-row items-start sm:items-center cursor-default select-none font-ibm-plex mr-3">
      <div className="flex flex-col w-full flex-grow sm:w-auto">
        <div className="flex flex-grow w-full">
          <div className="flex flex-grow flex-col lg:items-end w-full sm:w-auto">
            <div className="w-full flex gap-2 lg:gap-0 lg:space-x-1 sm:w-auto justify-between lg:justify-end items-center h-[28px]">
              {/* Wallets Dropdown */}
              <div className="flex gap-2">
                <div
                  className=" glow-active-stroke relative flex gap-1 items-center justify-center rounded-[5px] h-[32px] lg:h-[28px] px-[6px]             
  bg-btn-default border border-active-stroke-1"
                >
                  <span className="min-w-[10px] text-typo-active !text-[12px] font-medium">
                    2
                  </span>
                  <WalletMinimal className="w-4 h-4 text-typo-active" />
                  <ChevronDown className="!h-[14px] !w-[14px] text-icon-light" />
                </div>
              </div>

              {/* Presets Selector */}
              <div
                className="lg:mr-1 ml-1 flex items-center justify-center gap-1 p-[1px] bg-section-fill-2 border border-special-case-stroke glow-special-case        
  rounded-[5px]"
              >
                <div
                  className="w-[28px] h-[28px] lg:w-[26px] lg:h-[26px] p-0 rounded-[3px] flex items-center justify-center            
  bg-btn-default border border-active-stroke-1"
                >
                  <span className="text-[10px] font-medium text-typo-active">
                    WS
                  </span>
                </div>
                {["P1", "P2", "P3"].map((preset, index) => (
                  <div
                    key={preset}
                    className={`w-[28px] h-[28px] lg:w-[26px] lg:h-[26px] p-0 flex rounded-[3px] items-center justify-center bg-transparent border border-transparent
                    `}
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
              <div className="flex justify-end">
                <div
                  className="h-8 w-8 rounded-[3px] border border-special-case-stroke glow-special-case lg:h-[30px] lg:w-[30px] p-[5px] text-xs bg-transparent rounded-[5px] flex items-center        
  justify-center"
                >
                  <SlidersVertical
                    style={{
                      width: "14px",
                      minHeight: "14px",
                      color: "hsl(var(--icon-light))",
                    }}
                  />
                </div>
              </div>
              {/* Divider */}
              <div className="hidden lg:block px-2">
                <div className="w-[1px] h-[28px] bg-stroke-main" />
              </div>

              {/* Buy Input */}
              <div className="flex items-center overflow-hidden rounded-[5px] border border-special-case-stroke glow-special-case">
                {/* Buy Button */}
                <div className="flex h-[32px] items-center justify-center gap-2 bg-indigo-900 px-3 lg:h-[28px]">
                  <Zap className="h-4 w-4 text-typo-active" />
                  <span className="text-sm font-medium text-typo-active">
                    Buy
                  </span>
                </div>
                {/* Value Input */}
                <div className="flex h-[32px] w-[90px] items-center justify-between border-l border-stroke-main bg-section-fill-1 py-1 pl-1 pr-3 lg:h-[28px]">
                  <SolanaLogoOriginal className="h-4 w-4" />
                  <span className="text-xs font-semibold text-typo-active">
                    0.05
                  </span>
                </div>
              </div>

              {/* Settings Button */}
              <div className="flex h-[24px] w-[32px] items-center justify-center rounded-[5px] border border-special-case-stroke glow-special-case lg:h-[28px] lg:w-[28px]">
                <Settings className="h-4 w-4 text-icon-active" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
