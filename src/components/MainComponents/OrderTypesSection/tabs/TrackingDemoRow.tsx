import { ChevronDown, Copy } from "lucide-react";

export default function TrackingDemoRow() {
  return (
    <div className="flex items-center justify-between rounded-[5px] border border-special-case-stroke glow-special-case bg-bg-2 px-3 h-[46px] w-[341px] md:w-[425px] font-ibm-plex cursor-default">
      {/* Left: Name & Address */}
      <div className="flex items-center gap-1.5">
        <span className="text-[11px]">🚩</span>
        <span className="text-[10px] font-medium text-typo-active">
          Red Flag
        </span>
        <div className="hidden md:flex items-center gap-0.5">
          <span className="text-xs text-typo-sec text-[9px]">Axm...rgU</span>
          <button className="rounded-[5px] p-1 cursor-default">
            <Copy className="!h-3 !w-3 text-icon-light" />
          </button>
        </div>
      </div>

      {/* Right: Info Cards */}
      <div className="flex items-center gap-0 lg:gap-1">
        <InfoCard label="Tokens" value="24" />
        <InfoCard label="Bought" value="$315.5" valueColor="text-green-main" />
        <InfoCard label="Sold" value="$210.2" valueColor="text-red-main" />
        <InfoCard label="Remaining" value="$115.3" />
        <InfoCard label="PnL" value="-3.72%" valueColor="text-red-main" />
        <ChevronDown className="!h-3 !w-3 text-icon-light" />
      </div>
    </div>
  );
}

interface InfoCardProps {
  label: string;
  value: string;
  valueColor?: string;
}

function InfoCard({
  label,
  value,
  valueColor = "text-typo-active",
}: InfoCardProps) {
  return (
    <div className="flex flex-col items-center gap-1 px-2 py-2">
      <span className="text-[8.8px] text-typo-kicker">{label}</span>
      <span className={`text-[8.8px] ${valueColor}`}>{value}</span>
    </div>
  );
}
