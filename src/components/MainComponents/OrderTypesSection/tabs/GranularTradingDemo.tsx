import {
  ChevronDown,
  Filter,
  SlidersVertical,
  WalletMinimal,
  Zap,
} from "lucide-react";

import { SolanaLogoOriginal } from "@/components/icons";

export function GranularTradingDemo() {
  return (
    <div className="flex flex-col sm:flex-row items-start sm:items-center cursor-default select-none font-ibm-plex">
      <div className="flex flex-col w-full flex-grow sm:w-auto">
        <div className="flex flex-grow w-full">
          <div className="flex flex-grow flex-col lg:items-end w-full sm:w-auto">
            <div className="w-full flex gap-2 lg:gap-0 lg:space-x-1 sm:w-auto justify-between lg:justify-end items-center h-[28px]">
              {/* Wallets Dropdown */}
              <div className="flex gap-2">
                <div
                  className="relative flex gap-1 items-center justify-center rounded-[5px] h-[32px] lg:h-[28px] px-[6px]             
  bg-btn-default border border-active-stroke-1"
                >
                  <span className="min-w-[10px] text-typo-active !text-[12px] font-medium">
                    2
                  </span>
                  <WalletMinimal className="w-4 h-4 text-typo-active" />
                  <ChevronDown className="!h-[14px] !w-[14px] text-icon-light" />
                </div>
              </div>

              {/* Divider */}
              <div className="hidden lg:block px-3">
                <div className="w-[1px] h-[28px] bg-stroke-main" />
              </div>

              {/* Presets Selector */}
              <div
                className="lg:mr-1 flex items-center justify-center gap-1 p-[1px] bg-section-fill-2 border border-stroke-main        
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
                    className={`w-[28px] h-[28px] lg:w-[26px] lg:h-[26px] p-0 flex rounded-[3px] items-center justify-center ${
                      index === 0
                        ? "bg-btn-default border border-active-stroke-1"
                        : "bg-transparent border border-transparent"
                    }`}
                  >
                    <span
                      className={`text-[10px] font-medium ${index === 0 ? "text-typo-active" : "text-icon-light"}`}
                    >
                      {preset}
                    </span>
                  </div>
                ))}
              </div>

              {/* Divider */}
              <div className="hidden lg:block px-3">
                <div className="w-[1px] h-[28px] bg-stroke-main" />
              </div>

              {/* Filter Sheets */}
              <div className="flex items-center gap-1">
                <div
                  className="flex items-center justify-center gap-1 p-[1px] bg-section-fill-2 border border-stroke-main              
  rounded-[5px]"
                >
                  {[1, 2, 3].map((filterNumber, index) => (
                    <div
                      key={filterNumber}
                      className={`!h-[28px] lg:!h-[26px] !w-[30px] lg:w-9 px-2 py-1 text-xs rounded-[3px] flex items-center             
  justify-center ${
    index === 0
      ? "bg-btn-default border border-active-stroke-1"
      : "bg-transparent border border-transparent"
  }`}
                    >
                      <Filter
                        style={{
                          width: "8px",
                          minHeight: "8px",
                          strokeWidth: "3px",
                          color:
                            index === 0
                              ? "hsl(var(--typo-active))"
                              : "hsl(var(--icon-light))",
                        }}
                      />
                      <span
                        className={`text-[12px] font-medium ${
                          index === 0 ? "text-typo-active" : "text-typo-sec"
                        } ml-[2px]`}
                      >
                        {filterNumber}
                      </span>
                    </div>
                  ))}
                </div>

                {/* Filter Settings Button */}
                <div className="flex justify-end">
                  <div
                    className="h-8 w-8 lg:h-[30px] lg:w-[30px] p-[5px] text-xs bg-transparent rounded-[5px] flex items-center        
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
              </div>

              {/* Divider */}
              <div className="hidden lg:block px-3">
                <div className="w-[1px] h-[28px] bg-stroke-main" />
              </div>

              {/* Buy Input */}
              <div
                className="relative min-w-[167px] hidden lg:flex items-center rounded-md overflow-hidden border border-stroke-main   
  text-xs h-[28px]"
              >
                <div
                  className="px-2 w-[77px] border-none bg-custom-purple-950 rounded-none text-typo-active flex items-center          
  justify-center gap-1"
                >
                  <Zap className="!h-4 !w-4 ml-2" />
                  <span className="text-xs font-medium mr-2">Buy</span>
                </div>
                <SolanaLogoOriginal className="absolute left-[80px] h-3 w-3 ml-3" />
                <div className="bg-section-fill-1 flex items-center">
                  <span className="bg-section-fill-1 text-typo-kicker pl-9 pr-2 w-[90px] h-[28px] flex items-center">
                    0.5
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
