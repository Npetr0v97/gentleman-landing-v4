import { FadeIn } from "@/components/shared";
import ProOrderDemoForm from "./demos/ProOrderDemoForm";

export default function ProOrderTypes() {
  return (
    <div className="flex h-full flex-col gap-0 md:gap-8 pt-0 md:pt-[72px] md:flex-row md:gap-6">
      {/* Text section */}
      <div className="flex flex-1 flex-col justify-center px-3 lg:px-[40px] py-5 md:py-6 lg:py-[60px]">
        <FadeIn delay={0}>
          <h3 className="text-[24px] lg:text-[40px] font-bold leading-normal lg:leading-tight tracking-[-0.12px] lg:tracking-normal capitalize text-typo-active">
            Beyond buy and sell.
          </h3>
          <p className="mt-1.5 max-w-[580px] text-[14px] lg:text-lg leading-[1.45] lg:leading-relaxed tracking-[-0.07px] lg:tracking-normal text-typo-sec">
            Ladder in. Scale out. Trail stops. Chain take-profits with
            stop-losses in a single setup. Stack conditional orders that fire in
            sequence - so your strategy plays out exactly as planned, even while
            you sleep.
          </p>
        </FadeIn>
      </div>

      {/* Demo */}
      <div className="flex w-full md:w-[352px] shrink-0 flex-col justify-end px-3 md:px-0 md:mr-1">
        <ProOrderDemoForm />
      </div>
    </div>
  );
}
