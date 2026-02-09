import { BellRing, Check, Copy, SquarePen, Volume2 } from "lucide-react";

import { SolanaLogoOriginal } from "@/components/icons";

export default function CopyTradingDemoRow() {
  return (
    <div className="flex flex-col w-full items-start justify-center overflow-hidden rounded-[5px] border border-special-case-stroke bg-base-2-20 px-3 py-2 font-ibm-plex glow-special-case cursor-default">
      <div className="flex w-full items-center">
        {/* Left: Wallet Info */}
        <div className="flex w-[200px] items-center gap-1">
          {/* Checkbox */}
          <div className="h-3 w-3 shrink-0 rounded-[1.5px] border border-icon-medium bg-section-fill-1" />

          {/* Wallet Name */}
          <span className="text-sm">🏖️</span>
          <span className="text-sm text-typo-active">Island</span>

          {/* Address */}
          <span className="w-[80px] truncate text-xs text-typo-sec">
            0xd...9E89ca
          </span>

          {/* Copy Button */}
          <button className="rounded-full p-0.5 cursor-default">
            <Copy className="h-4 w-4 text-icon-light" />
          </button>
        </div>

        {/* Copying Target */}
        <div className="flex flex-1 flex-col items-center justify-center">
          <div className="flex items-center">
            <span className="text-sm">🌞</span>
            <span className="text-sm font-medium text-typo-active">Sun</span>
          </div>
        </div>

        {/* Enabled Status x2 */}
        <div className="flex w-[90px] items-center justify-center gap-1">
          <Check className="h-5 w-5 text-green-main" />
          <span className="text-xs text-typo-active">Enabled</span>
        </div>

        <div className="flex w-[90px] items-center justify-center gap-1">
          <Check className="h-5 w-5 text-green-main" />
          <span className="text-xs text-typo-active">Enabled</span>
        </div>

        {/* Separator */}
        <div className="mx-1 h-6 w-px bg-stroke-main" />

        {/* Solana Balance 1 */}
        <div className="flex flex-1 items-center justify-center gap-0.5">
          <SolanaLogoOriginal className="h-4 w-4" />
          <span className="text-xs text-typo-active">999.99K</span>
        </div>

        {/* Separator */}
        <div className="mx-1 h-6 w-px bg-stroke-main" />

        {/* Solana Balance 2 */}
        <div className="flex flex-1 items-center justify-center gap-0.5">
          <SolanaLogoOriginal className="h-4 w-4" />
          <span className="text-xs text-typo-active">999.99K</span>
        </div>

        {/* Separator */}
        <div className="mx-1 h-6 w-px bg-stroke-main" />

        {/* Buy/Sell Stats */}
        <div className="flex flex-1 flex-col items-center justify-center gap-0.5 text-xs">
          <div className="flex items-center gap-0.5">
            <span className="text-green-main">Buy:</span>
            <span className="text-typo-active">4</span>
            <span className="text-typo-kicker">/</span>
            <span className="text-typo-sec">6</span>
          </div>
          <div className="flex items-center gap-0.5">
            <span className="text-red-main">Sell:</span>
            <span className="text-typo-active">4</span>
            <span className="text-typo-kicker">/</span>
            <span className="text-typo-sec">6</span>
          </div>
        </div>

        {/* Separator */}
        <div className="mx-1 h-6 w-px bg-stroke-main" />

        {/* PnL 1 */}
        <div className="flex flex-1 flex-col items-center justify-center text-xs">
          <span className="font-medium text-green-main">+12.22%</span>
          <span className="text-green-secondary-1">$999.99K</span>
        </div>

        {/* Separator */}
        <div className="mx-1 h-6 w-px bg-stroke-main" />

        {/* PnL 2 */}
        <div className="flex flex-1 flex-col items-center justify-center text-xs">
          <span className="font-medium text-green-main">+12.22%</span>
          <span className="text-green-secondary-1">$999.99K</span>
        </div>

        {/* Actions */}
        <div className="flex items-center justify-end gap-2">
          {/* Running Status */}
          <div className="flex h-5 w-[74px] items-center justify-center gap-1 rounded-[3px] pl-1 pr-1.5">
            <Check className="h-6 w-6 text-green-main" />
            <span className="text-xs font-semibold text-typo-sec">Running</span>
          </div>

          {/* Icon Buttons */}
          <button className="rounded-[3px] p-1 cursor-default">
            <BellRing className="!h-4 !w-4 text-custom-yellow-400" />
          </button>
          <button className="rounded-[5px] p-1 cursor-default">
            <Volume2 className="h-4 w-4 text-icon-active" />
          </button>
          <button className="rounded-full p-0.5 cursor-default">
            <SquarePen className="h-4 w-4 text-icon-light" />
          </button>
        </div>
      </div>
    </div>
  );
}
