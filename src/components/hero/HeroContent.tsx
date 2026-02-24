import { CTAButton, ScaleIn } from "@/components/shared";
import GlitchedTitle from "./GlitchedTitle";

export default function HeroContent() {
  return (
    <div className="flex flex-1 flex-col items-center justify-center gap-[70px] px-5 lg:px-0">
      {/* Text container */}
      <div className="flex flex-col items-center">
        <div className="relative h-[56px] w-full md:h-auto">
          <div className="absolute left-0 right-0 flex justify-center md:static">
            <GlitchedTitle />
          </div>
        </div>

        {/* Subtitle */}
        <ScaleIn>
          <p className="max-w-[810px] text-center text-[20px] md:text-[24px] px-3 lg:px-0 leading-[1.45] tracking-tight text-typo-sec">
            Proprietary infrastructure. Fastest data. Precision execution.
            <br />
            The edge you&apos;ve been missing.
          </p>
        </ScaleIn>
      </div>

      {/* CTA Button */}
      <ScaleIn>
        <CTAButton />
      </ScaleIn>
    </div>
  );
}
