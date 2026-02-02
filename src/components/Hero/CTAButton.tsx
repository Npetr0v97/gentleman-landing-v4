import { CornerDecoration } from './CornerDecoration'

export function CTAButton() {
  return (
    <div className="flex flex-col items-center backdrop-blur-sm">
      {/* Top corners */}
      <div className="flex w-full items-center justify-between bg-dark-blur/20 px-0">
        <CornerDecoration />
        <CornerDecoration className="scale-x-[-1]" />
      </div>

      {/* Button content */}
      <div className="flex h-[50px] w-full items-center justify-center bg-dark-blur/20 px-[60px]">
        <button
          type="button"
          className="flex h-full w-[207px] items-center justify-center rounded-[10px] text-xl font-bold uppercase tracking-tight text-typo-kicker backdrop-blur-xl transition-colors hover:text-typo-sec"
        >
          start now
        </button>
      </div>

      {/* Bottom corners */}
      <div className="flex w-full items-center justify-between bg-dark-blur/20 px-0">
        <CornerDecoration className="rotate-180" />
        <CornerDecoration className="rotate-180 scale-x-[-1]" />
      </div>
    </div>
  )
}
