import {
  BellRing,
  Check,
  ChevronUp,
  Copy,
  SquarePen,
  Volume2,
} from "lucide-react";

import { SolanaLogoOriginal } from "@/components/icons";

export default function CopyTradingDemoRow() {
  return (
    <>
      {/* Mobile/Tablet Card Layout */}
      <MobileCard />

      {/* Desktop Row Layout */}
      <DesktopRow />
    </>
  );
}

function MobileCard() {
  return (
    <div className="flex h-[278px] lg:hidden flex-col w-full overflow-hidden rounded-[5px] border border-special-case-stroke bg-section-fill-2 pb-2.5 font-ibm-plex glow-special-case cursor-default">
      {/* Header */}
      <div className="flex flex-col gap-2 border-b border-stroke-main px-3 py-1">
        {/* Top Row: Icons & Status */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="flex items-center justify-center p-1">
              <div className="h-6 w-6 rounded-[1.5px] border border-icon-medium bg-section-fill-1" />
            </div>
            <div className="flex flex-row justify-center items-center gap-3">
              <BellRing className="h-3.5 w-3.5 text-custom-yellow-400" />
              <Volume2 className="h-3.5 w-3.5 text-icon-active" />
              <SquarePen className="h-3.5 w-3.5 text-icon-light" />
            </div>
          </div>
          <div className="flex items-center gap-2">
            <div className="flex items-center gap-1">
              <Check className="h-3 w-3 text-green-main" />
              <span className="text-[12px] font-semibold text-typo-sec">
                Running
              </span>
            </div>
            <ChevronUp className="!h-4 !w-4 text-icon-active" />
          </div>
        </div>

        {/* Wallet Info Row */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-1">
            <span className="text-[12px] ">🍕</span>
            <span className="text-[12px] text-typo-active">Pizza</span>
            <span className="text-[12px] text-typo-sec">0xd...9E89ca</span>
            <Copy className="!h-3 !w-3 text-icon-light" />
          </div>
          <div className="flex flex-col items-end gap-0.5 text-xs">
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
        </div>

        {/* With Row */}
        <div className="flex items-center gap-1 pl-3">
          <span className="text-[12px] text-typo-sec">With:</span>
          <span className="text-[14px] ">🌞</span>
          <span className="text-[14px] text-typo-active">Sun</span>
        </div>
      </div>

      {/* Data Rows */}
      <DataRow label="Buying" value="Enabled" showCheck />
      <DataRow label="Selling" value="Enabled" showCheck />
      <DataRow label="Bought" value="999.99K" showSolana />
      <DataRow label="Sold" value="999.99K" showSolana />
      <DataRow label="Real PnL" value="+12.22%" valueColor="text-green-main" />
      <DataRow label="Unreal PnL" value="-12.22%" valueColor="text-red-main" />
    </div>
  );
}

function DataRow({
  label,
  value,
  valueColor = "text-typo-active",
  showCheck,
  showSolana,
}: {
  label: string;
  value: string;
  valueColor?: string;
  showCheck?: boolean;
  showSolana?: boolean;
}) {
  return (
    <div className="flex items-center justify-between border-b border-stroke-main px-6 py-1 last:border-b-0">
      <span className="text-[12px] text-typo-sec">{label}</span>
      <div className="flex items-center gap-1">
        {showCheck && <Check className="!h-3.5 !w-3.5 text-green-main" />}
        {showSolana && <SolanaLogoOriginal className="!h-3 !w-3" />}
        <span className={`text-[12px] ${valueColor}`}>{value}</span>
      </div>
    </div>
  );
}

function DesktopRow() {
  return (
    <div className="hidden lg:flex flex-col w-full items-start justify-center overflow-hidden rounded-[5px] border border-special-case-stroke bg-base-2-20 px-3 py-2 font-ibm-plex glow-special-case cursor-default">
      <div className="flex w-full items-center">
        {/* Left: Wallet Info */}
        <div className="flex w-[200px] items-center gap-1">
          <div className="h-3 w-3 shrink-0 rounded-[1.5px] border border-icon-medium bg-section-fill-1" />
          <span className="text-sm">🏖️</span>
          <span className="text-sm text-typo-active">Island</span>
          <span className="w-[80px] truncate text-xs text-typo-sec">
            0xd...9E89ca
          </span>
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

        <div className="mx-1 h-6 w-px bg-stroke-main" />

        {/* Solana Balances */}
        <div className="flex flex-1 items-center justify-center gap-0.5">
          <SolanaLogoOriginal className="h-4 w-4" />
          <span className="text-xs text-typo-active">999.99K</span>
        </div>
        <div className="mx-1 h-6 w-px bg-stroke-main" />
        <div className="flex flex-1 items-center justify-center gap-0.5">
          <SolanaLogoOriginal className="h-4 w-4" />
          <span className="text-xs text-typo-active">999.99K</span>
        </div>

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

        <div className="mx-1 h-6 w-px bg-stroke-main" />

        {/* PnL */}
        <div className="flex flex-1 flex-col items-center justify-center text-xs">
          <span className="font-medium text-green-main">+12.22%</span>
          <span className="text-green-secondary-1">$999.99K</span>
        </div>
        <div className="mx-1 h-6 w-px bg-stroke-main" />
        <div className="flex flex-1 flex-col items-center justify-center text-xs">
          <span className="font-medium text-green-main">+12.22%</span>
          <span className="text-green-secondary-1">$999.99K</span>
        </div>

        {/* Actions */}
        <div className="flex items-center justify-end gap-2">
          <div className="flex h-5 w-[74px] items-center justify-center gap-1 rounded-[3px] pl-1 pr-1.5">
            <Check className="h-6 w-6 text-green-main" />
            <span className="text-xs font-semibold text-typo-sec">Running</span>
          </div>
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
