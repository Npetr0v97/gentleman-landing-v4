import {
  CornerDecoration,
  CTAButton,
  FadeIn,
  ScaleIn,
} from "@/components/shared";
import FooterDetails from "./FooterDetails";

export default function Footer() {
  return (
    <footer className="bg-black">
      <section className="relative flex h-dvh min-h-[600px] flex-col items-center justify-center px-5 overflow-hidden">
        <video
          autoPlay
          muted
          loop
          playsInline
          className="absolute inset-0 h-full w-full object-cover"
        >
          <source src="/videos/footer.mp4" type="video/mp4" />
        </video>
        <div className="relative z-10 flex flex-col items-center justify-center gap-10 w-full max-w-[310px] md:max-w-[658px] lg:max-w-[840px] h-[343px] md:h-[319px] lg:h-[374px] overflow-hidden">
          <CornerDecoration className="z-10" />
          <div className="absolute inset-[0.5px] border border-dashed border-stroke-main pointer-events-none" />
          <div className="relative z-10 flex flex-col items-center text-center px-3 md:px-15">
            <FadeIn delay={0}>
              <h2 className="font-sans font-bold text-[32px] md:text-[48px] leading-normal tracking-[-0.24px] text-white">
                Engineered with Precision
              </h2>
            </FadeIn>
            <FadeIn delay={0}>
              <p className="font-sans font-medium text-[24px] capitalize leading-normal tracking-[-0.18px] text-indigo-800">
                Start Profiting Now
              </p>
            </FadeIn>
          </div>
          <div className="relative">
            <div className="absolute bottom-full inset-x-0 h-screen -translate-x-1/2 left-1/2 w-screen backdrop-blur-[12px] pointer-events-none" />
            <div className="absolute top-full inset-x-0 h-screen -translate-x-1/2 left-1/2 w-screen backdrop-blur-[12px] pointer-events-none" />
            <div className="absolute inset-y-0 right-full w-screen backdrop-blur-[12px] pointer-events-none" />
            <div className="absolute inset-y-0 left-full w-screen backdrop-blur-[12px] pointer-events-none" />
            <ScaleIn delay={0}>
              <CTAButton />
            </ScaleIn>
          </div>
        </div>
      </section>
      <FooterDetails />
    </footer>
  );
}
