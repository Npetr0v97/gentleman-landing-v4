interface DashedLineProps {
  className?: string;
}

function DashedLine({ className = "border-stroke-main" }: DashedLineProps) {
  return (
    <div
      className={`absolute inset-0 border-l-[4px] border-dashed ${className}`}
    />
  );
}

interface DashedTrackProps {
  top: number;
  height: number;
}

export default function DashedTrack({ top, height }: DashedTrackProps) {
  return (
    <div className="relative shrink-0 self-stretch w-[4px]">
      {/* Gray dashed line (background) */}
      <DashedLine />
      {/* Indigo dashed line (clipped to active item) */}
      <div
        className="absolute left-0 w-full overflow-hidden transition-all duration-300"
        style={{ top, height }}
      >
        <DashedLine className="border-indigo-600" />
      </div>
    </div>
  );
}
