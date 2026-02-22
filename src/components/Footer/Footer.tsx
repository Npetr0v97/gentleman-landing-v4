import { CornerDecoration, CTAButton, FadeIn, ScaleIn } from "@/components/shared";
import FooterDetails from "./FooterDetails";

export default function Footer() {
  return (
    <footer className="bg-black">
      <section className="flex h-dvh min-h-[600px] flex-col items-center justify-center px-5">
        <div className="relative flex flex-col items-center justify-center gap-10 max-w-[310px] md:max-w-[658px] lg:max-w-[840px] h-[343px] md:h-[319px] lg:h-[374px]">
          <CornerDecoration className="z-10" />
          <div className="absolute inset-[0.5px] border border-dashed border-stroke-main pointer-events-none" />
          <div className="flex flex-col items-center text-center  px-3 md:px-15">
            <FadeIn delay={0}>
              <h2 className="font-fyodor text-[40px] md:text-[48px] lg:text-[64px] leading-normal tracking-[-0.24px] text-white">
                Engineered with Precision
              </h2>
            </FadeIn>
            <FadeIn delay={0}>
              <p className="font-fyodor text-[24px] md:text-[36px] capitalize leading-normal tracking-[-0.18px] text-indigo-800">
                start profiting now
              </p>
            </FadeIn>
          </div>
          <ScaleIn delay={0}>
            <CTAButton />
          </ScaleIn>
        </div>
      </section>
      <FooterDetails />
    </footer>
  );
}
