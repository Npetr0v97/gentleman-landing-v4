import {
  Bot,
  ChevronDown,
  Droplets,
  Fuel,
  HandCoins,
  ListX,
  Percent,
  SquareMinus,
  SquarePen,
  SquarePlus,
  WalletMinimal,
} from "lucide-react";

import { SolanaLogoOriginal } from "@/components/icons";

export default function ProOrderDemoForm() {
  return (
    <div className="relative cursor-default select-none font-ibm-plex">
      <div className="mx-auto w-full text-typo-sec lg:w-[350px] lg:min-w-[350px]">
        {/* Wallet Toggle */}
        <div className="mt-3 w-full">
          <div className="flex items-center justify-end">
            <div className="relative flex h-[28px] items-center justify-center gap-1 rounded-[5px] border border-special-case-stroke bg-btn-default px-[6px] glow-special-case">
              <span className="min-w-[10px] !text-[12px] font-medium text-typo-active">
                0
              </span>
              <WalletMinimal className="h-4 w-4 text-typo-active" />
              <ChevronDown className="!h-[14px] !w-[14px] text-icon-light" />
            </div>
          </div>
        </div>
        {/* Trading Form Wrapper */}
        <div className="overflow-hidden mt-1 rounded-t-[5px] border-t border-x border-special-case-stroke glow-special-case">
          {/* Order Selection */}
          <div className="border-b border-stroke-main">
            {/* Buy/Sell Toggle */}
            <div className="p-3 pb-2">
              <div className="grid h-[42px] w-full grid-cols-2 rounded-[5px] border border-stroke-main bg-section-fill-1">
                <div className="flex items-center justify-center rounded-[5px] border border-green-main bg-green-dark text-[12px] font-medium text-typo-active">
                  Buy
                </div>
                <div className="flex items-center justify-center rounded-[5px] bg-section-fill-1 text-[12px] font-medium text-typo-sec">
                  Sell
                </div>
              </div>
            </div>
            {/* Tabs Row */}
            <div className="flex items-center justify-between px-3 py-1">
              <div className="flex items-center gap-1">
                <div className="flex h-6 w-[70px] items-center justify-center rounded-[3px] border border-active-stroke-1 bg-btn-default">
                  <span className="text-xs font-semibold text-typo-active">
                    Market
                  </span>
                </div>
                <div className="flex h-6 w-[60px] items-center justify-center rounded-[3px]">
                  <span className="text-xs text-typo-sec">Limit</span>
                </div>
                <div className="flex h-6 w-[60px] items-center justify-center rounded-[3px]">
                  <span className="text-xs text-typo-sec">Pro</span>
                  <ChevronDown className="h-4 w-4 rotate-180 text-icon-light" />
                </div>
              </div>
              <div className="flex h-6 w-6 items-center justify-center rounded-[3px] border border-active-stroke-1 bg-btn-default">
                <SquarePen className="h-3 w-3 text-typo-active" />
              </div>
            </div>

            {/* Wallet Sections */}
            <div className="flex px-3">
              <div className="flex flex-1 flex-col items-center gap-0.5 border-b-2 border-white py-1.5">
                <span className="text-xs font-semibold text-typo-active">
                  W1
                </span>
                <div className="flex items-center gap-1">
                  <SolanaLogoOriginal className="h-3 w-3" />
                  <span className="text-xs font-semibold text-typo-active">
                    0.02
                  </span>
                </div>
              </div>
              <div className="flex flex-1 flex-col items-center gap-0.5 border-b border-stroke-main py-1.5">
                <span className="text-xs font-semibold text-typo-sec">W2</span>
                <div className="flex items-center gap-1">
                  <SolanaLogoOriginal className="h-3 w-3" />
                  <span className="text-xs font-semibold text-typo-kicker">
                    0.01
                  </span>
                </div>
              </div>
              <div className="flex flex-1 flex-col items-center gap-0.5 border-b border-stroke-main py-1.5">
                <span className="text-xs font-semibold text-typo-sec">W3</span>
                <div className="flex items-center gap-1">
                  <SolanaLogoOriginal className="h-3 w-3" />
                  <span className="text-xs font-semibold text-typo-kicker">
                    0.1
                  </span>
                </div>
              </div>
              <div className="flex flex-1 flex-col items-center gap-0.5 border-b border-stroke-main py-1.5">
                <span className="text-xs font-semibold text-typo-sec">W4</span>
                <div className="flex items-center gap-1">
                  <SolanaLogoOriginal className="h-3 w-3" />
                  <span className="text-xs font-semibold text-typo-kicker">
                    0.05
                  </span>
                </div>
              </div>
            </div>
          </div>

          <div className="mb-1 w-full px-3">
            <div className="mb-3 flex items-center gap-1 text-xs font-normal text-typo-kicker">
              Buy for <SolanaLogoOriginal className="h-3 w-3" />
              <span className="font-medium text-typo-sec">0.5</span> at MC
              <span className="font-medium text-typo-sec">$125K</span>
            </div>
            <div className="w-full rounded-[5px] border border-green-main bg-green-secondary-1/50 px-5 py-[12.5px] text-typo-active">
              <div className="flex w-full items-center justify-between">
                <span className="text-[14px] font-semibold">
                  Multi Buy Pepe
                </span>
                <div className="flex items-center space-x-1">
                  <SolanaLogoOriginal className="!h-3 !w-3" />
                  <span className="text-[14px] font-bold">0.5</span>
                  <span className="text-[12px] font-medium">(~125K TOKEN)</span>
                </div>
              </div>
            </div>
          </div>

          {/* TP/SL Settings */}
          <div className="flex flex-col gap-3 border-t border-stroke-main bg-section-fill-1 px-3 py-2.5">
            {/* Settings Row */}
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-1">
                <Bot className="h-4 w-4 text-icon-light" />
                <div className="flex h-[13px] w-6 items-center rounded-full border border-green-main bg-green-dark px-0.5">
                  <div className="h-[11px] w-[11px] rounded-full bg-green-secondary-1" />
                </div>
              </div>
              <div className="flex items-center gap-1">
                <Droplets className="h-4 w-4 text-icon-light" />
                <div className="flex h-6 w-[60px] items-center justify-center rounded-[3px] border border-stroke-main bg-btn-default">
                  <span className="text-xs font-semibold text-typo-active">
                    0%
                  </span>
                </div>
              </div>
              <div className="flex items-center gap-1">
                <Fuel className="h-4 w-4 text-icon-light" />
                <div className="flex h-6 w-[60px] items-center justify-center rounded-[3px] border border-stroke-main bg-btn-default">
                  <span className="text-xs font-semibold text-typo-active">
                    0%
                  </span>
                </div>
              </div>
              <div className="flex items-center gap-1">
                <HandCoins className="h-4 w-4 text-icon-light" />
                <div className="flex h-6 w-[60px] items-center justify-center rounded-[3px] border border-stroke-main bg-btn-default">
                  <span className="text-xs font-semibold text-typo-active">
                    0%
                  </span>
                </div>
              </div>
            </div>

            {/* TP/SL Row */}
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-0.5 py-1">
                <ListX className="h-4 w-4 text-icon-light" />
                <span className="text-xs font-semibold text-typo-active">
                  TP/SL
                </span>
              </div>
              <div className="flex flex-1 items-center rounded-md border border-stroke-main bg-section-fill-2 px-3 py-1">
                <span className="text-xs text-typo-active">Custom</span>
              </div>
            </div>

            {/* Limit Point / Sell % Headers */}
            <div className="flex items-center justify-end gap-1.5 pr-6">
              <span className="w-[90px] text-center text-xs text-typo-sec">
                Limit Point
              </span>
              <span className="w-[90px] text-center text-xs text-typo-sec">
                Sell %
              </span>
            </div>

            {/* Stop Loss Row */}
            <div className="flex items-center justify-between">
              <span className="text-xs text-typo-active">Stop Loss</span>
              <div className="flex items-center">
                <div className="flex items-center gap-2">
                  <div className="flex h-8 w-[90px] items-center justify-center gap-1 rounded-[3px] border border-stroke-main bg-section-fill-2 px-2.5">
                    <span className="flex-1 text-center text-xs font-medium text-red-main">
                      -20
                    </span>
                    <Percent className="h-4 w-4 text-icon-light" />
                  </div>
                  <div className="flex h-8 w-[90px] items-center justify-center gap-1 rounded-[3px] border border-stroke-main bg-section-fill-2 px-2.5">
                    <span className="flex-1 text-center text-xs font-medium text-typo-active">
                      100
                    </span>
                    <Percent className="h-4 w-4 text-icon-light" />
                  </div>
                </div>
                <SquareMinus className="ml-2 h-4 w-4 text-icon-light" />
              </div>
            </div>

            {/* Take Profit Row */}
            <div className="flex items-center justify-between">
              <span className="text-xs text-typo-active">Take Profit</span>
              <div className="flex items-center">
                <div className="flex items-center gap-2">
                  <div className="flex h-8 w-[90px] items-center justify-center gap-1 rounded-[3px] border border-stroke-main bg-section-fill-2 px-2.5">
                    <span className="flex-1 text-center text-xs font-medium text-green-main">
                      +20
                    </span>
                    <Percent className="h-4 w-4 text-icon-light" />
                  </div>
                  <div className="flex h-8 w-[90px] items-center justify-center gap-1 rounded-[3px] border border-stroke-main bg-section-fill-2 px-2.5">
                    <span className="flex-1 text-center text-xs font-medium text-typo-active">
                      100
                    </span>
                    <Percent className="h-4 w-4 text-icon-light" />
                  </div>
                </div>
                <SquareMinus className="ml-2 h-4 w-4 text-icon-light" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
