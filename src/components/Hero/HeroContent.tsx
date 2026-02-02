import { CTAButton } from './CTAButton'

export function HeroContent() {
  return (
    <div className="flex flex-1 flex-col items-center justify-center gap-[70px]">
      {/* Text container */}
      <div className="flex flex-col items-center">
        {/* Placeholder for glitched title - will be added later */}
        <div className="min-h-[93px]" />

        {/* Subtitle */}
        <p className="max-w-[810px] text-center text-2xl leading-[1.45] tracking-tight text-typo-sec">
          Proprietary infrastructure. Fastest data. Precision execution.
          <br />
          The edge you&apos;ve been missing.
        </p>
      </div>

      {/* CTA Button */}
      <CTAButton />
    </div>
  )
}
