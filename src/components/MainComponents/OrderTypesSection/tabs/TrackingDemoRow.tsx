import { ChevronDown, Copy } from "lucide-react";

export default function TrackingDemoRow() {
  return (
    <div className="flex flex-col gap-1 rounded-[5px] border border-stroke-main bg-bg-2 px-3 py-2.5 font-ibm-plex">
      <div className="flex w-full items-center justify-between">
        {/* Left: Name & Address */}
        <div className="flex w-[200px] items-end gap-3">
          <div className="flex items-center gap-1 text-center">
            <span className="text-base">🚩</span>
            <span className="text-sm font-medium text-typo-active">
              Red Flag
            </span>
          </div>
          <div className="flex items-start gap-1">
            <span className="text-xs text-typo-sec">Axm...rgU</span>
            <button className="rounded-[5px] p-1">
              <Copy className="h-3 w-3 text-icon-light" />
            </button>
          </div>
        </div>

        {/* Right: Info Cards */}
        <div className="flex items-center gap-1">
          <InfoCard label="Tokens" value="24" />
          <InfoCard label="Bought" value="$315.5" valueColor="text-green-main" />
          <InfoCard label="Sold" value="$210.2" valueColor="text-red-main" />
          <InfoCard label="Remaining" value="$115.3" />
          <InfoCard label="PnL" value="-3.72%" valueColor="text-red-main" />

          {/* Expand Button */}
          <div className="flex items-center overflow-hidden rounded-[5px] py-0.5">
            <ChevronDown className="h-6 w-6 text-icon-light" />
          </div>
        </div>
      </div>
    </div>
  );
}

interface InfoCardProps {
  label: string;
  value: string;
  valueColor?: string;
}

function InfoCard({ label, value, valueColor = "text-typo-active" }: InfoCardProps) {
  return (
    <div className="flex items-center justify-center px-3 py-2">
      <div className="flex flex-col items-start gap-1">
        <span className="text-xs text-typo-kicker">{label}</span>
        <span className={`text-xs ${valueColor}`}>{value}</span>
      </div>
    </div>
  );
}
